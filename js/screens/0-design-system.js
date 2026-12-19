// Design system page: renders the live components next to their tokens.
// Everything shown here uses the same CSS classes and components as the six screens,
// so a change in css/app.css or js/components/ shows up here too.
import { createApp } from '../vendor/vue.esm-browser.prod.js';
import { ICONS } from '../app.js';
import { FrostIcon, iconDefs } from '../components/frost-icon.js';
import { AppSidebar } from '../components/sidebar.js';

const colors = [
  { group: 'Ink and text', items: [
    ['Ink', '#2F3D2E', 'Headings, body text, primary buttons, active tab'],
    ['Grey', '#5E6B58', 'Secondary text, labels, captions'],
    ['White', '#FFFFFF', 'Text on ink buttons, card rims'],
  ] },
  { group: 'Matcha (main accent)', items: [
    ['Matcha deep', '#4F6B35', 'Confirm buttons, links, small headings'],
    ['Matcha', '#8FAE6B', 'Progress bars, rings, done states'],
    ['Matcha tint', '#BBD3A0', 'Icon tint, chart bars'],
    ['Matcha wash', '#E8F0DD', 'Active status, selected rows'],
  ] },
  { group: 'Baby pink (warmth and attention)', items: [
    ['Rose', '#B23A62', 'Overdue, needs a nudge (text)'],
    ['Pink deep', '#E58BA6', 'Hearts, pink progress'],
    ['Baby pink', '#F4B9CA', 'Icon tint, community tab'],
    ['Blush', '#FBECEF', 'Nudge status, warnings (fill)'],
  ] },
  { group: 'Supporting tints', items: [
    ['Sky blue', '#B9CCF2', 'Icon tint, new clients'],
    ['Sky wash', '#EEF3FC', 'New status, info chips'],
    ['Pond', '#A9D8D0', 'Icon tint, calendar tab, groups'],
    ['Pond wash', '#E6F2EF', 'Group sessions, avatars'],
  ] },
  { group: 'Surfaces', items: [
    ['Paper', '#FBFCFA', 'App background under the marble texture'],
    ['Well', '#F2F5EE', 'Chips, quiet fills inside cards'],
    ['Line', '#E1E8DA', 'Borders and dividers'],
  ] },
];

const type = [
  { name: 'Page title', spec: 'Averia Serif Libre 400, 34px', cls: 'h', tag: 'h1', text: 'Clients' },
  { name: 'Header subtext', spec: 'Hanken Grotesk 500, 15px, grey', cls: 'sub', tag: 'span', text: 'Thursday, December 17', style: 'font-size:15px;color:#5E6B58' },
  { name: 'Card title', spec: 'Hanken Grotesk 700, 17px', cls: 'h', tag: 'span', text: 'Needs you today', style: 'font-size:17px' },
  { name: 'Big number', spec: 'Hanken Grotesk 700, 30px, tabular', cls: 'h num', tag: 'span', text: '$6,840', style: 'font-size:30px' },
  { name: 'Quest and goal', spec: 'Shantell Sans 600, 16 to 20px', cls: 'hand', tag: 'span', text: 'Take the long way home', style: 'font-size:20px' },
  { name: 'Body', spec: 'Hanken Grotesk 400, 14px', cls: '', tag: 'span', text: 'Mapped a Sunday solo hike; childcare is the blocker.', style: 'font-size:14px' },
  { name: 'Small', spec: 'Hanken Grotesk 400 to 600, 13px (smallest size)', cls: '', tag: 'span', text: 'Follow-up 3 days overdue', style: 'font-size:13px;color:#5E6B58' },
  { name: 'Logo', spec: 'Shantell Sans 700, 23px (logo only)', cls: '', tag: 'span', text: 'remi li', style: "font-family:'Shantell Sans';font-weight:700;font-size:23px" },
];

const statuses = [
  ['Needs a nudge', '#FBECEF', '#B23A62'], ['Gone quiet', '#FBECEF', '#B23A62'], ['Active', '#E8F0DD', '#3F5A2A'],
  ['New', '#EEF3FC', '#3F5A9A'], ['Paused', '#EDF0F1', '#4A5A60'], ['Past client', '#EEF1EA', '#4F5B4A'],
];

const tints = [['Matcha', '#BBD3A0'], ['Baby pink', '#F4B9CA'], ['Pond', '#A9D8D0'], ['Sky blue', '#B9CCF2']];
const iconNames = ['usersThree', 'chatCircleDots', 'calendarHeart', 'bell', 'magnifyingGlass', 'heart', 'handsClapping',
  'lockSimple', 'maskHappy', 'videoCamera', 'mapPin', 'notePencil', 'checkCircle', 'paperPlaneTilt', 'babyCarriage', 'bowlSteam'];

const people = [
  { name: 'Dana Pruitt', photo: 'dana' }, { name: 'Ben Lindqvist', photo: 'ben' }, { name: 'Tanvi Kulkarni', photo: 'tanvi' },
  { name: 'Anonymous', ini: '', bg: '#E6EEF0' }, { name: 'New client', ini: 'RA', bg: '#E1ECD3' },
];

document.body.insertAdjacentHTML('afterbegin', iconDefs(Object.keys(ICONS).map(n => [n, ICONS[n].m])));

createApp({
  template: '#screen',
  data: () => ({ I: ICONS, colors, type, statuses, tints, iconNames, people, replay: 0 }),
})
  .component('frost-icon', FrostIcon)
  .component('app-sidebar', AppSidebar)
  .mount('#ds');
