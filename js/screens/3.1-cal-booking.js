// cal booking #3.1 screen: state, data and handlers. The markup lives in ../../3.1-cal-booking.html.
import { DCLogic, mount, ICONS } from '../app.js';
import { newClients } from '../clients.js';

class Screen extends DCLogic {
  constructor(p){ super(p); this.state = { step:1, client:'dana', type:null, mode:'video', brief:true, slot:null, daytime:false, invite:true, prep:true, booked:false, q:'', c0:'dana', ncOpen:false, ncName:'', ncEmail:'', ncProg:'map', aiOpen:false, aiPick:null, aiToast:null }; }
  renderVals() {
    const I = ICONS;
    const ROSE = '#B23A62';
    const st = this.state;
    const C = [
      { id:'dana', pr:'her', ini:'DP', name:'Dana Pruitt', first:'Dana', email:'dana.pruitt@gmail.com', program:'After Bedtime', tags:['parent','evenings only'], total:8, done:5, evening:true, goal:'2 evenings off a week', pct:65, note:'Wants a Sunday solo hike. Childcare is the blocker; ask about swapping with her partner.', fu:'Follow-up after Tuesday’s session', fuSub:'3 days overdue', over:true, av:'#F8E1E7' },
      { id:'tanvi', pr:'her', ini:'TK', name:'Tanvi Kulkarni', first:'Tanvi', email:'tanvi.kulkarni@hey.com', program:'Slow Burn Reset', tags:['low energy','short sessions'], total:4, done:2, evening:false, goal:'Protect Thursday evenings', pct:50, note:'Energy 2 of 5 last week. Keep quests Micro until she sleeps better.', fu:'Send sleep log prompt', fuSub:'Due tomorrow', over:false, av:'#E6F2EF' },
      { id:'glenn', pr:'his', ini:'GO', name:'Glenn Ostrowski', first:'Glenn', email:'glenn.ostrowski@fastmail.com', program:'Plot Twist', tags:['mid-career','mornings'], total:12, done:7, evening:false, goal:'Join a pottery class', pct:58, note:'Felt flat after the promotion. Try a Say Yes Sideways quest this week.', fu:'Share pottery class options', fuSub:'Due in 2 days', over:false, av:'#E1ECD3' },
      { id:'bea', pr:'her', ini:'BH', name:'Bea Halloran', first:'Bea', email:'bea.halloran@proton.me', program:'Table for One', tags:['solo','new in town'], total:4, done:3, evening:false, goal:'Eat out alone twice', pct:75, note:'First solo dinner done and loved it. Next: a solo movie.', fu:'Pick a solo movie night', fuSub:'Due next week', over:false, av:'#E6EEF0' },
      { id:'elaine', pr:'her', ini:'ED', name:'Elaine Dorsey', first:'Elaine', email:'elaine.dorsey@icloud.com', program:'Late Bloomer', tags:['empty nester','mornings'], total:10, done:6, evening:false, goal:'Solo trip to Lisbon', pct:60, note:'Booked her flights. Needs a packing-light quest and a first-night plan.', fu:'Packing-light quest', fuSub:'Due next week', over:false, av:'#F8E1E7' },
      { id:'marisol', pr:'her', ini:'MI', name:'Marisol Ibarra', first:'Marisol', email:'marisol.ibarra@gmail.com', program:'The Map Room', tags:['budget','weekends'], total:4, done:3, evening:false, goal:'Map her first 3 quests', pct:0, note:'Referred by Bea. Wants more weekends that feel like hers.', fu:'Confirm intake details', fuSub:'Due Monday', over:false, av:'#EEF3FC' },
      { id:'ben', pr:'his', ini:'BL', name:'Ben Lindqvist', first:'Ben', email:'ben.lindqvist@outlook.com', program:'Slow Burn Reset', tags:['gone quiet','alternate weeks'], total:4, done:1, evening:false, goal:'Asleep before midnight', pct:20, note:'Missed the Dec 10 check-in. Energy 1 of 5. Keep the ask tiny and offer 20 minutes.', fu:'Check in after the missed session', fuSub:'7 days overdue', over:true, av:'#EDF1F7' },
      { id:'shun', pr:'his', ini:'SM', name:'Shun Matsuda', first:'Shun', email:'shun.matsuda@gmail.com', program:'Outside Voice', tags:['paused','moving'], total:4, done:2, evening:false, goal:'One new place a week', pct:40, note:'Paused for the move until Jan 5. Tried a new café two blocks from home and liked it.', fu:'Soft check-in', fuSub:'Jan 4', over:false, av:'#E1ECD3' },
      { id:'tasha', pr:'her', ini:'TR', name:'Tasha Reid', first:'Tasha', email:'tasha.reid@gmail.com', program:'After Bedtime alum', tags:['past client','after 8 PM'], total:8, done:8, evening:true, goal:'One night out a month', pct:100, note:'Finished Oct 30 with three months of nights out. Still active in #after-bedtime.', fu:'3-month check-in', fuSub:'Jan 15', over:false, av:'#F8E1E7' },
      { id:'faisal', pr:'his', ini:'FK', name:'Faisal Karimi', first:'Faisal', email:'faisal.karimi@fastmail.com', program:'After Bedtime alum', tags:['past client','after 8:30 PM'], total:8, done:8, evening:true, goal:'Phone-free evening walks', pct:100, note:'Asked about starting Plot Twist in January. Walks are still 4 nights a week.', fu:'Send Plot Twist info', fuSub:'Jan 8', over:false, av:'#EEF3FC' }
    ];
    // clients Remi adds here, mid-booking, join the list (and get a first session as intake)
    const PROGS = { map:['The Map Room', 4], bed:['After Bedtime', 8], slow:['Slow Burn Reset', 4], table:['Table for One', 4], plot:['Plot Twist', 12] };
    const progTotal = Object.fromEntries(Object.values(PROGS));
    C.unshift(...newClients.all().slice().reverse().map(r => ({ own: true, id: r.id, pr:'their', ini: r.ini, name: r.name, first: r.first, email: r.email || 'No email yet', program: r.program, tags:['new client', r.next ? 'intake booked' : 'first session'], total: progTotal[r.program] || 4, done:0, evening:false, goal:'Set at the first session', pct:0, note:'New client. The first session is intake: goals, an energy map and a first Micro quest.', fu:'Welcome email', fuSub:'Goes out with the invite', over:false, av:'#E8F0DD' })));
    const T = [
      { id:'coach', title:'1:1 coaching', min:60, desc:'Deep work on your goal, with a fresh quest at the end', ...I.usersThree, tint:'#BBD3A0', tile:'#F1F6EA', where:null },
      { id:'quick', title:'Quick check-in', min:20, desc:'A short video catch-up to keep momentum between sessions', ...I.lightning, tint:'#B9CCF2', tile:'#EEF3FC', where:'Video call' },
      { id:'quest', title:'Quest planning', min:90, desc:'Map and size your next Side or Epic quest, in person', ...I.mapTrifold, tint:'#A9D8D0', tile:'#EAF5F2', where:'Studio' }
    ];
    const fmt = (h) => { const m = Math.round(h * 60); let hh = Math.floor(m / 60), mm = m % 60; const ap = hh >= 12 ? 'PM' : 'AM'; hh = hh % 12 || 12; return hh + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap; };
    const pos = (h) => (((h - 8) / 13) * 100).toFixed(2) + '%';
    const bars = (arr) => arr.map(([a, b], i) => ({ l: pos(a), w: (((b - a) / 13) * 100).toFixed(2) + '%', dl: (i * 90 + 80) + 'ms' }));
    const cl = C.find(c => c.id === st.client);
    const ty = T.find(t => t.id === st.type);
    const dur = ty ? ty.min : 60;
    const showDay = st.daytime || !cl.evening;
    const D = [
      { id:'mon', day:'Mon', n:21, name:'Mon Dec 21', long:'Monday', remi:[[9,12],[13,17],[19,21]], dana:[[12.5,13.5],[19,21]], bands:[[19,21]], slots:[19.5] },
      { id:'tue', day:'Tue', n:22, name:'Tue Dec 22', long:'Tuesday', remi:[[9,14],[18.5,21]], dana:[[12,13.5],[19.5,21]], bands:[[12,13.5],[19.5,21]], slots:[12.5,20] },
      { id:'wed', day:'Wed', n:23, name:'Wed Dec 23', long:'Wednesday', remi:[[10,15],[19,21]], dana:[[18.5,21]], bands:[[19,21]], slots:[19.5] },
      { id:'thu', day:'Thu', n:24, off:true }, { id:'fri', day:'Fri', n:25, off:true }
    ];
    const pickSlot = (id) => () => this.setState({ slot: id });
    const slotMap = {};
    D.forEach(d => (d.slots || []).forEach(s => { slotMap[d.id + '-' + s] = { d, s }; }));
    const curSlot = st.slot && slotMap[st.slot] ? slotMap[st.slot] : null;
    const days = D.map(d => {
      if (d.off) return { day:d.day, n:d.n, shade:'0%', first:cl.first, off:true, on:false, remi:[], dana:[], bands:[], slots:[] };
      const vis = (s) => s >= 19 || showDay;
      return { day:d.day, n:d.n, off:false, on:true, remi:bars(d.remi), dana:bars(d.dana), shade: showDay ? '0%' : pos(19), first: cl.first,
        bands: bars(d.bands).filter((b, i) => vis(d.bands[i][0])),
        slots: d.slots.filter(vis).map(s => { const id = d.id + '-' + s; const on = st.slot === id; return { time:fmt(s), left:'min(' + pos(s) + ', calc(100% - 82px))', pressed:String(on), aria:'Pick ' + d.name + ' at ' + fmt(s), pop:on ? 'pop' : '', bg:on ? '#4F6B35' : '#D2E3BD', fg:on ? '#FFFFFF' : '#2F3D2E', bd:on ? '#4F6B35' : '#8FAE6B', sh:on ? '0 8px 14px -8px rgba(79,107,53,.8)' : 'none', pick:pickSlot(id) }; }) };
    });
    const axis = [8,10,12,14,16,18,20,21].map(h => ({ l: pos(h), t: fmt(h).replace(':00 ', ' ') }));
    const slotDate = curSlot ? curSlot.d.name : null;
    const slotTime = curSlot ? fmt(curSlot.s) : null;
    const slotEnd = curSlot ? fmt(curSlot.s + dur / 60) : null;
    const mode = st.mode;
    const where = ty ? (ty.id === 'coach' ? (mode === 'video' ? 'Video call' : 'Studio') : ty.where) : null;
    const left = cl.total - cl.done;
    const price = left > 0 ? ['Covered by package', (left - 1) + ' left after this one'] : ['$95, single session', 'Invoice goes out with the invite'];
    const q = (st.q || '').toLowerCase();
    const list = C.filter(c => !q || (c.name + c.program + c.tags.join(' ')).toLowerCase().includes(q));
    const clients = list.map(c => {
      const on = st.client === c.id; const l = c.total - c.done;
      return { ...c, pick: () => this.setState({ client: c.id, slot: null }), pressed: String(on), pop: on ? 'pop' : '', bg: on ? '#F7FBF2' : '#FFFFFF', bd: on ? '#4F6B35' : '#E7ECE2', ring: on ? '0 0 0 2px #4F6B35' : 'none', badge: on ? 'flex' : 'none',
        tags: c.tags.map((t, i) => ({ label: t, bg: (c.evening && i === 1) ? '#EAF5F2' : '#F2F5EE' })),
        leftLabel: l === 0 ? 'Package finished' : l + (l === 1 ? ' session left' : ' sessions left'), tagLine: c.tags.join(', '),
        dots: Array.from({ length: c.total }, (_, k) => ({ c: k < c.done ? '#8FAE6B' : '#E3EADC' })) };
    });
    const types = T.map(t => {
      const on = st.type === t.id; const hasModes = t.id === 'coach';
      return { ...t, hasModes, pick: () => this.setState({ type: t.id, slot: null }), pressed: String(on), pop: on ? 'pop' : '', bg: on ? '#F7FBF2' : '#FFFFFF', bd: on ? '#4F6B35' : '#E7ECE2', ring: on ? '0 0 0 2px #4F6B35' : 'none',
        modes: [ { k:'video', label:'Video', ...I.videoCamera }, { k:'studio', label:'Studio', ...I.mapPin } ].map(m => { const mo = mode === m.k; return { ...m, tint: mo ? '#BBD3A0' : '#A9D8D0', pressed: String(mo), bg: mo ? '#2F3D2E' : 'transparent', fg: mo ? '#FFFFFF' : '#2F3D2E', sh: mo ? '0 4px 10px -6px rgba(47,61,46,.6)' : 'none', pick: () => this.setState({ mode: m.k, type: 'coach' }) }; }) };
    });
    // steps
    const step = st.step, booked = st.booked;
    const okFor = [null, !!cl, !!ty, !!curSlot, true];
    const canGo = okFor[step];
    const labels = ['Client', 'Session', 'Time', 'Confirm'];
    const trail = labels.map((label, i) => {
      const n = i + 1; const dn = booked || n < step; const cur = !booked && n === step;
      return { n: String(n), label, done: dn, notDone: !dn, cls: dn ? 'stamp' : '', go: () => { if (!booked && n < step) this.setState({ step: n }); },
        cur: (!booked && n < step) ? 'pointer' : 'default', aria: dn ? 'Step ' + n + ', ' + label + ', done' : 'Step ' + n + ', ' + label,
        bg: dn ? '#8FAE6B' : '#FFFFFF', bd: cur ? '2px solid #2F3D2E' : (dn ? '2px solid #8FAE6B' : '1px solid #D3DCC8'), fg: cur ? '#2F3D2E' : '#5E6B58', sh: 'none',
        fw: cur ? '700' : '500', lc: (cur || dn) ? '#2F3D2E' : '#5E6B58' };
    });
    const TITLES = [null, ['Who is this session for?', ''], ['What kind of session?', ''], ['Pick a time', 'Green slots are when you’re both free.'], ['Review and confirm', '']];
    const HINTS = [null, cl.name + ' selected', ty ? ty.title + ', ' + dur + ' min' : 'Choose a session type', curSlot ? slotDate + ', ' + slotTime : 'Pick a slot', 'Nothing sends until you confirm'];
    // summary
    const empty = { bg:'#FBFCFA', bs:'dashed', bd:'#DCE4D3', fg:'#5E6B58', ic:'#5E6B58' };
    const full = { bg:'#FFFFFF', bs:'solid', bd:'#E7ECE2', fg:'#2F3D2E', ic:'#2F3D2E' };
    const sumRows = [
      { ...(ty ? full : empty), label:'Session', value: ty ? ty.title : 'Not chosen yet', sub: ty ? dur + ' min' : '', ...I.videoCamera, tint:'#B9CCF2' },
      { ...(curSlot ? full : empty), label:'Date and time', value: curSlot ? slotDate : 'Not chosen yet', sub: curSlot ? slotTime + ' to ' + slotEnd : '', ...I.calendarCheck, tint:'#BBD3A0' },
      { ...(ty ? full : empty), label:'Location', value: where || 'Not chosen yet', sub: ty ? (where === 'Studio' ? 'Remi’s studio' : 'Link added to the invite') : '', ...I.mapPin, tint:'#A9D8D0' },
      { ...full, label:'Price', value: price[0], sub: price[1], ...I.coins, tint:'#F4B9CA' }
    ];
    const firstOpen = cl.done;
    const pkgDots = Array.from({ length: cl.total }, (_, k) => ({ c: k < cl.done ? '#8FAE6B' : (k === firstOpen ? (curSlot ? '#2F3D2E' : '#BBD3A0') : '#E3EADC') }));
    // review
    const review = [
      { label:'Client', value: cl.name, ...I.user, tint:'#BBD3A0' },
      { label:'Session', value: ty ? ty.title + ', ' + dur + ' min' : '', ...I.videoCamera, tint:'#B9CCF2' },
      { label:'When', value: curSlot ? slotDate + ', ' + slotTime : '', ...I.calendarCheck, tint:'#BBD3A0' },
      { label:'Where', value: where || '', ...I.mapPin, tint:'#A9D8D0' },
      { label:'Price', value: price[0], ...I.coins, tint:'#F4B9CA' },
      { label:'Ends', value: slotEnd || '', ...I.clock, tint:'#A9D8D0' }
    ];
    const prepTime = curSlot ? fmt(curSlot.s - 10 / 60) : '';
    const doneLines = [
      { text: st.invite ? 'Invite sent to ' + cl.email : 'Invite skipped, you can send it later', d:'.25s' },
      { text: st.prep ? 'Prep block added ' + prepTime : 'No prep block added', d:'.35s' },
      { text: st.brief ? 'Brief will be ready ' + (curSlot ? curSlot.d.long : '') + ' morning' : 'No brief for this session', d:'.45s' }
    ];
    const sDay = curSlot ? curSlot.d.day : '';
    const nextSteps = [
      { when:'Now', title: st.invite ? 'Invite sent' : 'Invite on hold', text: st.invite ? 'To ' + cl.email + ', with the video link' : 'Send it from her profile when you’re ready', dot:'#4F6B35', d:'.2s' },
      { when: sDay + ', 9:00 AM', title: st.brief ? 'Brief ready' : 'No brief', text: st.brief ? 'Her last notes, goal and open follow-ups in one card' : 'You turned the brief off for this one', dot: st.brief ? '#8FAE6B' : '#DCE4D3', d:'.3s' },
      { when: sDay + ', ' + (st.prep ? prepTime : slotTime), title: st.prep ? 'Prep block' : 'Session starts', text: st.prep ? '10 quiet minutes to read the brief' : cl.first + ' joins at ' + slotTime, dot:'#8FAE6B', d:'.4s' },
      { when: sDay + ', ' + (slotEnd || ''), title:'Wrap-up', text:'A short form for notes, energy and the next quest, then the follow-up goes to ' + cl.first, dot:'#E58BA6', d:'.5s' }
    ];
    const ai = [
      { label:'Find the next ' + (cl.evening ? 'evening' : 'slot') + ' that works for ' + cl.first, kind: cl.first + '’s free time', draft: cl.evening ? cl.first + ' is free after 7 PM on Mon, Tue and Wed, and you are too.\nBest match: Mon Dec 21 at 7:30 PM, after the kids’ bedtime routine.' : cl.first + ' is free Tuesday over lunch and most weekday mornings.\nBest match: Tue Dec 22 at 12:30 PM, an easy hour before the holiday.', action:'Apply', done: cl.evening ? 'Picked Mon Dec 21, 7:30 PM' : 'Picked Tue Dec 22, 12:30 PM' },
      { label:'Draft the invite note in Remi’s voice', kind:'Invite note', draft: left === 0 ? 'Hi ' + cl.first + ', it’s been a minute! I’d love to hear how things have held up since we wrapped. One session, no homework, just a catch-up and maybe a new quest.\n\nRemi' : 'Hi ' + cl.first + ', I’m holding a spot for us. Come with one thing you want back this week and we’ll plan around it.\n\nRemi', action:'Use note', done:'Invite note saved for ' + cl.first },
      left > 1 ? { label:'Book ' + cl.first + '’s remaining ' + left + ' sessions weekly', kind:'Recurring booking', draft:'One session a week at the same time, starting with the slot you pick.\n\nAll ' + left + ' are covered by ' + cl.pr + ' package.', action:'Book ' + left + ' sessions', done: left + ' weekly sessions held for ' + cl.first } : { label: left === 1 ? 'Plan ' + cl.first + '’s wrap-up session' : 'Suggest a next program for ' + cl.first, kind: left === 1 ? 'Wrap-up plan' : 'Next program', draft: left === 1 ? 'Last session of ' + cl.program + '. Look back at the trail, pick one habit to keep, and offer the membership at $35/mo.' : (cl.id === 'faisal' ? 'Plot Twist, 12 weeks, $1,800. He asked about January, so offer an intake the week of Jan 11.' : 'The Big Detour, Feb 6 to 8. A weekend away fits ' + cl.pr + ' goal, and alumni get first pick of spots.'), action:'Add to notes', done:'Saved to ' + cl.first + '’s notes' },
      { label:'Hold a Big Detour slot in February', kind:'Calendar hold', draft:'Sat Feb 13 to Sun Feb 14, 9:00 AM to 4:00 PM. Held as a soft block until you confirm clients.', action:'Hold weekend', done:'Held Feb 13 to 14' }
    ];
    const flag = cl.evening;
    return {
      I,
      ai: this.aiVals(ai, 'Message your assistant'),
      step: String(step), isBooked: booked, notBooked: !booked,
      s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4,
      stepTitle: TITLES[step][0], stepSub: TITLES[step][1],
      trail, trailW: (booked ? 75 : (step - 1) / 3 * 75) + '%',
      cl, goalOff: (113.1 - 113.1 * cl.pct / 100).toFixed(1), firstName: cl.first, openProfile: 'Open ' + cl.first + '’s profile', email: cl.email,
      onQ: (e) => this.setState({ q: e.target.value }), clients, noClients: list.length === 0, query: st.q || '',
      ncOpen: st.ncOpen, ncClosed: !st.ncOpen, ncName: st.ncName, ncEmail: st.ncEmail,
      openNew: () => this.setState({ ncOpen: true, ncName: st.ncName || (list.length === 0 ? (st.q || '').trim() : '') }),
      closeNew: () => this.setState({ ncOpen: false }),
      onNcName: (e) => this.setState({ ncName: e.target.value }), onNcEmail: (e) => this.setState({ ncEmail: e.target.value }),
      ncProgs: Object.keys(PROGS).map(k => { const on = st.ncProg === k; return { label: PROGS[k][0], pressed: String(on), bg: on ? '#2F3D2E' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2F3D2E', bd: on ? '#2F3D2E' : '#E1E8DA', pick: () => this.setState({ ncProg: k }) }; }),
      ncReady: !!st.ncName.trim() && /.+@.+\..+/.test(st.ncEmail.trim()),
      ncHint: !st.ncName.trim() ? 'Add a name to continue' : (/.+@.+\..+/.test(st.ncEmail.trim()) ? 'The invite goes to this email' : 'Add an email for the invite'),
      saveNew: () => {
        const name = st.ncName.trim(), email = st.ncEmail.trim();
        if (!name || !/.+@.+\..+/.test(email)) return;
        const parts = name.split(/\s+/), [prog] = PROGS[st.ncProg];
        const rec = newClients.add({ name, email, program: prog });
        this.setState({ client: rec.id, slot: null, ncOpen: false, ncName: '', ncEmail: '', q: '' });
        this.toast(parts[0] + ' added to your clients');
      },
      types, briefOn: st.brief, briefBg: st.brief ? '#4F6B35' : '#D3DCC8', briefLeft: st.brief ? '23px' : '3px', toggleBrief: () => this.setState({ brief: !st.brief }),
      eveningFlag: flag, noEvening: !flag, dayLabel: st.daytime ? 'Back to evenings only' : 'Show daytime too', toggleDay: () => this.setState({ daytime: !st.daytime }),
      dayShade: showDay ? '0%' : pos(19), days, axis,
      review, inviteOn: st.invite, prepOn: st.prep,
      inviteBg: st.invite ? '#4F6B35' : '#FFFFFF', inviteBd: st.invite ? '#4F6B35' : '#C5D0BA', inviteOp: st.invite ? '1' : '0',
      prepBg: st.prep ? '#4F6B35' : '#FFFFFF', prepBd: st.prep ? '#4F6B35' : '#C5D0BA', prepOp: st.prep ? '1' : '0',
      toggleInvite: () => this.setState({ invite: !st.invite }), togglePrep: () => this.setState({ prep: !st.prep }),
      cNote: cl.note, cGoal: cl.goal, cPct: cl.pct + '%', cOff: String(113 - 113 * cl.pct / 100), cFu: cl.fu, cFuSub: cl.fuSub, fuC: cl.over ? ROSE : '#2F3D2E', fuBg: cl.over ? '#FDF5F8' : '#FFFFFF', fuBd: cl.over ? '#F3D3DD' : '#E7ECE2',
      hint: HINTS[step], notLast: step < 4, isLast: step === 4,
      backOp: step === 1 ? '.4' : '1', contOp: canGo ? '1' : '.4', contDisabled: String(!canGo),
      back: () => { if (step > 1) this.setState({ step: step - 1 }); },
      cont: () => { if (canGo && step < 4) this.setState({ step: step + 1 }); },
      confirm: () => { if (curSlot && newClients.all().some(r => r.id === cl.id)) newClients.book(cl.id, curSlot.d.day + ', ' + slotTime, ty ? ty.title : 'Intake'); this.setState({ booked: true }); this.toast('Booked ' + cl.first); },
      sumRows, pkgDots, pkgLabel: left === 0 ? 'Finished, ' + cl.total + ' of ' + cl.total : left + ' of ' + cl.total + ' left', pkgPct: Math.round(100 * (cl.total - left) / cl.total) + '%',
      bookedLine: cl.name + ', ' + slotDate + ' at ' + slotTime,
      doneLines, nextSteps,
      again: () => this.setState({ step: 1, client: st.c0, type: null, mode: 'video', brief: true, slot: null, daytime: false, invite: true, prep: true, booked: false, q: '' })
    };
  }
}

mount(Screen);
