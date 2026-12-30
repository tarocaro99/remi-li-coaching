// cal #3 screen: state, data and handlers. The markup lives in ../../3-cal.html.
import { DCLogic, mount, ICONS } from '../app.js';

// Phones open on the day view; the brief or wrap-up sits under the grid, so tapping a session scrolls to it.
const PHONE = matchMedia('(max-width: 767px)');
const revealPanel = () => { if (PHONE.matches) setTimeout(() => document.querySelector('[data-layer="event side panel"]')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); };


// Year view. Sample history: Remi opened the practice in March 2024, so earlier years are empty.
// Sessions per day come from a fixed pattern (no randomness, so the numbers stay put between visits).
// Today is Thu Dec 17, 2026. Only Dec 7 to 23, 2026 has full detail; tapping a day there opens it.
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const OPEN = new Date(2024, 2, 4), TODAY = new Date(2026, 11, 17), LAST_BOOKED = new Date(2027, 2, 31);
const DETAIL = { '2026-12-7': [-1, 0], '2026-12-8': [-1, 1], '2026-12-9': [-1, 2], '2026-12-10': [-1, 3], '2026-12-11': [-1, 4],
  '2026-12-14': [0, 0], '2026-12-15': [0, 1], '2026-12-16': [0, 2], '2026-12-17': [0, 3], '2026-12-18': [0, 4],
  '2026-12-21': [1, 0], '2026-12-22': [1, 1], '2026-12-23': [1, 2] };
const EVENTS = { '2027-2-6': 'The Big Detour weekend', '2027-2-7': 'The Big Detour weekend', '2027-2-8': 'The Big Detour weekend',
  '2026-10-17': 'Cohort 3 picnic', '2026-6-13': 'Table for One supper club', '2025-9-20': 'Cohort 2 hike', '2025-4-12': 'Cohort 1 wrap party' };
const NAMED = { '2027-1-5': 'Shun restarts Outside Voice', '2026-12-21': 'Marisol’s intake, 9 AM' };
const SCALE = ['#F1F4EE', '#DCE8CF', '#BBD3A0', '#8FAE6B', '#4F6B35'];
const sessionsOn = (dt) => {
  const wd = dt.getDay(), m = dt.getMonth(), d = dt.getDate(), y = dt.getFullYear();
  if (dt < OPEN || wd === 0 || wd === 6) return 0;
  if ((m === 11 && d >= 24) || (m === 0 && d === 1)) return 0;
  if (dt > LAST_BOOKED) return 0;
  const h = (y * 372 + m * 31 + d * 7) % 11;
  if (dt > TODAY) return h % 4 === 0 ? 1 : 0;           // the future only holds what is already booked
  const ramp = y === 2024 ? 0.5 : y === 2025 ? 0.8 : 1;  // the practice grew year on year
  return Math.min(4, Math.round((h % 5) * ramp));
};
function yearVals(year, open, toast, real) {
  const key = (y, m, d) => y + '-' + (m + 1) + '-' + d;
  let total = 0, busiest = ['', 0], evs = 0;
  const months = MONTHS.map((name, m) => {
    const first = new Date(year, m, 1), len = new Date(year, m + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7; // weeks start on Monday
    let count = 0;
    const days = Array.from({ length: lead }, () => ({ n: '' }));
    for (let d = 1; d <= len; d++) {
      const dt = new Date(year, m, d), k = key(year, m, d), det = DETAIL[k], n = det ? Math.min(4, real(det[0], det[1])) : sessionsOn(dt), ev = EVENTS[k];
      const isToday = dt.getTime() === TODAY.getTime();
      count += n; if (ev) evs++;
      const label = dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
      const what = (ev ? ev + '. ' : '') + (NAMED[k] ? NAMED[k] + '. ' : '') + (n ? n + (n === 1 ? ' session' : ' sessions') : 'No sessions');
      days.push({ n: String(d), ev: !!ev, bg: SCALE[n], fg: n >= 3 ? '#FFFFFF' : '#2F3D2E',
        ring: isToday ? '0 0 0 2px #2F3D2E' : (det ? 'inset 0 0 0 1px rgba(47,61,46,.25)' : 'none'),
        aria: label + ', ' + what + (isToday ? ', today' : ''),
        pick: () => { if (det) open(det[0], det[1]); else toast(label + ': ' + what + (dt < TODAY && n ? '. Notes are in each client’s timeline' : '')); } });
    }
    total += count; if (count > busiest[1]) busiest = [name, count];
    return { name, count: count ? String(count) : '', days };
  });
  const yearsIn = year - 2024;
  return {
    months, scale: SCALE, wd: ['M','T','W','T','F','S','S'],
    note: year < 2024 ? 'Before the practice opened in March 2024.' : year > 2027 ? 'Nothing booked this far ahead yet.' : year === 2027 ? 'Only sessions already booked show up here.' : '',
    stats: total ? [
      { label: year > 2026 ? 'Booked so far' : 'Sessions', value: String(total) },
      { label: 'Busiest month', value: busiest[0] },
      { label: 'Group events', value: String(evs) },
      { label: 'Year in practice', value: yearsIn >= 0 ? String(yearsIn + 1) : '' }
    ].filter(k => k.value && k.value !== '0') : []
  };
}

class Screen extends DCLogic {
  constructor(p){ super(p); this.state = { sel:'tanvi', wk:0, view: PHONE.matches ? 'day' : 'week', yr:2026, dayI:3, saved:{ glennMon:true, elaine:true, bea:true }, notes:{}, energy:{}, size:{}, noSend:{}, chk:{}, aiOpen:false, aiPick:null, aiToast:null }; }
  renderVals() {
    const I = ICONS;
    // Hour rows stretch with the window: --hr is set in css/app.css.
    const ROSE = '#B23A62';
    const AV = { dana:'#F8E1E7', tanvi:'#E6F2EF', glenn:'#E1ECD3', elaine:'#F8E1E7', bea:'#E6EEF0', x1:'#EEF3FC', x2:'#E1ECD3', x3:'#E6F2EF' };
    const B = {
      tanvi: { client:'Tanvi Kulkarni', first:'Tanvi', ini:'TK', program:'Slow Burn Reset, session 3 of 4', where:'Studio', last:'Energy dipped after a long week of closes. We agreed to keep everything Micro and protect one evening for herself.', pct:50, goal:'Protect Thursday evenings', fu:'Send the sleep-log template before tonight.', fuWhen:'due tomorrow', over:false, energy:2, q:{ ...I.bowlSteam, tint:'#A9D8D0', pillar:'Selfish on Purpose', title:'Ten-minute tea, phone in another room', size:'Micro' } },
      glenn: { client:'Glenn Ostrowski', first:'Glenn', ini:'GO', program:'Plot Twist, session 8 of 12', where:'Video', last:'Felt flat after the promotion. Wants something with his hands that is not a screen.', pct:58, goal:'Join a pottery class', fu:'Share two pottery studios with drop-in nights.', fuWhen:'due Dec 19', over:false, energy:3, q:{ ...I.suitcaseRolling, tint:'#B9CCF2', pillar:'Say Yes Sideways', title:'Drop in on one wheel-throwing night', size:'Side' } },
      dana: { client:'Dana Pruitt', first:'Dana', ini:'DP', program:'After Bedtime, session 6 of 8', where:'Video, evening', last:'Wants a Sunday solo hike. Childcare is the blocker; ask about swapping with her partner.', pct:65, goal:'2 evenings off a week', fu:'Follow-up after Tuesday was due Dec 14. Nothing sent yet.', fuWhen:'3 days overdue', over:true, energy:2, q:{ ...I.sneakerMove, tint:'#BBD3A0', pillar:'Reclaim the Clock', title:'A 45-minute walk, partner on bedtime', size:'Micro' } },
      elaine: { client:'Elaine Dorsey', first:'Elaine', ini:'ED', program:'Late Bloomer, session 7 of 10', where:'Studio', last:'Flights to Lisbon are booked for Mar 3. She is nervous about the first night alone.', pct:60, goal:'Solo trip to Lisbon', fu:'Send the packing-light quest before Tuesday.', fuWhen:'due Dec 23', over:false, energy:4, q:{ ...I.suitcaseRolling, tint:'#B9CCF2', pillar:'Comfort Zone Reps', title:'Pack one carry-on, nothing extra', size:'Side' } },
      bea: { client:'Bea Halloran', first:'Bea', ini:'BH', program:'Table for One, session 4 of 4', where:'Café on 5th', last:'Ate alone at Uchiko, sat at the bar and loved it.', pct:75, goal:'Eat out alone twice', fu:'Pick a solo movie night before Monday.', fuWhen:'due Dec 22', over:false, energy:5, q:{ ...I.coffee, tint:'#F4B9CA', pillar:'Party of One', title:'A solo movie, aisle seat, no phone', size:'Micro' } },
      marisol: { client:'Marisol Ibarra', first:'Marisol', ini:'MI', program:'The Map Room, intake', where:'Studio', last:'No sessions yet. Her intake form says Sundays go to chores and she wants one day that feels like hers.', pct:0, goal:'Map her first 3 quests', fu:'Confirm intake details on Monday morning.', fuWhen:'due Dec 21', over:false, energy:3, q:{ ...I.mapTrifold, tint:'#A9D8D0', pillar:'Reclaim the Clock', title:'One free Sunday morning, no chores', size:'Micro' } },
      ben: { client:'Ben Lindqvist', first:'Ben', ini:'BL', program:'Slow Burn Reset, session 2 of 4', where:'Video', last:'Sleep audit. Screens until 1 AM most nights, working late to catch up.', pct:20, goal:'Asleep before midnight', fu:'Missed this check-in. Send a one-line nudge.', fuWhen:'7 days overdue', over:true, energy:1, q:{ ...I.moonStars, tint:'#B9CCF2', pillar:'Reclaim the Clock', title:'Phone charges in the kitchen tonight', size:'Micro' } }
    };
    const WRAP = {
      glenn: 'Mapped two weekend options for the pottery class. He is nervous about being the beginner; we practiced saying it out loud.',
      elaine: 'Walked through the first-night plan for Lisbon. She will pack a carry-on only and book one tour on day two.',
      dana: 'Reviewed her Sunday solo hike plan. Childcare is still the blocker; she will ask her partner to swap bedtimes on Friday.',
      bea: 'Debriefed the first solo dinner. She loved it. Picked a solo movie for next week and a seat near the aisle.'
    };
    const BR = { f1:['Tanvi Kulkarni','Dana Pruitt','Glenn Ostrowski'], f2:['Bea Halloran','Elaine Dorsey','Glenn Ostrowski'], f3:['Glenn Ostrowski','Marisol Ibarra','Elaine Dorsey'] };
    const BSUB = { 'Tanvi Kulkarni':'Energy 2 of 5, keep it Micro', 'Dana Pruitt':'Follow-up overdue, plan her wrap-up', 'Glenn Ostrowski':'Pottery studio shortlist', 'Bea Halloran':'Solo movie plan', 'Elaine Dorsey':'Lisbon first-night plan', 'Marisol Ibarra':'Intake Monday 9:00 AM' };
    const ONE = { ...I.chatCircleDots }, GRP = { ...I.usersThree }, FOC = { ...I.notebook };
    const E = [
      { id:'glennMon', d:0, s:10, e:11, kind:'one', who:'glenn', title:'Glenn Ostrowski', time:'10:00 to 11:00 AM', done:true, day:'Mon, Dec 14' },
      { id:'f1', d:0, s:13, e:15, kind:'focus', title:'Prep briefs', time:'1:00 to 3:00 PM', done:true, day:'Mon, Dec 14' },
      { id:'offduty', d:0, s:19.5, e:20.5, kind:'group', title:'After Bedtime circle', time:'7:30 to 8:30 PM', done:true, day:'Mon, Dec 14', about:'Monthly evening circle for parents reclaiming one hour a week. Each person shares a win and picks a Micro quest.', channel:'#after-bedtime', where:'Video', count:8, att:'88%', ppl:['DP','AK','TO','MR','LP','+3'] },
      { id:'elaine', d:1, s:11, e:12, kind:'one', who:'elaine', title:'Elaine Dorsey', time:'11:00 AM to 12:00 PM', done:true, day:'Tue, Dec 15' },
      { id:'danaTue', d:1, s:19.5, e:20.5, kind:'one', who:'dana', title:'Dana Pruitt', time:'7:30 to 8:30 PM', done:true, day:'Tue, Dec 15' },
      { id:'bea', d:2, s:12.5, e:13.5, kind:'one', who:'bea', title:'Bea Halloran', time:'12:30 to 1:30 PM', done:true, day:'Wed, Dec 16' },
      { id:'f2', d:2, s:15, e:16.5, kind:'focus', title:'Prep briefs', time:'3:00 to 4:30 PM', done:true, day:'Wed, Dec 16' },
      { id:'table', d:2, s:18, e:19, kind:'group', title:'Table for One meetup', time:'6:00 to 7:00 PM', done:true, day:'Wed, Dec 16', about:'A solo-dining meetup at a neighborhood café. Everyone arrives alone and leaves with one new table-for-one habit.', channel:'#table-for-one', where:'Café on 5th', count:6, att:'83%', ppl:['BH','SB','NK','OD','+2'] },
      { id:'tanvi', d:3, s:16.5, e:17.5, kind:'one', who:'tanvi', title:'Tanvi Kulkarni', time:'4:30 to 5:30 PM', day:'Thu, Dec 17', next:true },
      { id:'danaThu', d:3, s:19.5, e:20.5, kind:'one', who:'dana', title:'Dana Pruitt', time:'7:30 to 8:30 PM', day:'Thu, Dec 17' },
      { id:'glennFri', d:4, s:10, e:11, kind:'one', who:'glenn', title:'Glenn Ostrowski', time:'10:00 to 11:00 AM', day:'Fri, Dec 18' },
      { id:'f3', d:4, s:13, e:14, kind:'focus', title:'Prep briefs', time:'1:00 to 2:00 PM', day:'Fri, Dec 18' }
    ];
    const st = this.state;
    const WK = {
      '-1': { dn:[['Mon',7],['Tue',8],['Wed',9],['Thu',10],['Fri',11]], short:'Dec 7 to 11', long:'December 7 to 11', mon:'Dec ', ev:[
        { id:'p1', d:0, s:13, e:15, kind:'focus', title:'Prep briefs', time:'1:00 to 3:00 PM', done:true, day:'Mon, Dec 7', items:['Glenn Ostrowski','Elaine Dorsey','Bea Halloran'] },
        { id:'pGlenn', wrap:'Values exercise. Work used to be the fun part; now it is the only part. Listed three things he did with his hands before age 25.', d:0, s:10, e:11, kind:'one', who:'glenn', title:'Glenn Ostrowski', time:'10:00 to 11:00 AM', done:true, day:'Mon, Dec 7' },
        { id:'pElaine', wrap:'Picked Lisbon over Porto. Set a budget and a booking deadline of Dec 12. She booked on the 11th.', d:1, s:11, e:12, kind:'one', who:'elaine', title:'Elaine Dorsey', time:'11:00 AM to 12:00 PM', done:true, day:'Tue, Dec 8' },
        { id:'pDana', wrap:'Mapped the energy dips in her week. Tuesday and Thursday evenings are the only real openings.', d:1, s:19.5, e:20.5, kind:'one', who:'dana', title:'Dana Pruitt', time:'7:30 to 8:30 PM', done:true, day:'Tue, Dec 8' },
        { id:'pBea', wrap:'First solo coffee went fine but she left after ten minutes. Next try: bring a book and stay for one full cup.', d:2, s:12.5, e:13.5, kind:'one', who:'bea', title:'Bea Halloran', time:'12:30 to 1:30 PM', done:true, day:'Wed, Dec 9' },
        { id:'pTable', d:2, s:18, e:19, kind:'group', title:'Table for One meetup', time:'6:00 to 7:00 PM', done:true, day:'Wed, Dec 9', about:'A solo-dining meetup at a neighborhood café. Everyone arrives alone and leaves with one new table-for-one habit.', channel:'#table-for-one', where:'Café on 5th', count:5, att:'80%', ppl:['BH','SB','NK','+2'] },
        { id:'pTanvi', wrap:'Second session. Month-end close wiped out her week. Agreed on one protected Thursday evening as the only goal.', d:3, s:16.5, e:17.5, kind:'one', who:'tanvi', title:'Tanvi Kulkarni', time:'4:30 to 5:30 PM', done:true, day:'Thu, Dec 10' },
        { id:'pBen', wrap:'No-show. No message either. Energy at last check-in was 1 of 5, so keep the follow-up light.', d:3, s:18, e:18.5, kind:'one', who:'ben', title:'Ben Lindqvist', time:'6:00 to 6:30 PM', done:true, missed:true, day:'Thu, Dec 10' },
        { id:'pGlennF', wrap:'Time audit. Found four hours a week of late email that nobody asked for.', d:4, s:10, e:11, kind:'one', who:'glenn', title:'Glenn Ostrowski', time:'10:00 to 11:00 AM', done:true, day:'Fri, Dec 11' } ] },
      '0': { dn:[['Mon',14],['Tue',15],['Wed',16],['Thu',17],['Fri',18]], short:'Dec 14 to 18', long:'December 14 to 18', ev:E },
      '1': { dn:[['Mon',21],['Tue',22],['Wed',23],['Thu',24],['Fri',25]], short:'Dec 21 to 25', long:'December 21 to 25', ev:[
        { id:'nMarisol', d:0, s:9, e:10.5, kind:'one', who:'marisol', title:'Marisol Ibarra', time:'9:00 to 10:30 AM', day:'Mon, Dec 21' },
        { id:'n1', d:0, s:13, e:14, kind:'focus', title:'Prep briefs', time:'1:00 to 2:00 PM', day:'Mon, Dec 21', items:['Marisol Ibarra','Elaine Dorsey','Tanvi Kulkarni'] },
        { id:'nTable', d:0, s:18, e:19, kind:'group', title:'Table for One meetup', time:'6:00 to 7:00 PM', day:'Mon, Dec 21', about:'Bea’s last meetup of the program. She offered to host the next one.', channel:'#table-for-one', where:'Café on 5th', count:6, att:'Bea and 5 others are in', ppl:['BH','SB','NK','OD','+2'] },
        { id:'nElaine', d:1, s:11, e:12, kind:'one', who:'elaine', title:'Elaine Dorsey', time:'11:00 AM to 12:00 PM', day:'Tue, Dec 22' },
        { id:'nCircle', d:1, s:19.5, e:20.5, kind:'group', title:'After Bedtime circle', time:'7:30 to 8:30 PM', day:'Tue, Dec 22', about:'Holiday edition. Each person names one hour over the break that is only theirs.', channel:'#after-bedtime', where:'Video', count:7, att:'7 said they’re in', ppl:['DP','TR','FK','AK','+3'] },
        { id:'nGlenn', d:2, s:10, e:11, kind:'one', who:'glenn', title:'Glenn Ostrowski', time:'10:00 to 11:00 AM', day:'Wed, Dec 23' },
        { id:'nTanvi', d:2, s:16.5, e:17.5, kind:'one', who:'tanvi', title:'Tanvi Kulkarni', time:'4:30 to 5:30 PM', day:'Wed, Dec 23' },
        { id:'nOff1', d:3, s:8, e:21, kind:'off', title:'Christmas Eve, off', time:'All day', day:'Thu, Dec 24' },
        { id:'nOff2', d:4, s:8, e:21, kind:'off', title:'Christmas Day, off', time:'All day', day:'Fri, Dec 25' } ] }
    };
    const wk = String(st.wk), W = WK[wk], EV = W.ev;
    const saved = (e) => !!st.saved[e.id] || st.wk === -1;
    const pending = (e) => e.kind === 'one' && e.done && !saved(e) && st.wk === 0;
    const toastIt = (m) => this.toast(m);
    const chkOf = (e, i) => st.chk[e.id + i] != null ? st.chk[e.id + i] : !!e.done;
    const deco = (e) => {
      const sel = st.sel === e.id;
      const sty = e.kind === 'off' ? { bg:'repeating-linear-gradient(135deg,#F3F5F1 0 5px,#FFFFFF 5px 10px)', bd:'#E1E8DA', ic:FOC, tint:'#C9D3C0' } : e.kind === 'one' ? { bg:'#EEF4E6', bd:'#D2E3BD', ic:ONE, tint:'#BBD3A0' } : e.kind === 'group' ? { bg:'#E3F2EF', bd:'#A9D8D0', ic:GRP, tint:'#A9D8D0' } : { bg:'repeating-linear-gradient(135deg,#FDEFF3 0 5px,#FFFFFF 5px 10px)', bd:'#F3D3DD', ic:FOC, tint:'#F4B9CA' };
      return { ...e, ...sty, top:`calc(${e.s - 8} * var(--hr) + 1px)`, h:`calc(${e.e - e.s} * var(--hr) - 2px)`, op: e.done ? '.86' : '1', z: sel ? 5 : 2,
        ring: sel ? '0 0 0 2px #2F3D2E,0 8px 18px -8px rgba(47,61,46,.5)' : '0 1px 0 rgba(47,61,46,.04)',
        evening: e.s >= 18, due: pending(e), missed: !!e.missed, next: !!e.next, aria: e.title + ', ' + e.day + ', ' + e.time, layer: e.kind === 'focus' ? 'focus block' : e.kind === 'group' ? 'group event' : 'session event',
        delay: (e.d * 50) + 'ms', pick: () => { if (e.kind !== 'off') { this.setState({ sel: e.id }); revealPanel(); } } };
    };
    const isDay = st.view === 'day', isYear = st.view === 'year', isWeek = !isDay && !isYear;
    const allDays = W.dn.map(([name, num], i) => { const t = st.wk === 0 && i === 3; return { i, name, num: String(num), today: t, hbg: t ? '#E3F2EF' : 'transparent', c: t ? '#2F6F66' : '#5E6B58', bbg: t ? 'rgba(227,242,239,.38)' : 'transparent', evs: EV.filter(e => e.d === i).map(deco) }; });
    const days = isDay ? [allDays[st.dayI]] : allDays;
    const FULL = { Mon:'Monday', Tue:'Tuesday', Wed:'Wednesday', Thu:'Thursday', Fri:'Friday' };
    const dd = W.dn[st.dayI];
    const firstOf = (k) => { const l = WK[String(k)].ev; const o = l.find(e => e.next) || l.find(e => e.kind === 'one') || l[0]; return o.id; };
    const step = (dir) => {
      if (isYear) { this.setState({ yr: st.yr + dir }); return; }
      if (!isDay) { const k = Math.max(-1, Math.min(1, st.wk + dir)); if (k === st.wk) { toastIt(dir < 0 ? 'Older weeks live in each client’s timeline' : 'Nothing booked past Christmas yet'); return; } this.setState({ wk: k, sel: firstOf(k) }); return; }
      let k = st.wk, d = st.dayI + dir;
      if (d < 0) { if (k === -1) return; k -= 1; d = 4; } else if (d > 4) { if (k === 1) return; k += 1; d = 0; }
      const first = WK[String(k)].ev.find(e => e.d === d && e.kind !== 'off');
      this.setState({ wk: k, dayI: d, sel: first ? first.id : st.sel });
    };
    const hours = Array.from({ length: 13 }, (_, k) => { const h = 8 + k; return { label: (h > 12 ? h - 12 : h) + ' ' + (h >= 12 ? 'PM' : 'AM') }; });

    const cur = EV.find(e => e.id === st.sel && e.kind !== 'off') || EV.find(e => e.kind === 'one') || E[8];
    let sel = { isUp:false, isDone:false, isFocus:false, isGroup:false, dots:[], q:{ ...I.bowlSteam }, briefs:[], people:[] };
    let w = { energies:[], sizes:[] };
    if (cur.kind === 'one') {
      const b = B[cur.who];
      const base = { ...sel, ...cur, ...b, av: AV[cur.who], off: String(113 - 113 * b.pct / 100), pct: b.pct + '%', fuC: b.over ? ROSE : '#2F3D2E', fuBg: b.over ? '#FBECEF' : '#FAFBF8', energy: b.energy, dots: [1,2,3,4,5].map(n => ({ c: n <= b.energy ? '#8FAE6B' : '#E3EADC' })), where: b.where };
      if (cur.done) {
        const id = cur.id, en = st.energy[id] != null ? st.energy[id] : 3, sz = st.size[id] || 'Micro';
        const send = !st.noSend[id], sv = saved(cur);
        const covered = st.notes[id] != null ? st.notes[id] : (cur.wrap || WRAP[cur.who] || '');
        sel = { ...base, isDone:true };
        w = { saved: sv, pending: !sv, covered, onCovered: (e) => this.setState({ notes: { ...st.notes, [id]: e.target.value } }),
          energies: [1,2,3,4,5].map(n => ({ n: String(n), bg: n === en ? '#2F3D2E' : '#FFFFFF', fg: n === en ? '#FFFFFF' : '#2F3D2E', bd: n === en ? '#2F3D2E' : '#E1E8DA', pick: () => this.setState({ energy: { ...st.energy, [id]: n } }) })),
          sizes: ['Micro','Side','Epic'].map(s => ({ label: s, bg: s === sz ? '#E8F0DD' : '#FFFFFF', fg: s === sz ? '#3F5A2A' : '#2F3D2E', bd: s === sz ? '#8FAE6B' : '#E1E8DA', pick: () => this.setState({ size: { ...st.size, [id]: s } }) })),
          sendBg: send ? '#4F6B35' : '#FFFFFF', sendBd: send ? '#4F6B35' : '#C9D3C0', sendOp: send ? '1' : '0', toggleSend: () => this.setState({ noSend: { ...st.noSend, [id]: send } }),
          saveLabel: sv ? 'Saved to ' + b.first + '\u2019s record' : 'Save to ' + b.first + '\u2019s record',
          save: () => { this.setState({ saved: { ...st.saved, [id]: true } }); toastIt('Wrap-up saved to ' + b.first + '\u2019s CRM record' + ''); } };
      } else { sel = { ...base, isUp:true, upLabel: cur.next ? 'Up next' : cur.day }; }
    } else if (cur.kind === 'focus') {
      const names = cur.items || BR[cur.id];
      const items = names.map((n, i) => { const on = chkOf(cur, i); return { name: n, sub: BSUB[n], bg: on ? '#4F6B35' : '#FFFFFF', bd: on ? '#4F6B35' : '#C9D3C0', op: on ? '1' : '0', deco: on ? 'line-through' : 'none', toggle: () => this.setState({ chk: { ...st.chk, [cur.id + i]: !on } }) }; });
      const n = items.filter(x => x.op === '1').length;
      sel = { ...sel, ...cur, isFocus:true, briefs: items, prog: Math.round(n / 3 * 100) + '%', progText: n + ' of 3 reviewed' };
    } else {
      const cols = [AV.dana, AV.x1, AV.x2, AV.x3, AV.bea, AV.elaine];
      sel = { ...sel, ...cur, isGroup:true, count: String(cur.count), att: /^\d/.test(cur.att) ? cur.att + ' showed up' : cur.att, people: cur.ppl.map((ini, i) => ({ ini, av: i >= cur.ppl.length - 1 && ini.startsWith('+') ? '#EEF2EA' : cols[i % cols.length] })) };
    }

    const ai = [
      { label:'Reschedule Friday\u2019s Glenn session to 9 AM', kind:'Calendar change', draft:'Move Glenn Ostrowski from Fri Dec 18, 10:00 AM to 9:00 AM.\n\nYour 1:00 PM focus block stays put, and nothing else conflicts. I will update his invite and send a short note in your voice.', action:'Apply', done:'Moved Glenn to 9 AM Friday' },
      { label:'Draft Tanvi\u2019s brief', kind:'Brief', draft:'Tanvi, 4:30 PM today.\n\nEnergy was 2 of 5. Keep the ask Micro: ten minutes of tea, phone in another room. Open with how Thursday evenings felt this week, then hand her the sleep-log template.', action:'Save to brief', done:'Tanvi\u2019s brief updated for 4:30 PM' },
      { label:'Protect two focus blocks next week', kind:'Calendar change', draft:'Hold Tue Dec 22, 1:00 to 3:00 PM and Wed Dec 23, 1:00 to 2:30 PM for prep.\n\nBoth are free, and Thursday and Friday are already blocked off for the holiday.', action:'Hold blocks', done:'2 focus blocks held next week' },
      { label:'Write Dana\u2019s wrap-up from my notes', kind:'Wrap-up draft', draft:'Reviewed her Sunday solo hike plan. Childcare is still the blocker; she will ask her partner to swap bedtimes on Friday. Energy 2 of 5. Next quest: Micro, a 45-minute walk while her partner covers bedtime.', action:'Fill wrap-up', done:'Wrap-up filled in. Review it before saving' }
    ];
    return {
      I,
      ai: this.aiVals(ai, 'Message your assistant'),
      days, hours, nowTop: `calc(${14 + 40 / 60 - 8} * var(--hr))`, sel, w,
      prevWeek: () => step(-1), nextWeek: () => step(1),
      isYear, notYear: !isYear, yr: yearVals(st.yr, (wk, d) => this.setState({ view: PHONE.matches ? 'day' : 'week', wk, dayI: d, sel: firstOf(wk) }), toastIt,
        (wk, d) => WK[String(wk)].ev.filter(e => e.d === d && (e.kind === 'one' || e.kind === 'group')).length),
      viewYear: () => this.setState({ view: 'year' }),
      yearOn: String(isYear), yearBg: isYear ? '#2F3D2E' : 'transparent', yearFg: isYear ? '#FFFFFF' : '#5E6B58',
      goToday: () => this.setState({ wk: 0, dayI: 3, sel: 'tanvi', yr: 2026, view: isYear ? 'year' : st.view }),
      viewDay: () => this.setState({ view: 'day', dayI: cur.d != null ? cur.d : 3 }), viewWeek: () => this.setState({ view: 'week' }),
      dayOn: String(isDay), weekOn: String(isWeek), dayBg: isDay ? '#2F3D2E' : 'transparent', dayFg: isDay ? '#FFFFFF' : '#5E6B58', weekBg: isWeek ? '#2F3D2E' : 'transparent', weekFg: isWeek ? '#FFFFFF' : '#5E6B58',
      prevLabel: isYear ? 'Previous year' : isDay ? 'Previous day' : 'Previous week', nextLabel: isYear ? 'Next year' : isDay ? 'Next day' : 'Next week',
      rangeShort: isYear ? String(st.yr) : isDay ? dd[0] + ', Dec ' + dd[1] : W.short, rangeLong: isYear ? st.yr + ' at a glance' : isDay ? FULL[dd[0]] + ', December ' + dd[1] : W.long,
      startLabel: cur.next ? 'Start session' : 'Send reminder',
      startSession: () => toastIt(cur.next ? 'Opening the session room for ' + (cur.title || 'your client') : 'Reminder sent to ' + (cur.title || 'your client'))
    };
  }
}

mount(Screen);

// On short windows the hour grid scrolls: open it scrolled so the selected session is in view.
requestAnimationFrame(() => setTimeout(() => {
  const grid = document.querySelector('[data-layer="week grid"] .scroll');
  const pick = grid && [...grid.querySelectorAll('button')].find(b => b.style.zIndex === '5');
  if (!grid || !pick || grid.scrollHeight <= grid.clientHeight) return;
  const top = pick.getBoundingClientRect().top - grid.getBoundingClientRect().top + grid.scrollTop;
  if (top + pick.offsetHeight > grid.clientHeight) grid.scrollTop = top - grid.clientHeight / 3;
}, 60));
