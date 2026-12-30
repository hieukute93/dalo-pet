// Run: node check_plugin.mjs <plugin-root>
// Exercises gui.ts against a mocked Rune host and verifies animation assets on disk.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import vm from "node:vm";

const root = path.resolve(process.argv[2] || path.join(import.meta.dirname, ".."));
const source = fs
  .readFileSync(path.join(root, "gui.ts"), "utf8")
  .replace(/^import .*$/gm, "")
  .replace("export default plugin.defineWindow", "plugin.defineWindow");

const originals = ["idle", "pet", "typing", "thinking", "done", "action"];
const expressions = "sleepy love surprised angry giggle shy sad scared smug excited confused deadpan wink chill focused troll dizzy victory error hungry loading bored curious sneeze".split(" ");
const actions = "walk run tiptoe skate jump patrol fly cloud-ride jetpack broom surf hover teleport portal wormhole glitch rocket fall".split(" ");
const statesFor = (category) => category.states;
const categories = [
  { id: "originals", count: 6, states: originals },
  { id: "expressions", count: 24, states: expressions },
  { id: "actions", count: 18, states: actions },
];
const pets = ["jade-dragon", "fire-phoenix", "space-astronaut", "wise-owl", "moon-witch", "fox-chibi", "sakura-bunny", "ocean-shark", "gangster-pawn", "ice-penguin", "ai-robot", "black-cat", "noel-snowman", "tet-lion", "code-cat", "pixel-knight", "cloud-whale", "halloween-pumpkin", "midautumn-carp", "valentine-cupid", "summer-corgi", "onsen-capybara", "matcha-panda", "saigon-coffee"];
assert.deepEqual(statesFor(categories[0]), originals);
assert.equal(originals.length, 6);
assert.equal(expressions.length, 24);
assert.equal(actions.length, 18);

let now = 1_000_000;
let nextTimer = 0;
const pending = new Map();
const task = {
  delay(seconds, callback) {
    const id = ++nextTimer;
    pending.set(id, { when: now + seconds * 1000, callback });
    return id;
  },
  cancel: (id) => pending.delete(id),
};
function advance(milliseconds) {
  const end = now + milliseconds;
  for (;;) {
    const next = [...pending]
      .filter(([, entry]) => entry.when <= end)
      .sort((a, b) => a[1].when - b[1].when || a[0] - b[0])[0];
    if (!next) break;
    pending.delete(next[0]);
    now = next[1].when;
    next[1].callback();
  }
  now = end;
}

const signal = () => {
  const listeners = [];
  let version = 0;
  return {
    Connect: (callback) => {
      listeners.push(callback);
      return { Disconnect() {} };
    },
    Fire(...args) {
      version++;
      for (const callback of [...listeners]) callback(...args);
    },
    Version: () => version,
  };
};

const prefs = new Map([
  ["pet", "code-cat"],
  ["manual", false],
  ["sound", true],
  ["skit", true],
  ["animated", true],
  ["enabled", true],
  ["size", 118],
  ["pos", { x: 0, y: 0 }],
]);
const Store = {
  Value(key, fallback) {
    if (!prefs.has(key)) prefs.set(key, fallback);
    return { Get: () => prefs.get(key), Set: (value) => prefs.set(key, value) };
  },
};

let focused = true;
let playing = true;
let reduced = false;
let session = { id: "one", serverId: "local", busy: false, status: "idle" };
let theme = { id: "default", name: "Default", scheme: "dark" };
const audio = [];
let openDialog = null;
let dialogClosed = 0;
let popoverClosed = 0;
const services = {
  Store,
  Theme: { Current: () => theme, IsDark: () => true, Changed: signal() },
  Sessions: { Routed: () => session, Changed: signal(), RoutedChanged: signal() },
  Composer: { Focused: () => focused, TextChanged: signal(), FocusChanged: signal() },
  Images: {
    Load: (src) => src,
    State: () => ({ status: playing ? "loaded" : "loading" }),
  },
  Dialog: {
    Open: (id) => {
      openDialog = id;
    },
    Close: () => {
      dialogClosed++;
    },
  },
  Layout: { Narrow: () => false },
  Popover: {
    Close: () => {
      popoverClosed++;
    },
  },
  App: { ReducedMotion: () => reduced, ReducedMotionChanged: signal() },
  Audio: {
    PlayBytesAsync(bytes, mime, options) {
      audio.push({ bytes, mime, options });
      return Promise.resolve(true);
    },
  },
};

const registrations = {
  AddTheme: [],
  AddDialog: [],
  AddSettingsPage: [],
  AddCommand: [],
  AddComposerPill: [],
  AddSlot: [],
};
const ctx = {
  GetService: (key) => {
    if (!services[key]) throw new Error("Unexpected service: " + key);
    return services[key];
  },
  CreateSignal: signal,
  Disposing: signal(),
};
for (const name of Object.keys(registrations)) ctx[name] = (spec) => registrations[name].push(spec);
const ui = new Proxy({}, { get: (_target, kind) => (props, children) => ({ kind, props, children }) });
vm.runInNewContext(source, {
  plugin: { defineWindow: (run) => run(ctx) },
  ui,
  task,
  Date: { now: () => now },
  Number,
  String,
  Math,
  Array,
  Object,
  isFinite,
  Promise,
});

assert.equal(registrations.AddTheme.length, 24);
assert.deepEqual(new Set(registrations.AddTheme.map((item) => item.id)), new Set(pets));
for (const item of registrations.AddTheme) {
  assert.ok(item.dark?.palette?.neutral && item.light?.palette?.neutral, item.id);
}
assert.equal(registrations.AddDialog.length, 1);
assert.equal(registrations.AddDialog[0].id, "controls");
assert.equal(registrations.AddSettingsPage.length, 1);
assert.equal(registrations.AddSettingsPage[0].id, "settings");
assert.equal(registrations.AddCommand[0].slash?.name, "kurolab");
assert.equal(registrations.AddSlot.length, 1);
const slot = registrations.AddSlot[0];
assert.equal(slot.at, "window.overlay");
const dialog = registrations.AddDialog[0];

registrations.AddComposerPill[0].run();
assert.equal(openDialog, "controls");
assert.equal(popoverClosed, 1);

const view = { reducedMotion: false, Memo: (_name, _version, render) => render() };
function flatten(node) {
  if (!node) return [];
  if (Array.isArray(node)) return node.flatMap(flatten);
  return [node, ...(Array.isArray(node.children) ? node.children.flatMap(flatten) : [])];
}
function controls() {
  return flatten(dialog.render(view, {}));
}
function press(match) {
  const node = controls().find((item) => item.kind === "button" && typeof item.props.text === "string" && match.test(item.props.text) && !item.props.disabled);
  assert.ok(node, "Button not found: " + match);
  node.props.onPress();
}
function overlay(props = { width: 1340, height: 850 }) {
  return flatten(slot.render(view, props));
}
function artworkNode() {
  return overlay().find((node) => node.kind === "image");
}
function petImage() {
  const image = artworkNode();
  return image && (image.props.image || image.props.src);
}
function hit() {
  const node = overlay().find((item) => item.props?.key === "kuro-pet-hit");
  assert.ok(node, "Pet hit box missing");
  return node;
}
function assertPos(actual, x, y) {
  assert.equal(actual.x, x);
  assert.equal(actual.y, y);
}
function assertWebP(pet, state, message = "") {
  assert.equal(petImage(), `animations/${pet}/${state}.webp`, message);
  assert.ok(fs.existsSync(path.join(root, petImage())), "Missing asset " + petImage());
}
function selectTab(id) {
  const tab = controls().find((item) => item.props?.key === "kuro-tab-" + id);
  assert.ok(tab, "Tab missing: " + id);
  tab.props.onPress();
}

assertWebP("code-cat", "idle");
let checked = 1;

// Select every pet, then all 48 states for that pet. Verify each overlay target exists.
const petCards = controls().filter((node) => node.props?.key?.startsWith("pet-"));
assert.equal(petCards.length, 24);
for (const pet of pets) {
  selectTab("pets");
  const card = controls().find((node) => node.props?.key === "pet-" + pet);
  assert.ok(card, "Pet card missing: " + pet);
  card.props.onPress();
  assertWebP(pet, "idle", "after selecting " + pet);
  assert.equal(prefs.get("manual"), true);
  checked++;
  for (const category of categories) {
    selectTab(category.id);
    const cards = controls().filter((node) => node.props?.key?.startsWith("state-"));
    assert.equal(cards.length, category.count, `${pet}/${category.id} count`);
    for (const state of category.states) {
      const stateCard = controls().find((node) => node.props?.key === "state-" + state);
      assert.ok(stateCard, `${pet}/${state} card missing`);
      stateCard.props.onPress();
      assertWebP(pet, state, `${pet}/${state}`);
      checked++;
      stateCard.props.onPress();
      assertWebP(pet, "idle", `${pet}/${state} toggled off`);
    }
  }
}
selectTab("pets");
assert.equal(petImage(), "animations/saigon-coffee/idle.webp");

// Select code-cat again for chat and interaction checks.
controls().find((node) => node.props?.key === "pet-code-cat").props.onPress();
assert.equal(prefs.get("pet"), "code-cat");
advance(3500);

// Typing, focus loss, busy/done, error and waiting states.
services.Composer.TextChanged.Fire("abc");
assertWebP("code-cat", "typing");
advance(1100);
assertWebP("code-cat", "idle");
services.Composer.TextChanged.Fire("abc");
focused = false;
services.Composer.FocusChanged.Fire(false);
assertWebP("code-cat", "idle");
focused = true;
services.Composer.TextChanged.Fire("   ");
assertWebP("code-cat", "idle");

session = { ...session, busy: true, status: "busy" };
services.Sessions.Changed.Fire();
assertWebP("code-cat", "thinking");
advance(2100);
session = { ...session, busy: false, status: "idle" };
services.Sessions.Changed.Fire();
assertWebP("code-cat", "done");
assert.equal(audio.length, 1);
assert.equal(audio[0].options.volume, 0.18);
advance(3100);
assertWebP("code-cat", "idle");
session = { ...session, status: "error" };
services.Sessions.Changed.Fire();
assertWebP("code-cat", "error");
session = { ...session, status: "waiting-question" };
services.Sessions.Changed.Fire();
assertWebP("code-cat", "loading");
session = { ...session, status: "idle" };
services.Sessions.Changed.Fire();
assertWebP("code-cat", "done", "leaving a waiting state marks that turn done");
advance(3100);
assertWebP("code-cat", "idle");

// Hover, petting and chime.
hit().props.onHover({ entered: true });
assertWebP("code-cat", "action");
hit().props.onHover({ entered: false });
assertWebP("code-cat", "idle");
advance(300);
hit().props.onPress();
assertWebP("code-cat", "pet");
const pettingCalls = audio.length;
assert.equal(pettingCalls, 2);
assert.equal(audio.at(-1).mime, "audio/wav");
assert.equal(audio.at(-1).options.volume, 0.22);
assert.equal(audio.at(-1).bytes.slice(0, 8), "UklGRrQb");
assert.ok(overlay().some((node) => node.props?.key === "kuro-speech"));
advance(3000);
assertWebP("code-cat", "idle");

// Drag bounds, cancel, and saved position.
let position = prefs.get("pos");
hit().props.onDrag({ phase: "down" });
hit().props.onDrag({ phase: "move", dx: 2, dy: 1 });
assert.deepEqual(prefs.get("pos"), position);
hit().props.onDrag({ phase: "move", dx: -100, dy: -60 });
hit().props.onDrag({ phase: "up" });
position = prefs.get("pos");
assertPos(position, -100, -60);
assert.equal(overlay().find((node) => node.props?.key === "kuro-pet-root").props.pin.right, 114);
assert.equal(overlay().find((node) => node.props?.key === "kuro-pet-root").props.pin.bottom, 68);
advance(300);
hit().props.onDrag({ phase: "down" });
hit().props.onDrag({ phase: "move", dx: 5000, dy: 5000 });
hit().props.onDrag({ phase: "up" });
assertPos(prefs.get("pos"), 0, 0);
hit().props.onDrag({ phase: "down" });
hit().props.onDrag({ phase: "move", dx: -300, dy: -200 });
hit().props.onDrag({ phase: "up", cancelled: true });
assertPos(prefs.get("pos"), 0, 0);
hit().props.onDrag({ phase: "down" });
hit().props.onDrag({ phase: "move", dx: -300, dy: -200 });
hit().props.onDrag({ phase: "up" });
assertPos(prefs.get("pos"), -300, -200);
press(/Về góc/);
assertPos(prefs.get("pos"), 0, 0);
advance(300);

// Size control, reduced motion, animated toggle, auto-skit, sound toggle and enabled toggle.
const sizeSelect = controls().find((node) => node.kind === "select");
assert.ok(sizeSelect, "Size select missing");
assert.equal(sizeSelect.props.value, "118");
sizeSelect.props.onChange({ value: "150" });
assert.equal(prefs.get("size"), 150);
assert.equal(artworkNode().props.w, 150);
assert.equal(artworkNode().props.h, 150);
assert.equal(controls().find((node) => node.kind === "select").props.value, "150");
controls().find((node) => node.kind === "select").props.onChange({ value: "999" });
assert.equal(prefs.get("size"), 150);
sizeSelect.props.onChange({ value: "92" });
assert.equal(prefs.get("size"), 92);
assert.equal(artworkNode().props.w, 92);

playing = false;
assert.equal(petImage(), "pets/code-cat/idle.svg");
playing = true;
assertWebP("code-cat", "idle");
reduced = true;
services.App.ReducedMotionChanged.Fire();
assert.equal(petImage(), "pets/code-cat/idle.svg");
reduced = false;
services.App.ReducedMotionChanged.Fire();
assertWebP("code-cat", "idle");

advance(15100);
assertWebP("code-cat", "walk", "first auto skit");
assert.equal(audio.length, pettingCalls);
advance(2600);
assertWebP("code-cat", "idle", "after walk");
press(/Tự diễn: bật/);
advance(20000);
assertWebP("code-cat", "idle", "auto skit disabled");
press(/Tự diễn: tắt/);
press(/Chuyển động: bật/);
assert.equal(petImage(), "pets/code-cat/idle.svg");
advance(20000);
assert.equal(petImage(), "pets/code-cat/idle.svg");
press(/Chuyển động: tắt/);
assertWebP("code-cat", "idle");

press(/Âm báo: bật/);
advance(300);
hit().props.onPress();
assert.equal(audio.length, pettingCalls, "sound disabled should not play");
advance(3000);
press(/Âm báo: tắt/);
advance(300);
hit().props.onPress();
assert.equal(audio.length, pettingCalls + 1);
assert.equal(audio.at(-1).options.volume, 0.22);
advance(3000);

// Raise size back to the default for the rest of the checks.
controls().find((node) => node.kind === "select").props.onChange({ value: "118" });

press(/Ẩn pet/);
assert.equal(petImage(), undefined);
press(/Hiện pet/);
assertWebP("code-cat", "idle");

// Theme following: manual selection is kept until "Theo theme" is pressed.
theme = { id: "kurolab:wise-owl", name: "KuroLab Ancient Scroll Owl", scheme: "dark" };
services.Theme.Changed.Fire(theme);
assertWebP("code-cat", "idle", "manual pet survives theme switch");
press(/Theo theme/);
assert.equal(prefs.get("manual"), false);
assertWebP("wise-owl", "idle");
theme = { id: "kurolab:matcha-panda", name: "KuroLab Matcha Panda", scheme: "dark" };
services.Theme.Changed.Fire(theme);
assertWebP("matcha-panda", "idle");
theme = { id: "custom", name: "KuroLab Moonlight Witch", scheme: "dark" };
services.Theme.Changed.Fire(theme);
assertWebP("moon-witch", "idle");

// Disposing cancels every pending virtual timer.
ctx.Disposing.Fire();
assert.equal(pending.size, 0);
console.log(`KuroLab check passed: 24 pets, 48 states each (${checked} pet/state selections checked against assets), chat, hover, drag, chime, sizing, themes, motion and visibility toggles.`);
