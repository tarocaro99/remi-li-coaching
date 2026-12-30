import { device } from './device-preview.js';
// Left sidebar: logo, the three tabs, next session, today's shortlist, Remi's card and the Uare.ai credit.
// <app-sidebar active="crm|comm|cal"></app-sidebar>

const TABS = [{"key": "crm", "label": "Clients", "icon": "usersThree", "href": "1-crm.html", "tint": "#BBD3A0"}, {"key": "comm", "label": "Off-Clock Club", "icon": "chatCircleDots", "href": "2-comm.html", "tint": "#F4B9CA"}, {"key": "cal", "label": "Calendar", "icon": "calendarHeart", "href": "3-cal.html", "tint": "#A9D8D0"}];

const BASE = { position: 'relative', display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 10px', borderRadius: '14px', fontSize: '15px', textDecoration: 'none' };
const ACTIVE = {
  background: 'linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0) 60%),#2F3D2E',
  color: '#FFFFFF',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35),0 8px 16px -10px rgba(47,61,46,.6)',
  fontWeight: 600,
};
const IDLE = { background: 'transparent', color: '#2F3D2E', fontWeight: 500 };

export const AppSidebar = {
  props: { active: String },
  data: () => ({ menu: false, canMobile: window.top === window.self }),
  mounted() {
    this._close = () => { this.menu = false; };
    document.addEventListener('click', this._close);
    this._key = e => { if (e.key === 'Escape') this.menu = false; };
    document.addEventListener('keydown', this._key);
  },
  unmounted() { document.removeEventListener('click', this._close); document.removeEventListener('keydown', this._key); },
  methods: { openMobile() { this.menu = false; device.open = true; } },
  computed: {
    // Community gets the lotus painting, the other tabs the misty mountains.
    art() { return this.active === 'comm' ? 'side-lotus.png' : 'side-mountains.png'; },
    asideStyle() { return `position:relative;overflow:hidden;width:256px;flex:none;height:100%;background:linear-gradient(180deg,#FAFAF8,#F4F5F2) ;background:url(assets/${this.art}) right bottom/256px 760px no-repeat,linear-gradient(180deg,#FAFAF8,#F4F5F2);padding:22px 16px 16px;display:flex;flex-direction:column;gap:4px;border-right:1px solid rgba(255,255,255,.8);box-shadow:1px 0 0 rgba(47,61,46,.06)`; },
    nav() {
      return TABS.map(t => {
        const on = t.key === this.active;
        return { ...t, on, ic: this.$root.I[t.icon], style: { ...BASE, ...(on ? ACTIVE : IDLE) },
          tint: on ? 'rgba(255,255,255,.3)' : t.tint, front: on ? '#FFFFFF' : '#2F3D2E' };
      });
    },
  },
  template: `
<aside class="side" :style="asideStyle">
<a href="1-crm.html" class="side-logo" aria-label="Remi Li Coaching home" style="position:relative;display:flex;align-items:center;gap:10px;padding:2px 6px 20px;text-decoration:none">
<svg aria-hidden="true" data-layer="remi li logo mark" width="44" height="44" viewBox="0 0 44 44"><defs><radialGradient id="lgsky" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF" /><stop offset=".6" stop-color="#F8E3EA" /><stop offset="1" stop-color="#E9F1E1" /></radialGradient><clipPath id="lgclip"><circle cx="22" cy="22" r="20" /></clipPath></defs><circle cx="22" cy="22" r="20" fill="url(#lgsky)" /><g clip-path="url(#lgclip)"><circle cx="27" cy="17" r="5.5" fill="#EE9DB5" /><path d="M2 32 C8 24 12 20 16 21 C20 22 22 27 26 26 C31 25 34 19 42 22 L42 44 L2 44Z" fill="#9DBB80" /><path d="M2 36 C12 31 24 33 42 30 L42 44 L2 44Z" fill="#6F8F55" /><ellipse cx="16" cy="38" rx="5" ry="1.6" fill="#C7E5DF" /></g><circle cx="22" cy="22" r="20" fill="none" stroke="#FFFFFF" stroke-width="1.5" /><circle cx="22" cy="22" r="20.8" fill="none" stroke="#2F3D2E" stroke-opacity=".15" /></svg>
<span class="side-word" style="display:flex;flex-direction:column;line-height:1"><span class="logo" style="font-family:'Shantell Sans',system-ui,sans-serif;font-weight:700;font-size:23px;color:#2F3D2E;letter-spacing:-.01em">remi li</span><span style="font-size:9.5px;font-weight:700;letter-spacing:.32em;color:#4F6B35;margin-top:4px">COACHING</span></span>
</a>
<!-- tabs: a column here, an icon rail on tablets, a bottom tab bar on phones (css/responsive.css) -->
<nav class="side-nav" aria-label="Main" style="display:flex;flex-direction:column;gap:4px">
<template v-for="n in nav" :key="n.key">
<a :href="n.href" :aria-current="n.on ? 'page' : null" :title="n.label" :style="n.style"><span class="nav-ic" style="display:inline-flex"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 256 256" style="overflow:visible"><frost-icon :ic="n.ic" :tint="n.tint" :front="n.front" /></svg></span><span class="nav-label">{{ n.label }}</span></a>
</template>
</nav>
<div style="position:relative;margin:14px 6px 0;padding:12px;border-radius:16px" class="glass side-next">
<span style="display:block;font-size:13px;color:#5E6B58">Next session, 4:30 PM</span>
<a href="3-cal.html?sel=tanvi" style="display:block;font-size:14px;font-weight:600;margin-top:2px;text-decoration:none">Tanvi Kulkarni</a>
</div>
<!-- today's shortlist (js/components/today.js): a card here on desktop, an icon button on tablets and phones -->
<today-card></today-card>
<div class="side-foot" style="position:relative;margin-top:auto;display:flex;flex-direction:column;gap:10px">
<today-button :I="$root.I"></today-button>
<today-drawer :I="$root.I"></today-drawer>
<!-- Remi's card: a small menu with the design system and, on desktop, the mobile layout (js/components/device-preview.js) -->
<div class="remi-wrap" style="position:relative">
<button type="button" @click.stop="menu = !menu" :aria-expanded="String(menu)" aria-haspopup="menu" aria-label="Remi Li, Pro plan. Open menu" class="glass" data-layer="remi card" :style="active === 'ds' ? 'box-shadow:0 0 0 2px #2F3D2E' : ''" style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;color:inherit;width:100%;box-sizing:border-box;border:0;font:inherit;text-align:left;cursor:pointer">
<img src="assets/remi.jpg" alt="" width="36" height="36" data-layer="remi photo" style="width:36px;height:36px;border-radius:50%;object-fit:cover;flex:none">
<span class="remi-text" style="display:flex;flex-direction:column;flex:1"><span style="font-size:13px;font-weight:600">Remi Li</span><span style="font-size:13px;color:#5E6B58">Pro plan</span></span>
</button>
<div v-if="menu" class="glass pop remi-menu" role="menu" data-layer="remi menu" @click.stop>
<a role="menuitem" href="0-design-system.html" :aria-current="active === 'ds' ? 'page' : null"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 256 256"><frost-icon :ic="$root.I.sparkle" tint="#F4B9CA" front="#2F3D2E" /></svg>Design system</a>
<button v-if="canMobile" role="menuitem" type="button" class="remi-mobile" @click="openMobile"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F3D2E" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>Mobile layout</button>
</div>
</div>
<device-preview></device-preview>
<span class="side-credit" data-layer="uare ai credit" style="display:flex;align-items:center;gap:8px;padding:0 10px;font-size:13px;color:#5E6B58">Powered by<svg data-layer="uare ai logo" role="img" aria-label="Uare.ai" width="84" height="18" viewBox="0 0 172 36"><g fill="#141414"><circle cx="18" cy="18" r="18" /><rect x="40" y="0" width="58" height="36" rx="18" /><circle cx="120" cy="18" r="18" /><rect x="142" y="0" width="30" height="36" rx="15" /></g><g fill="#FFFFFF" font-family="'Prata',Georgia,serif" text-anchor="middle"><text x="18" y="24.5" font-size="19" font-style="italic">u</text><text x="69" y="24" font-size="17">are</text><circle cx="120" cy="18" r="3.2" /><text x="157" y="24" font-size="17">ai</text></g></svg></span>
</div>
</aside>`,
};
