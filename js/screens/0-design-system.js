// design system #0 screen: the palette and fonts used across the app. The markup lives in ../../0-design-system.html.
// Opened from Remi's card at the bottom of the sidebar.
import { DCLogic, mount, ICONS } from '../app.js';

const COLORS = [
  { group: 'Ink', note: 'Text and primary actions', items: [
    ['Ink', '#2F3D2E', 'Headings, body text, primary buttons, active tab'],
    ['Grey', '#5E6B58', 'Secondary text, labels, captions'],
  ] },
  { group: 'Matcha', note: 'Main accent: progress and done', items: [
    ['Matcha deep', '#4F6B35', 'Links, confirm buttons, completed steps'],
    ['Matcha', '#8FAE6B', 'Progress bars and rings'],
    ['Matcha tint', '#BBD3A0', 'Icon tint, chart bars'],
    ['Matcha wash', '#E8F0DD', 'Active status, selected rows'],
  ] },
  { group: 'Baby pink', note: 'Warmth and things that need Remi', items: [
    ['Rose', '#B23A62', 'Overdue and nudge text'],
    ['Pink deep', '#E58BA6', 'Hearts, current step'],
    ['Baby pink', '#F4B9CA', 'Icon tint, community tab'],
    ['Blush', '#FBECEF', 'Nudge and overdue fills'],
  ] },
  { group: 'Pond and sky', note: 'Supporting tints, used sparingly', items: [
    ['Pond', '#A9D8D0', 'Icon tint, calendar tab'],
    ['Pond wash', '#E6F2EF', 'Group sessions'],
    ['Sky', '#B9CCF2', 'Icon tint'],
    ['Sky wash', '#EEF3FC', 'New client status'],
  ] },
  { group: 'Surfaces', note: 'Background, fills and lines', items: [
    ['Paper', '#FBFCFA', 'App background, under the marble texture'],
    ['Well', '#F2F5EE', 'Quiet fills inside cards'],
    ['Line', '#E1E8DA', 'Borders'],
    ['Divider', '#EEF2EA', 'Rows and section rules'],
  ] },
];

const FONTS = [
  { family: 'Hanken Grotesk', weights: '400, 500, 600, 700', stack: "'Hanken Grotesk',sans-serif", w: 700, size: '30px', ls: '-.015em',
    sample: 'Needs you today, $6,840', use: 'Everything in the interface: card titles, body, labels, numbers' },
  { family: 'Averia Serif Libre', weights: '400', stack: "'Averia Serif Libre',Georgia,serif", w: 400, size: '34px', ls: '-.005em',
    sample: 'Clients', use: 'Page titles only' },
  { family: 'Shantell Sans', weights: '600, 700', stack: "'Shantell Sans',sans-serif", w: 600, size: '24px', ls: '-.01em',
    sample: 'Take the long way home', use: 'Remi’s logo, quest names and client goals, the handwritten parts' },
  { family: 'Prata', weights: '400', stack: "'Prata',Georgia,serif", w: 400, size: '24px', ls: '0',
    sample: 'u are ai', use: 'The Uare.ai mark in the sidebar' },
];

// A swatch this light needs a rim to read against the white card.
const light = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8 & 255) * 587) + ((n & 255) * 114)) / 1000 > 225; };

class Screen extends DCLogic {
  constructor(p){ super(p); this.state = { aiToast: null }; }
  renderVals() {
    const st = this.state;
    const copy = hex => () => {
      if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
      this.toast(`Copied ${hex}`);
    };
    return {
      I: ICONS,
      colors: COLORS.map(g => ({ ...g, items: g.items.map(([name, hex, use]) => ({ name, hex, use, edge: light(hex) ? '#E1E8DA' : 'transparent', copy: copy(hex) })) })),
      fonts: FONTS,
      toast: !!st.aiToast,
      toastText: st.aiToast || '',
    };
  }
}

mount(Screen);
