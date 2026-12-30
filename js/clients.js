// Clients Remi adds herself, from the CRM or in the middle of a booking.
// Kept in localStorage so they survive a refresh and show up on every screen,
// including the mobile layout, which runs the same site in a frame.
import { reactive } from './vendor/vue.esm-browser.prod.js';

const KEY = 'remi-new-clients';

function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) return v; } catch (e) { /* storage off */ }
  return [];
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store.list)); } catch (e) { /* storage off */ }
}

export const store = reactive({ list: load() });

// another window of the site (the phone frame, another tab) changed the list
window.addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) store.list = load(); });

const initials = (name) => {
  const p = name.trim().split(/\s+/);
  return ((p[0] || '')[0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
};

export const newClients = {
  all: () => store.list,
  // { name, email, phone, program, src } -> saved record with a stable id
  add(c) {
    const rec = { id: 'n' + Date.now().toString(36), ini: initials(c.name), name: c.name.trim(), first: c.name.trim().split(/\s+/)[0],
      email: c.email || '', phone: c.phone || '', program: c.program, src: c.src || '', next: null, nextSub: null };
    store.list = [...store.list, rec];
    save();
    return rec;
  },
  // a session got booked for one of them
  book(id, next, nextSub) {
    store.list = store.list.map(r => r.id === id ? { ...r, next, nextSub } : r);
    save();
  }
};
