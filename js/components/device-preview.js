// Mobile layout: opened from the menu on Remi's card (desktop only). Shows the current screen
// inside one phone on a black background, so the mobile design can be shown from the desktop during a demo.
// The frame loads the real page in an iframe at device size, so every tap works there too.
//   <device-preview></device-preview> the overlay with the phone
import { reactive } from '../vendor/vue.esm-browser.prod.js';

const DEVICES = {
  phone: { label: 'Phone', w: 390, h: 844, bezel: 12, radius: 54, name: 'device-ios' },
};

const framed = window.top !== window.self;
export const device = reactive({ open: false, kind: 'phone', vw: innerWidth, vh: innerHeight });
addEventListener('resize', () => { device.vw = innerWidth; device.vh = innerHeight; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && device.open) device.open = false; });
if (framed) document.documentElement.classList.add('in-device');

export const DevicePreview = {
  data: () => ({ device, devices: DEVICES }),
  computed: {
    d() { return DEVICES[device.kind]; },
    src() { return location.pathname.split('/').pop() + location.search; },
    // Scale the frame down to fit the window, leaving room for the controls above it.
    scale() {
      const d = this.d, fw = d.w + d.bezel * 2, fh = d.h + d.bezel * 2;
      return Math.min(1, (device.vh - 96) / fh, (device.vw - 48) / fw);
    },
    frameStyle() {
      const d = this.d, fw = d.w + d.bezel * 2, fh = d.h + d.bezel * 2;
      return `width:${fw}px;height:${fh}px;padding:${d.bezel}px;border-radius:${d.radius + d.bezel}px;transform:scale(${this.scale});transform-origin:top center;margin-bottom:${-(fh * (1 - this.scale))}px`;
    },
  },
  methods: {
    pick(k) { device.kind = k; },
    close() { device.open = false; },
  },
  template: `
<div v-if="device.open" class="device-scrim" data-layer="device preview" role="dialog" aria-modal="true" aria-label="Mobile layout" @click.self="close">
<div class="device-bar">
<button class="btn device-back" @click="close"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>Back to desktop</button>
</div>
<div class="device-frame" :class="'is-' + device.kind" :style="frameStyle">
<iframe :key="device.kind" :src="src" :name="d.name" :title="d.label + ' view'" :style="'width:' + d.w + 'px;height:' + d.h + 'px;border-radius:' + d.radius + 'px'"></iframe>
<template v-if="device.kind === 'phone'"><span class="device-status" aria-hidden="true"><span>10:05</span><span class="device-status-ic"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2.5" y="2.5" width="15" height="7" rx="2"/><rect x="24" y="4" width="1.6" height="4" rx=".8" opacity=".4"/></svg></span></span><span class="device-island" aria-hidden="true"></span><span class="device-home" aria-hidden="true"></span></template>
</div>
</div>`,
};
