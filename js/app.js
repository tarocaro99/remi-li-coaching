// Shared runtime for every screen.
// Each screen is a class (js/screens/*.js) that holds its state and returns the values
// its markup needs from renderVals(). The markup itself sits in the page's
// <script type="text/x-template" id="screen"> block and is rendered with Vue.
import { createApp, reactive, watchEffect, markRaw } from './vendor/vue.esm-browser.prod.js';
import { ICON_DATA } from './icons.js';
import { FrostIcon, iconDefs } from './components/frost-icon.js';
import { AppSidebar } from './components/sidebar.js';
import { AiAssistant } from './components/assistant.js';
import { TodayCard, TodayButton, TodayDrawer } from './components/today.js';

// Icons with the clip-path id the frosted style needs.
export const ICONS = markRaw(Object.fromEntries(
  Object.entries(ICON_DATA).map(([name, ic]) => [name, { ...ic, cid: `url(#fc-${name})` }])
));

const TOAST_MS = 2600;

// Base class for screens. Keeps the small setState API the screens were written with.
export class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }

  setState(patch, done) {
    const next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    if (next) Object.assign(this.state, next);
    if (done) queueMicrotask(done);
  }

  // Short confirmation pill at the bottom of the screen.
  toast(msg) {
    this.setState({ aiToast: msg });
    clearTimeout(this._t);
    this._t = setTimeout(() => this.setState({ aiToast: null }), TOAST_MS);
  }

  // Values for the assistant panel. items: [{ label, kind, draft, action, done }]
  aiVals(items, placeholder) {
    const st = this.state;
    const pick = st.aiPick;
    const cur = pick == null ? null : items[pick];
    return {
      open: !!st.aiOpen,
      closed: !st.aiOpen,
      btnLabel: st.aiOpen ? 'Close chat' : 'Chat with your assistant',
      toggle: () => this.setState({ aiOpen: !st.aiOpen, aiPick: null }),
      items: items.map((s, i) => ({ label: s.label, bg: i === pick ? '#EDF2E2' : '#FFFFFF', pick: () => this.setState({ aiPick: i }) })),
      hasDraft: !!cur,
      kind: cur ? cur.kind : '',
      draft: cur ? cur.draft : '',
      sendLabel: cur ? (cur.action || 'Send') : 'Send',
      clear: () => this.setState({ aiPick: null }),
      send: () => { this.setState({ aiOpen: false, aiPick: null }); this.toast(cur ? cur.done : 'Done'); },
      placeholder,
      toast: !!st.aiToast,
      toastText: st.aiToast || '',
    };
  }
}

// Client photos, keyed by the initials the screens use for avatars.
const CLIENTS = { DP: 'dana', BL: 'ben', TK: 'tanvi', GO: 'glenn', MI: 'marisol', BH: 'bea', ED: 'elaine', SM: 'shun', TR: 'tasha', FK: 'faisal' };
export const profileHref = id => (id === 'dana' ? '1.1-crm-profile.html' : `1.1-crm-profile.html?id=${id}`);

// Any object with `ini` (initials) is an avatar: add its photo and a link to that client's profile.
function withPhotos(o, depth = 0) {
  if (depth > 7 || !o || typeof o !== 'object') return o;
  if (Array.isArray(o)) { o.forEach(x => withPhotos(x, depth + 1)); return o; }
  if (typeof o.ini === 'string') {
    if (o._ini === undefined) o._ini = o.ini;
    const id = CLIENTS[o._ini];
    const src = id ? `assets/p/${id}.jpg` : (o._ini === 'RL' || o._ini === 'YO') ? 'assets/remi.jpg' : null;
    o.ph = src ? `url(${src})` : 'none';
    o.ini = src ? '' : o._ini;
    o.href = id ? profileHref(id) : '1-crm.html';
    o.pe = id ? 'auto' : 'none';
    o.ti = id ? '0' : '-1';
    o.profD = id ? 'inline-flex' : 'none';
  }
  for (const k in o) if (k !== 'I' && o[k] && typeof o[k] === 'object') withPhotos(o[k], depth + 1);
  return o;
}

// URL parameters set the starting state, so any moment of a flow has its own link.
// 1.1-crm-profile.html?id=ben, 3.1-cal-booking.html?client=ben, 1-crm.html?aiOpen=true&aiPick=0, 3-cal.html?sel=danaTue
const ALIASES = { id: 'cid' };
function applyQuery(state) {
  for (const [k, raw] of new URLSearchParams(location.search)) {
    const key = ALIASES[k] || k;
    if (!(key in state)) continue;
    let v; try { v = JSON.parse(raw); } catch { v = raw; }
    state[key] = v;
    if (key === 'client' && 'c0' in state) state.c0 = v;
  }
}

// The preview board names each phone frame (window.name = 'device-ios' or 'device-android')
// so the app can reserve the status bar and home bar of that phone, even after navigating.
const DEVICE = /^device-(ios|android)$/.exec(window.name);
if (DEVICE) document.documentElement.dataset.device = DEVICE[1];

export function mount(Screen) {
  const screen = new Screen({});
  applyQuery(screen.state);
  screen.state = reactive(screen.state);

  const vals = reactive({});
  watchEffect(() => {
    const next = withPhotos(screen.renderVals());
    for (const k of Object.keys(vals)) if (!(k in next)) delete vals[k];
    Object.assign(vals, next);
  });

  document.body.insertAdjacentHTML('afterbegin', iconDefs(Object.keys(ICONS).map(n => [n, ICONS[n].m])));

  createApp({ template: '#screen', data: () => vals, unmounted: () => clearTimeout(screen._t) })
    .component('frost-icon', FrostIcon)
    .component('app-sidebar', AppSidebar)
    .component('ai-assistant', AiAssistant)
    .component('today-card', TodayCard)
    .component('today-button', TodayButton)
    .component('today-drawer', TodayDrawer)
    .mount('#app');
}
