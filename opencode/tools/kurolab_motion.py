from pathlib import Path
from xml.etree import ElementTree as ET
import re

SVG = 'http://www.w3.org/2000/svg'
ET.register_namespace('', SVG)
ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')


def element(markup):
    return ET.fromstring(markup.replace('<g ', '<g xmlns="'+SVG+'" ', 1))


def tagged(node, tag):
    return node.tag == '{'+SVG+'}'+tag


def named(node, suffix):
    return any(c.endswith(suffix) for c in node.get('class', '').split())


def create_group(root, children, tag):
    group = ET.Element('{'+SVG+'}g', {'class': tag})
    start = list(root).index(children[0])
    for child in children:
        root.remove(child)
        group.append(child)
    root.insert(start, group)
    return group


def move_after(root, group, skip_text=False):
    children = list(root)
    for child in children[children.index(group)+1:]:
        if skip_text and tagged(child, 'text'):
            continue
        root.remove(child)
        group.append(child)


CAT_MOVES = {'teleport':'-move', 'portal':'-jump', 'wormhole':'-arc', 'jump':'-hop', 'fall':'-tumble', 'fly':'-bob', 'hover':'-bob', 'glitch':'-bob', 'patrol':'-bob', 'run':'-bob', 'skate':'-bob'}


def normalize_motion(root, pet, state, text):
    """Align body and props from the expanded SVGs on one motion timeline."""
    if state not in set(CAT_MOVES) | {'rocket','cloud-ride','jetpack','broom','surf','walk'}:
        return text
    children = list(root)
    defs = root.find('{'+SVG+'}defs')
    if defs is None:
        return text
    css = []
    pose = None
    if pet == 'code-cat' and state in CAT_MOVES:
        tail = next((i for i,n in enumerate(children) if named(n, '-tail')), -1)
        if tail >= 0:
            body = children[tail+1]
            suffix = CAT_MOVES[state]
            if named(body, suffix):
                klass = next(c for c in body.get('class','').split() if c.endswith(suffix))
                body.attrib.pop('class')
                start = tail
                if state == 'fly':
                    start = next(i for i,n in enumerate(children) if named(n, '-wingL'))
                end = len(children)
                stop = {'teleport':'-flash', 'hover':'-pad', 'skate':'', 'glitch':''}.get(state)
                if stop:
                    end = next((i for i in range(tail+2,len(children)) if named(children[i],stop)),end)
                if state in ('skate','glitch'):
                    end -= 1
                pose = create_group(root, children[start:end], klass)
                if state == 'patrol':
                    outer = create_group(root, [pose], 'kuro-native-patrol')
                    css.append('.kuro-native-patrol{animation:kuroNativePatrol 4.8s ease-in-out infinite;transform-origin:60px 102px}@keyframes kuroNativePatrol{0%,100%{transform:translateX(-12px) scaleX(1)}48%{transform:translateX(12px) scaleX(1)}50%{transform:translateX(12px) scaleX(-1)}96%{transform:translateX(-12px) scaleX(-1)}}')
    else:
        pose = next((n for n in children if named(n, '-wrap')), None)

    if state == 'cloud-ride':
        if pet == 'code-cat':
            cat = next((n for n in children if named(n,'-bob')), None)
            cloud = next((n for n in children if named(n,'-drift')), None)
            if cat is not None and cloud is not None:
                root.remove(cat)
                cloud.insert(0, cat)
        elif pose is not None:
            move_after(root, pose)
    if pose is not None and pet != 'code-cat' and state in ('skate','jetpack','broom','surf','rocket'):
        move_after(root, pose, skip_text=state == 'rocket')

    if state == 'teleport' and pose is not None:
        for child in list(root):
            if child is not pose and any(named(child,s) for s in ('-spin','-backspin','-flash')):
                root.remove(child)
        pose.set('class','kuro-native-teleport')
        css.append('''
.kuro-native-teleport { transform-origin:60px 65px; animation:kuroNativeTeleport 3.6s ease-in-out infinite }
@keyframes kuroNativeTeleport {
  0%,100% { transform:translate(0,0) scale(.78); opacity:1 }
  14% { transform:translate(-23px,7px) scale(.7); opacity:1 }
  23% { transform:translate(-32px,10px) scale(.43); opacity:1 }
  32%,44% { transform:translate(-36px,11px) scale(.10); opacity:0 }
  48%,55% { transform:translate(36px,11px) scale(.10); opacity:0 }
  69% { transform:translate(32px,10px) scale(.55); opacity:1 }
  83% { transform:translate(19px,5px) scale(.8); opacity:1 }
}
.kuro-vortex-ring { transform-origin:0 0; animation:kuroVortexRing 1.8s linear infinite }
.kuro-vortex-out .kuro-vortex-ring { animation-direction:reverse }
@keyframes kuroVortexRing { to { transform:rotate(360deg) } }
.kuro-vortex-flash { animation:kuroVortexFlash 3.6s ease-out infinite }
.kuro-vortex-out .kuro-vortex-flash { animation-delay:1.12s }
@keyframes kuroVortexFlash { 0%,25%,45%,100%{opacity:0} 31%{opacity:.7} }
''')
        insert = list(root).index(pose)
        for x, side in [(24,'in'),(96,'out')]:
            root.insert(insert, element(f'''<g class="kuro-vortex-{side}" transform="translate({x} 76)">
                <circle r="17" fill="#312e81" opacity=".32"/>
                <circle r="10.5" fill="#07071a" stroke="#c084fc" stroke-width="1.1"/>
                <g class="kuro-vortex-ring">
                    <circle r="13.5" fill="none" stroke="#8b5cf6" stroke-width="2.6" stroke-dasharray="18 7"/>
                    <circle r="8.6" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="6 9"/>
                    <circle cx="14" cy="0" r="1.8" fill="#e9d5ff"/>
                </g>
                <circle class="kuro-vortex-flash" r="9.5" fill="#ddd6fe" opacity="0"/>
            </g>'''))
            insert += 1
    if state == 'rocket':
        for child in list(root):
            if tagged(child,'text') and (child.text or '').strip() == '3..2..1':
                root.remove(child)
        root.append(element('''<g aria-hidden="true" stroke="#172554" stroke-width=".4" paint-order="stroke" font-family="monospace" font-size="13" text-anchor="middle" font-weight="bold" fill="#fef08a">
            <text class="kuro-count-three" x="104" y="26">3</text><text class="kuro-count-two" x="104" y="26">2</text><text class="kuro-count-one" x="104" y="26">1</text>
        </g>'''))
        css.append('''
.kuro-count-three,.kuro-count-two,.kuro-count-one { animation:kuroNativeCountdown 3s step-end infinite }
.kuro-count-two { animation-delay:.32s; opacity:0 }
.kuro-count-one { animation-delay:.64s; opacity:0 }
@keyframes kuroNativeCountdown { 0%{opacity:1} 10.66%,100%{opacity:0} }
''')
    if css:
        extra = ET.SubElement(defs,'{'+SVG+'}style')
        extra.text = '\n'.join(css)
    return ET.tostring(root, encoding='unicode')


build = Path.home()/'AppData/Local/KuroLab/opencode/build_animation.py'
source = build.read_text(encoding='utf-8-sig')
if 'from kurolab_motion import normalize_motion' not in source:
    source = source.replace('from PIL import Image, ImageChops\n','from PIL import Image, ImageChops\nfrom kurolab_motion import normalize_motion\n')
    source = source.replace("RENDER_VERSION = '3-144px'", "RENDER_VERSION = '4-144px'")
    source = source.replace("'svg':raw.decode('utf-8-sig')", "'svg':normalize_motion(root,pet,state,raw.decode('utf-8-sig'))")
    source = source.replace("threads=", "threads=")
    build.write_text(source,encoding='utf-8')
