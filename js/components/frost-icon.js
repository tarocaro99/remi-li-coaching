// Frosted-glass icon: a dark gradient part behind a pale frosted shape with a white rim.
// Use inside an <svg viewBox="0 0 256 256">: <frost-icon :ic="I.bell" tint="#F4B9CA" front="#2F3D2E"/>
// tint picks the gradient family, front is the ink colour (white = icon on a dark button).

const FAMILY = {
  '#F4B9CA': ['gP', '#F2C0D2'], // baby pink
  '#B9CCF2': ['gG', '#C6D4F2'], // sky blue
  '#A9D8D0': ['gA', '#B9E1D9'], // pond
  '#BBD3A0': ['gM', '#C9DDB3'], // matcha
};

export const FrostIcon = {
  props: { ic: Object, tint: { type: String, default: '#BBD3A0' }, front: { type: String, default: '#2F3D2E' } },
  computed: {
    onDark() { return this.front.toUpperCase() === '#FFFFFF' || this.tint.includes('rgba(255,255,255'); },
    family() { return FAMILY[this.tint.toUpperCase()] || FAMILY['#BBD3A0']; },
    back() { return this.onDark ? 'url(#gW)' : `url(#${this.family[0]})`; },
    face() { return this.onDark ? '#FFFFFF' : this.family[1]; },
    faceOpacity() { return this.onDark ? '.55' : '.86'; },
  },
  template: `
    <g>
      <path :d="ic.a" :fill="back" :transform="ic.at"/>
      <path :d="ic.m" :fill="face" :fill-opacity="faceOpacity"/>
      <g :clip-path="ic.cid"><path :d="ic.a" :fill="back" :transform="ic.at" filter="url(#fzb)" opacity=".28"/></g>
      <path :d="ic.m" fill="url(#fW)" opacity=".35"/>
      <path :d="ic.m" fill="none" stroke="#FFFFFF" stroke-opacity=".9" stroke-width="5"/>
    </g>`,
};

// Shared gradients, blur filter and one clip path per icon (the see-through blur stays inside the shape).
export function iconDefs(icons) {
  const grad = (id, a, b, vertical) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    ${grad('gM', '#7FA85A', '#2C5634')}${grad('gP', '#E9799E', '#9C2A55')}${grad('gA', '#5DBFAE', '#1C6157')}
    ${grad('gG', '#8EA9EA', '#3A56A3')}${grad('gW', '#F9D3DF', '#E58BA6')}
    <linearGradient id="fW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".55"/></linearGradient>
    <filter id="fzb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    ${icons.map(([n, m]) => `<clipPath id="fc-${n}"><path d="${m}"/></clipPath>`).join('')}
  </defs></svg>`;
}
