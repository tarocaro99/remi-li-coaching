// Today's shortlist: the handful of things Remi commits to today, picked from across her
// clients, the club and the calendar, plus anything she types in. Capped at five on purpose.
// Kept in localStorage so it follows her from screen to screen.
//   <today-card>    desktop sidebar card
//   <today-button>  icon button with a count (tablet rail, phone top bar)
//   <today-drawer>  the full list: a side panel on desktop and tablet, a bottom sheet on phones
import { reactive, watch } from '../vendor/vue.esm-browser.prod.js';

const KEY = 'remi-today-v1';
const MAX = 5;

// Suggestions come from what the other screens already know needs Remi today.
const SUGGESTED = [
  { id: 'dana-fu', title: 'Send Dana her follow-up', sub: '3 days overdue', href: '1.1-crm-profile.html', urgent: true },
  { id: 'dana-wrap', title: 'Write Dana’s Tuesday wrap-up', sub: 'Wrap-up due', href: '3-cal.html?sel=danaTue&dayI=1', urgent: true },
  { id: 'tanvi-brief', title: 'Read Tanvi’s brief', sub: 'Session at 4:30 PM', href: '3-cal.html?sel=tanvi' },
  { id: 'tanvi-log', title: 'Send Tanvi the sleep-log template', sub: 'Due tomorrow', href: '1.1-crm-profile.html?id=tanvi' },
  { id: 'ben-check', title: 'Check in on Ben', sub: 'Quiet for 14 days', href: '1.1-crm-profile.html?id=ben' },
  { id: 'glenn-brief', title: 'Look over Glenn’s brief', sub: 'Session tomorrow at 10 AM', href: '1.1-crm-profile.html?id=glenn' },
  { id: 'bea-win', title: 'Reply to Bea’s win in #wins', sub: 'Posted at 12:40 PM', href: '2-comm.html' },
  { id: 'quest-nudge', title: 'Nudge #after-bedtime about the quest', sub: '5 of 7 are in so far', href: '2.1-comm-channel.html' },
];
const SEED = [
  { id: 'tanvi-brief', done: true },
  { id: 'dana-fu', done: false },
  { id: 'dana-wrap', done: false },
];

const byId = id => SUGGESTED.find(s => s.id === id);
const full = (x) => ({ ...(byId(x.id) || {}), ...x });

function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) return v; } catch (e) { /* storage off */ }
  return SEED.map(x => ({ ...x }));
}

export const today = reactive({ items: load(), open: false, draft: '' });
// another window of the site (the phone frame, another tab) changed the list
window.addEventListener('storage', (e) => { if (e.key === KEY) today.items = load(); });
watch(() => today.items, v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage off */ } }, { deep: true });

const api = {
  list: () => today.items.map(full),
  left: () => today.items.filter(x => !x.done).length,
  done: () => today.items.filter(x => x.done).length,
  isFull: () => today.items.length >= MAX,
  toggle: (id) => { const x = today.items.find(i => i.id === id); if (x) x.done = !x.done; },
  remove: (id) => { today.items = today.items.filter(i => i.id !== id); },
  add: (id) => { if (!api.isFull() && !today.items.some(i => i.id === id)) today.items.push({ id, done: false, fresh: true }); },
  addOwn: () => {
    const t = today.draft.trim();
    if (!t || api.isFull()) return;
    today.items.push({ id: 'own-' + Date.now(), title: t, sub: 'Your task', done: false, own: true, fresh: true });
    today.draft = '';
  },
  clearDone: () => { today.items = today.items.filter(i => !i.done); },
  openDrawer: () => { today.open = true; },
  close: () => { today.open = false; },
};

const CHECK = 'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z';

const shared = {
  data: () => ({ t: today }),
  computed: {
    items() { return api.list(); },
    left() { return api.left(); },
    doneN() { return api.done(); },
    total() { return this.t.items.length; },
  },
  methods: { ...api, check: () => CHECK },
};

// Desktop sidebar card.
export const TodayCard = {
  ...shared,
  template: `
<div class="glass today-card" data-layer="today card" style="position:relative;margin:10px 6px 0;padding:12px 12px 10px;border-radius:16px;display:flex;flex-direction:column;gap:6px">
<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
<button @click="openDrawer" style="all:unset;cursor:pointer;font-size:14px;font-weight:700">Today</button>
<span class="num" style="font-size:13px;color:#5E6B58">{{ total ? doneN + ' of ' + total + ' done' : 'Nothing yet' }}</span>
</div>
<template v-for="x in items.slice(0, 4)" :key="x.id">
<button @click="toggle(x.id)" role="checkbox" :aria-checked="x.done ? 'true' : 'false'" :aria-label="x.title" class="row" style="all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:3px 0;border-radius:8px;font-size:13px;min-width:0">
<span :style="\`width:18px;height:18px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;background:\${x.done ? '#4F6B35' : '#FFFFFF'};border:1.5px solid \${x.done ? '#4F6B35' : (x.urgent ? '#E58BA6' : '#C9D3C0')}\`"><svg v-if="x.done" class="stamp" aria-hidden="true" width="11" height="11" viewBox="0 0 256 256"><path :d="check()" fill="#FFFFFF" /></svg></span>
<span :style="\`flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:\${x.done ? '#5E6B58' : '#2F3D2E'};text-decoration:\${x.done ? 'line-through' : 'none'}\`">{{ x.title }}</span>
</button>
</template>
<span v-if="items.length > 4" style="font-size:13px;color:#5E6B58">and {{ items.length - 4 }} more</span>
<button @click="openDrawer" class="btn btn-soft" style="justify-content:center;padding:7px 12px;font-size:13px;margin-top:4px">{{ total ? 'Edit shortlist' : 'Plan my day' }}</button>
</div>`,
};

// Compact entry point: icon with the number still to do.
export const TodayButton = {
  ...shared,
  props: { I: Object },
  template: `
<button @click="openDrawer" class="btn btn-soft today-btn" data-layer="today button" :aria-label="'Today’s shortlist, ' + left + ' to do'" :title="'Today, ' + left + ' to do'" style="position:relative;padding:8px;border-radius:50%">
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 256 256"><frost-icon :ic="I.listChecks" tint="#BBD3A0" front="#2F3D2E" /></svg>
<span v-if="left" class="num" style="position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#2F3D2E;color:#FFFFFF;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #FBFCFA">{{ left }}</span>
</button>`,
};

// The full shortlist.
export const TodayDrawer = {
  ...shared,
  props: { I: Object },
  computed: {
    ...shared.computed,
    pct() { return this.total ? Math.round(this.doneN / this.total * 100) + '%' : '0%'; },
    allDone() { return this.total > 0 && this.doneN === this.total; },
    ideas() { return SUGGESTED.filter(s => !this.t.items.some(i => i.id === s.id)); },
    isFullNow() { return api.isFull(); },
  },
  mounted() { this._k = e => { if (e.key === 'Escape' && today.open) api.close(); }; document.addEventListener('keydown', this._k); },
  unmounted() { document.removeEventListener('keydown', this._k); },
  template: `
<teleport to="body">
<template v-if="t.open">
<div class="today-scrim" @click="close" style="position:fixed;inset:0;z-index:90;background:rgba(47,61,46,.18)"></div>
<aside class="glass slide today-drawer" role="dialog" aria-modal="true" aria-label="Today’s shortlist" data-layer="today drawer" style="position:fixed;top:16px;right:16px;bottom:16px;width:420px;z-index:91;border-radius:24px;display:flex;flex-direction:column;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(250,252,248,.96));color:#2F3D2E;font-family:'Hanken Grotesk',system-ui,sans-serif">
<div style="padding:20px 20px 14px;border-bottom:1px solid rgba(47,61,46,.08);display:flex;flex-direction:column;gap:12px">
<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
<div style="display:flex;flex-direction:column;gap:2px"><h2 class="h" style="margin:0;font-size:22px">Today’s shortlist</h2><span style="font-size:13px;color:#5E6B58">Thursday, December 17. Five things at most, so the day stays doable.</span></div>
<button @click="close" aria-label="Close shortlist" class="btn btn-soft" style="padding:7px;flex:none"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 256 256"><path :d="I.x.f" fill="#2F3D2E" /></svg></button>
</div>
<div style="display:flex;align-items:center;gap:10px">
<span style="flex:1;height:6px;border-radius:6px;background:#E6EDE0;overflow:hidden"><span :style="\`display:block;height:100%;width:\${pct};border-radius:6px;background:#8FAE6B;transition:width .5s cubic-bezier(.2,.8,.2,1)\`"></span></span>
<span class="num" style="font-size:13px;font-weight:600;color:#4F6B35">{{ doneN }} of {{ total }} done</span>
</div>
</div>

<div class="scroll" style="flex:1;min-height:0;padding:14px 20px 20px;display:flex;flex-direction:column;gap:18px">
<div v-if="allDone" class="pop" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;background:#EEF4E6">
<svg class="stamp" aria-hidden="true" width="36" height="36" viewBox="0 0 44 44" style="flex:none"><circle cx="22" cy="22" r="19" fill="none" stroke="#8FAE6B" stroke-width="2.5" stroke-dasharray="3 3" /><circle cx="22" cy="22" r="14" fill="#E8F0DD" stroke="#8FAE6B" stroke-width="2" /><path d="M15 22.5l5 5 9-10" fill="none" stroke="#4F6B35" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
<span style="display:flex;flex-direction:column"><span style="font-weight:700;font-size:15px">Day cleared</span><span style="font-size:13px;color:#5E6B58">Everything on today’s list is done.</span></span>
</div>

<div style="display:flex;flex-direction:column">
<template v-for="x in items" :key="x.id">
<div :class="x.fresh ? 'pop' : ''" data-layer="today item" style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid rgba(47,61,46,.07)">
<button @click="toggle(x.id)" role="checkbox" :aria-checked="x.done ? 'true' : 'false'" :aria-label="x.title" style="all:unset;cursor:pointer;flex:none;width:44px;height:44px;margin:-10px -10px -10px -10px;display:flex;align-items:center;justify-content:center">
<span :style="\`width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:\${x.done ? '#4F6B35' : '#FFFFFF'};border:2px solid \${x.done ? '#4F6B35' : (x.urgent ? '#E58BA6' : '#C9D3C0')};transition:background .2s\`"><svg v-if="x.done" class="stamp" aria-hidden="true" width="13" height="13" viewBox="0 0 256 256"><path :d="check()" fill="#FFFFFF" /></svg></span>
</button>
<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:1px">
<span :style="\`font-size:15px;font-weight:600;line-height:1.3;color:\${x.done ? '#5E6B58' : '#2F3D2E'};text-decoration:\${x.done ? 'line-through' : 'none'}\`">{{ x.title }}</span>
<span :style="\`font-size:13px;color:\${x.urgent && !x.done ? '#B23A62' : '#5E6B58'}\`">{{ x.sub }}</span>
</span>
<a v-if="x.href" :href="x.href" @click="close" class="btn btn-soft" style="padding:6px 12px;font-size:13px;flex:none">Open</a>
<button @click="remove(x.id)" :aria-label="'Remove ' + x.title" class="btn" style="padding:8px;background:transparent;flex:none"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 256 256"><path :d="I.x.f" fill="#5E6B58" /></svg></button>
</div>
</template>
<div v-if="!items.length" style="padding:18px 0;font-size:14px;color:#5E6B58">Nothing on today’s list yet. Pick a few from below, or add your own.</div>
</div>

<form @submit.prevent="addOwn" class="today-add" style="display:flex;gap:8px;align-items:center">
<label class="glass" style="flex:1;display:flex;align-items:center;border-radius:999px;padding:4px 6px 4px 16px;min-width:0">
<input v-model="t.draft" :disabled="isFullNow" aria-label="Add your own task" :placeholder="isFullNow ? 'List is full' : 'Add your own task'" style="flex:1;min-width:0;border:0;outline:0;background:transparent;font-size:14px;padding:8px 0">
</label>
<button type="submit" class="btn btn-ink lg" :style="\`flex:none;opacity:\${t.draft.trim() && !isFullNow ? 1 : .5}\`" :aria-disabled="!t.draft.trim() || isFullNow">Add</button>
</form>

<div v-if="ideas.length" style="display:flex;flex-direction:column;gap:2px">
<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:4px"><span style="font-size:14px;font-weight:700">Suggested for today</span><span style="font-size:13px;color:#5E6B58">{{ isFullNow ? 'Finish or remove one to add more' : 'From your clients and the club' }}</span></div>
<template v-for="s in ideas" :key="s.id">
<div data-layer="today suggestion" style="display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid rgba(47,61,46,.06)">
<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:1px"><span style="font-size:14px;font-weight:500">{{ s.title }}</span><span :style="\`font-size:13px;color:\${s.urgent ? '#B23A62' : '#5E6B58'}\`">{{ s.sub }}</span></span>
<button @click="add(s.id)" :aria-disabled="isFullNow" class="btn btn-soft" :style="\`padding:6px 14px;font-size:13px;flex:none;opacity:\${isFullNow ? .45 : 1}\`">Add</button>
</div>
</template>
</div>
</div>

<div v-if="doneN" style="padding:12px 20px;border-top:1px solid #EEF2EA;display:flex;justify-content:flex-end" class="today-foot">
<button @click="clearDone" class="btn btn-soft" style="padding:8px 16px;font-size:13px">Clear done</button>
</div>
</aside>
</template>
</teleport>`,
};
