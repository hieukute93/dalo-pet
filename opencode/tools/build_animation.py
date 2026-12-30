from __future__ import annotations

import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import io
import json
import math
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.request
import xml.etree.ElementTree as ET

from PIL import Image, ImageChops
from kurolab_motion import normalize_motion
from websockets.sync.client import connect

TOOLS = Path(__file__).resolve().parent
BUNDLE = TOOLS.parent
ROOT = Path(os.environ.get('KUROLAB_PETS', BUNDLE / 'pets')).expanduser()
OUT = Path(os.environ.get('KUROLAB_ANIMATIONS', BUNDLE / 'animations')).expanduser()
INDEX = Path(os.environ.get('KUROLAB_ANIMATION_INDEX', BUNDLE / 'animation-index.json')).expanduser()


def find_chrome():
    override = os.environ.get('KUROLAB_CHROME')
    if override and Path(override).is_file():
        return Path(override)
    for name in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'msedge'):
        found = shutil.which(name)
        if found:
            return Path(found)
    candidates = (
        'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
    )
    for candidate in candidates:
        if Path(candidate).is_file():
            return Path(candidate)
    raise FileNotFoundError('Chrome/Chromium/Edge not found; set KUROLAB_CHROME to its executable path')


CHROME = find_chrome()
ORIGINAL = ['idle', 'pet', 'typing', 'thinking', 'done', 'action']
EXPRESSIONS = 'sleepy love surprised angry giggle shy sad scared smug excited confused deadpan wink chill focused troll dizzy victory error hungry loading bored curious sneeze'.split()
ACTIONS = 'walk run tiptoe skate jump patrol fly cloud-ride jetpack broom surf hover teleport portal wormhole glitch rocket fall'.split()
STATES = ORIGINAL + EXPRESSIONS + ACTIONS
ACTION_MS = dict(zip(ACTIONS, [2480, 2720, 3300, 3200, 3000, 4800, 4000, 4200, 2800, 3800, 3600, 4400, 3600, 3000, 3600, 3600, 3000, 4400]))
# The original vectors stay editable. Chromium samples their real CSS animations,
# including transforms, filters, and text; Rune plays the transparent WebP loops.
RENDER_VERSION = '4-144px'

BOOTSTRAP = r'''(() => {
    document.head.innerHTML = '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent!important} #grid{position:absolute;inset:0;display:grid;gap:0;align-content:start;justify-content:start}</style>';
    document.body.replaceChildren();
    const grid = document.createElement('div'); grid.id='grid'; document.body.append(grid);
    window.prepare = (items, width, height, columns) => {
        grid.replaceChildren(); grid.style.gridTemplateColumns = `repeat(${columns}, ${width}px)`;
        window.cells = items.map(item => {
            const host = document.createElement('div'); host.style.cssText = `width:${width}px;height:${height}px;position:relative;overflow:hidden`;
            const shadow = host.attachShadow({mode:'open'});
            const doc = new DOMParser().parseFromString(item.svg,'image/svg+xml');
            if (doc.querySelector('parsererror')) throw new Error('Invalid SVG '+item.key);
            const svg = document.importNode(doc.documentElement, true);
            svg.setAttribute('width',String(width)); svg.setAttribute('height',String(height));
            svg.style.cssText += ';display:block;width:100%;height:100%;overflow:hidden;';
            shadow.append(svg); grid.append(host);
            return {item, shadow, svg, animations:[], duration:0, frames:0};
        });
        return prepareAnimations();
    };
    async function prepareAnimations() {
        await document.fonts.ready;
        // Wait for CSSAnimation objects and initial layout, then capture the timeline deterministically.
        await new Promise(resolve => requestAnimationFrame(resolve));
        const meta = [];
        for (const cell of window.cells) {
            const animations = cell.shadow.getAnimations ? cell.shadow.getAnimations() : cell.svg.getAnimations({subtree:true});
            const timings = animations.map(a => a.effect.getTiming());
            const longest = Math.max(1000,...timings.map(t => Number(t.duration)||0));
            const clip = cell.item.duration || Math.max(3000, Math.min(22000,longest));
            cell.duration = clip;
            cell.frames = Math.max(12,Math.ceil(clip/1000*cell.item.fps));
            cell.animations = animations.map((animation,index) => {
                const timing=timings[index]; const orig=Number(timing.duration)||1;
                animation.pause();
                // On new states, keep the original long idle skit in its neutral pose so it
                // does not fight the newly drawn walk/ride/expression sequence.
                if (cell.item.expanded && orig>=8000) {
                    animation.currentTime=Math.max(0,Number(timing.delay)||0);
                    return {animation,frozen:true};
                }
                const alternate = timing.direction==='alternate'||timing.direction==='alternate-reverse';
                const factor=alternate?2:1;
                const period=orig*factor;
                const duration=clip/Math.max(1,Math.round(clip/period))/factor;
                // The clip is a common loop boundary; retain each original animation's phase.
                if (timing.iterations===Infinity) {
                    animation.effect.updateTiming({duration,delay:0});
                    const scaledDelay=(Number(timing.delay)||0)*duration/orig;
                    const cycle=duration*factor;
                    const phase=(((-scaledDelay)%cycle)+cycle)%cycle;
                    return {animation,phase};
                }
                return {animation,phase:0};
            });
            meta.push({duration:clip,frames:cell.frames,animations:animations.length});
        }
        await window.setFrame(0); return meta;
    }
    window.setFrame = async i => {
        for(const cell of window.cells) {
            const t=cell.duration*Math.min(i,cell.frames-1)/cell.frames;
            for(const q of cell.animations) if(!q.frozen) q.animation.currentTime=t+q.phase;
        }
        // Force layout then give the compositor one frame to paint.
        grid.getBoundingClientRect();
        await new Promise(resolve => requestAnimationFrame(resolve));
        return true;
    };
    return true;
})()'''

class Chrome:
    def __init__(self):
        self.profile = tempfile.TemporaryDirectory(prefix='kuro-render-')
        flags = [str(CHROME), '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update', '--disable-extensions', '--hide-scrollbars', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1', '--user-data-dir='+self.profile.name, 'about:blank']
        self.process = subprocess.Popen(flags, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
        self.ws = None
        self.serial = 0
        try:
            port_path=Path(self.profile.name)/'DevToolsActivePort'
            deadline=time.monotonic()+25
            while not port_path.is_file():
                if self.process.poll() is not None or time.monotonic()>deadline:
                    raise RuntimeError('Chromium failed to start its local renderer')
                time.sleep(.05)
            port=int(port_path.read_text().splitlines()[0]); url=f'http://127.0.0.1:{port}/json/list'
            targets=json.load(urllib.request.urlopen(url,timeout=10)); target=next(x for x in targets if x['type']=='page')
            self.ws=connect(target['webSocketDebuggerUrl'],max_size=64*1024*1024,open_timeout=15,close_timeout=2)
            self.call('Page.enable'); self.call('Runtime.enable'); self.call('Network.enable'); self.call('Network.setBlockedURLs',{'urls':['http://*','https://*']})
            self.call('Emulation.setDefaultBackgroundColorOverride',{'color':{'r':0,'g':0,'b':0,'a':0}})
            self.evaluate(BOOTSTRAP)
        except BaseException:
            self.close(); raise
    def call(self, method, params=None):
        self.serial+=1; ident=self.serial
        self.ws.send(json.dumps({'id':ident,'method':method,'params':params or {}}))
        while True:
            message=json.loads(self.ws.recv(timeout=45))
            if message.get('id')!=ident: continue
            if 'error' in message: raise RuntimeError(str(message['error']))
            return message['result']
    def evaluate(self, expression):
        result=self.call('Runtime.evaluate',{'expression':expression,'awaitPromise':True,'returnByValue':True})
        if 'exceptionDetails' in result: raise RuntimeError(str(result['exceptionDetails']))
        return result['result'].get('value')
    def resize(self,width,height):
        self.call('Emulation.setDeviceMetricsOverride',{'width':width,'height':height,'deviceScaleFactor':1,'mobile':False})
    def screenshot(self):
        result=self.call('Page.captureScreenshot',{'format':'png','fromSurface':True,'captureBeyondViewport':False})
        return Image.open(io.BytesIO(base64.b64decode(result['data']))).convert('RGBA')
    def close(self):
        if self.ws is not None:
            try: self.ws.close()
            except Exception: pass
        if self.process.poll() is None:
            self.process.terminate()
            try: self.process.wait(timeout=8)
            except subprocess.TimeoutExpired:
                self.process.kill(); self.process.wait(timeout=8)
        try: self.profile.cleanup()
        except OSError: pass
    def __enter__(self): return self
    def __exit__(self,*args): self.close()

def source_record(pet,state):
    path=ROOT/pet/(state+'.svg'); raw=path.read_bytes()
    root=ET.fromstring(raw)
    for node in root.iter():
        tag=node.tag.rsplit('}',1)[-1].lower() if isinstance(node.tag,str) else ''
        if tag in ('script','foreignobject','iframe','image','audio','video'):
            # Local inline vector shapes only. None of the KuroLab stickers need web content.
            raise ValueError(f'Unexpected {tag}: {path}')
        for attr,value in node.attrib.items():
            if attr.lower().startswith('on') or ('href' in attr.lower() and not value.startswith('#')):
                raise ValueError(f'Unexpected SVG attribute: {path}')
    return {'key':f'{pet}/{state}','svg':normalize_motion(root,pet,state,raw.decode('utf-8-sig')),'digest':hashlib.sha256(raw+RENDER_VERSION.encode()).hexdigest(),'duration':15000 if state=='idle' else (ACTION_MS.get(state) or (4800 if state in EXPRESSIONS else 0)),'fps':16 if state in ACTIONS or state=='typing' else 12,'expanded':state not in ORIGINAL}

def encode(item, frames, meta):
    dest=OUT/(item['key']+'.webp'); dest.parent.mkdir(parents=True,exist_ok=True)
    step=meta['duration']/len(frames)
    delays=[round((i+1)*step)-round(i*step) for i in range(len(frames))]
    distinct=any(ImageChops.difference(frames[0].convert('RGB'), f.convert('RGB')).getbbox() or ImageChops.difference(frames[0].getchannel('A'), f.getchannel('A')).getbbox() for f in frames[1:])
    if not distinct: raise RuntimeError('Static animation: '+item['key'])
    temporary=dest.with_suffix('.tmp')
    frames[0].save(temporary,format='WEBP',save_all=True,append_images=frames[1:],duration=delays,loop=0,quality=88,method=3,lossless=False,minimize_size=False)
    with Image.open(temporary) as image:
        if not getattr(image,'is_animated',False) or image.n_frames<2 or image.mode not in ('RGBA','RGB'):
            raise RuntimeError('Invalid output: '+item['key'])
        return_meta={'sha256':item['digest'],'frames':image.n_frames,'durationMs':meta['duration'],'bytes':temporary.stat().st_size,'width':image.width,'height':image.height,'cssAnimations':meta['animations']}
    temporary.replace(dest)
    return item['key'],return_meta

def render_batch(chrome, records, state, index):
    width,height=(260,95) if state=='action' else (144,144)
    cols=min(6,len(records)); rows=math.ceil(len(records)/cols)
    chrome.resize(width*cols,height*rows)
    data=[{k:r[k] for k in ('key','svg','duration','fps','expanded')} for r in records]
    meta=chrome.evaluate('window.prepare('+json.dumps(data,ensure_ascii=True)+f',{width},{height},{cols})')
    if not meta or len(meta)!=len(records) or any(m['animations']<1 for m in meta):
        raise RuntimeError(f'Chromium did not find the CSS animation for {state}: {meta}')
    frames=[[] for _ in records]; count=max(m['frames'] for m in meta)
    for i in range(count):
        if i: chrome.evaluate(f'window.setFrame({i})')
        canvas=chrome.screenshot()
        if canvas.size!=(width*cols,height*rows): raise RuntimeError('Unexpected screenshot size: '+str(canvas.size))
        for j,m in enumerate(meta):
            if i>=m['frames']: continue
            x=j%cols*width; y=j//cols*height
            frames[j].append(canvas.crop((x,y,x+width,y+height)))
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures=[pool.submit(encode,item,frames[j],meta[j]) for j,item in enumerate(records)]
        for future in futures:
            key,value=future.result(); index[key]=value
    INDEX.write_text(json.dumps(index,sort_keys=True,indent=2),encoding='utf-8')
    print(f'{state}: {len(records)} pet(s), {count} capture frames; total {len(index)} animations',flush=True)

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--pilot',action='store_true'); args=parser.parse_args()
    OUT.mkdir(parents=True,exist_ok=True); INDEX.parent.mkdir(parents=True,exist_ok=True)
    index=json.loads(INDEX.read_text(encoding='utf-8')) if INDEX.exists() else {}
    pets=sorted(p.name for p in ROOT.iterdir() if p.is_dir())
    if len(pets)!=24: raise RuntimeError(f'Expected 24 pets, found {len(pets)}')
    planned=([(p,s) for p in ('code-cat','wise-owl') for s in ('idle','action','teleport','walk')] if args.pilot else [(p,s) for s in STATES for p in pets])
    start=time.monotonic(); batches={s:[] for s in STATES}
    for pet,state in planned:
        record=source_record(pet,state); existing=index.get(record['key']); dest=OUT/(record['key']+'.webp')
        if existing and existing.get('sha256')==record['digest'] and dest.is_file() and dest.stat().st_size==existing.get('bytes'): continue
        batches[state].append(record)
    with Chrome() as chrome:
        for state,records in batches.items():
            if not records: continue
            per_batch=12 if state in ('idle','action') else 24
            for i in range(0,len(records),per_batch): render_batch(chrome,records[i:i+per_batch],state,index)
    missing=[f'{p}/{s}' for p,s in planned if f'{p}/{s}' not in index or not (OUT/(f'{p}/{s}.webp')).exists()]
    if missing: raise RuntimeError(str(missing[:5]))
    print(f'OK {len(planned)} requested / {len(index)} animations; {sum(v["bytes"] for v in index.values())/1048576:.1f} MiB; elapsed {time.monotonic()-start:.1f}s',flush=True)

if __name__=='__main__': main()
