// crm #1 screen: state, data and handlers. The markup lives in ../../1-crm.html.
import { DCLogic, mount, ICONS } from '../app.js';
import { newClients } from '../clients.js';

class Screen extends DCLogic {
  get overlayKeys() { return ['aiOpen', 'sel', 'add', 'bell']; }
  constructor(p){ super(p); this.state = { filter:'all', q:'', sel:null, bell:false, read:false, add:false, nf:{ name:'', email:'', phone:'', prog:'map', src:'' }, msgFor:null, aiOpen:false, aiPick:null, aiToast:null }; }
  renderVals() {
    const I = ICONS;
    const ROSE = '#B23A62';
    const C = [
      { id:'dana', booked:'1', ini:'DP', name:'Dana Pruitt', email:'dana.pruitt@gmail.com', phone:'(512) 555-0142', program:'After Bedtime', price:'8 weeks, $420', status:'Needs a nudge', kind:'nudge', done:5, total:8, next:'Today, 7:30 PM', nextSub:'Video call', rev:'$420', goal:'2 evenings off a week', pct:65, note:'wants a solo hike on sunday, childcare is the blocker. ask about swapping w/ Sam', fu:'Dec 14', fuSub:'3 days overdue', over:true, tags:['parent','time-poor'], hours:'26 h', av:'#F8E1E7' },
      { id:'ben', booked:'0', ini:'BL', name:'Ben Lindqvist', email:'ben.lindqvist@outlook.com', phone:'(737) 555-0188', program:'Slow Burn Reset', price:'4 weeks, $380', status:'Gone quiet', kind:'nudge', done:1, total:4, next:'Not booked', nextSub:'Last seen Dec 3', rev:'$380', goal:'Asleep before midnight', pct:20, note:'missed check-in. energy 1/5, keep asks tiny', fu:'Dec 10', fuSub:'7 days overdue', over:true, tags:['low energy'], hours:'4 h', av:'#EDF1F7' },
      { id:'tanvi', booked:'1', ini:'TK', name:'Tanvi Kulkarni', email:'tanvi.kulkarni@hey.com', phone:'(512) 555-0117', program:'Slow Burn Reset', price:'4 weeks, $380', status:'Active', kind:'active', done:2, total:4, next:'Today, 4:30 PM', nextSub:'Studio', rev:'$380', goal:'Protect Thursday evenings', pct:50, note:'energy 2/5. micro quests only until sleep improves', fu:'Dec 18', fuSub:'Tomorrow', over:false, tags:['low energy','time-poor'], hours:'9 h', av:'#E6F2EF' },
      { id:'glenn', booked:'1', ini:'GO', name:'Glenn Ostrowski', email:'glenn.ostrowski@fastmail.com', phone:'(512) 555-0163', program:'Plot Twist', price:'12 weeks, $1,800', status:'Active', kind:'active', done:7, total:12, next:'Fri, 10:00 AM', nextSub:'Video call', rev:'$1,200', goal:'Join a pottery class', pct:58, note:'flat since the promotion. try Say Yes Sideways', fu:'Dec 19', fuSub:'In 2 days', over:false, tags:['mid-career'], hours:'31 h', av:'#E1ECD3' },
      { id:'marisol', booked:'1', ini:'MI', name:'Marisol Ibarra', email:'marisol.ibarra@gmail.com', phone:'(512) 555-0109', program:'The Map Room', price:'Intake, $150', status:'New', kind:'new', done:0, total:1, next:'Mon, 9:00 AM', nextSub:'Intake, 90 min', rev:'$150', goal:'Map her first 3 quests', pct:0, note:'referred by Bea. wants her weekends back', fu:'Dec 21', fuSub:'Intake day', over:false, tags:['budget'], hours:'0 h', av:'#EEF3FC' },
      { id:'bea', booked:'1', ini:'BH', name:'Bea Halloran', email:'bea.halloran@proton.me', phone:'(512) 555-0154', program:'Table for One', price:'4 weeks, $240', status:'Active', kind:'active', done:3, total:4, next:'Mon, 6:00 PM', nextSub:'Group, café', rev:'$240', goal:'Eat out alone twice', pct:75, note:'did the solo dinner!! next up: movie alone', fu:'Dec 22', fuSub:'Next week', over:false, tags:['solo','new in town'], hours:'12 h', av:'#E6EEF0' },
      { id:'elaine', booked:'1', ini:'ED', name:'Elaine Dorsey', email:'elaine.dorsey@icloud.com', phone:'(512) 555-0131', program:'Late Bloomer', price:'10 weeks, $1,200', status:'Active', kind:'active', done:6, total:10, next:'Tue, 11:00 AM', nextSub:'Studio', rev:'$1,200', goal:'Solo trip to Lisbon', pct:60, note:'flights booked (Mar 3). needs a first-night plan', fu:'Dec 23', fuSub:'Next week', over:false, tags:['empty nester'], hours:'22 h', av:'#F8E1E7' },
      { id:'shun', booked:'0', ini:'SM', name:'Shun Matsuda', email:'shun.matsuda@gmail.com', phone:'(512) 555-0176', program:'Outside Voice', price:'4 weeks, $260', status:'Paused', kind:'paused', done:2, total:4, next:'Resumes Jan 5', nextSub:'Paused 3 weeks', rev:'$260', goal:'One new place a week', pct:40, note:'moving apts, paused till Jan. soft check-in 1/4', fu:'Jan 4', fuSub:'Soft check-in', over:false, tags:['homebody'], hours:'7 h', av:'#E1ECD3' },
      { id:'tasha', booked:'0', ini:'TR', name:'Tasha Reid', email:'tasha.reid@gmail.com', phone:'(512) 555-0125', program:'After Bedtime', price:'8 weeks, $420', status:'Past client', kind:'past', done:8, total:8, next:'Not booked', nextSub:'Finished Oct 30', rev:'$420', goal:'One night out a month', pct:100, note:'finished in oct, still posts in #after-bedtime. maybe a spring refresher', fu:'Jan 15', fuSub:'3-month check-in', over:false, tags:['parent'], hours:'24 h', av:'#F8E1E7' },
      { id:'faisal', booked:'0', ini:'FK', name:'Faisal Karimi', email:'faisal.karimi@fastmail.com', phone:'(512) 555-0193', program:'After Bedtime', price:'8 weeks, $420', status:'Past client', kind:'past', done:8, total:8, next:'Not booked', nextSub:'Finished Nov 20', rev:'$420', goal:'Phone-free evening walks', pct:100, note:'walks the dog after bedtime now. asked about Plot Twist for next year', fu:'Jan 8', fuSub:'Send Plot Twist info', over:false, tags:['parent'], hours:'19 h', av:'#EEF3FC' }
    ];
    const st = this.state;
    const PR = { map:['The Map Room','Intake, $150',1,'$150'], bedtime:['After Bedtime','8 weeks, $420',8,'$420'], slow:['Slow Burn Reset','4 weeks, $380',4,'$380'], table:['Table for One','4 weeks, $240',4,'$240'], twist:['Plot Twist','12 weeks, $1,800',12,'$0'], bloomer:['Late Bloomer','10 weeks, $1,200',10,'$0'] };
    // clients added on any screen (saved in the browser, so they stay after a refresh)
    const byName = Object.fromEntries(Object.values(PR).map(p => [p[0], p]));
    C.unshift(...newClients.all().slice().reverse().map(r => { const pr = byName[r.program] || PR.map; return { own: true, id: r.id, booked: r.next ? '1' : '0', ini: r.ini, name: r.name, email: r.email || 'No email yet', phone: r.phone || 'No phone yet', program: pr[0], price: pr[1], status:'New', kind:'new', done:0, total: pr[2], next: r.next || 'Not booked', nextSub: r.nextSub || 'Book an intake', rev: r.next ? pr[3] : '$0', goal:'Set at intake', pct:0, note: r.src ? r.src.toLowerCase() : 'added today', fu:'Dec 18', fuSub:'Send welcome', over:false, tags:['new'], hours:'0 h', av:'#E8F0DD' }; }));
    const S = { nudge:['#FBECEF',ROSE], active:['#E8F0DD','#3F5A2A'], new:['#EEF3FC','#3F5A9A'], paused:['#EDF0F1','#4A5A60'], past:['#EEF1EA','#4F5B4A'] };
    const F = [ ['all','All',null], ['nudge','Needs a nudge','nudge'], ['active','Active','active'], ['new','New','new'], ['paused','Paused','paused'], ['past','Past','past'] ];
    const q = (this.state.q || '').toLowerCase();
    const list = C.filter(c => (this.state.filter === 'all' || c.kind === this.state.filter) && (!q || (c.name + c.program + c.note + c.goal).toLowerCase().includes(q)));
    const deco = (c, i) => ({ ...c, pct: c.pct + '%', off: String(113 - 113 * c.pct / 100), sBg: S[c.kind][0], sFg: S[c.kind][1], fuC: c.over ? ROSE : '#2F3D2E',
      dots: Array.from({ length: c.total }, (_, k) => ({ c: k < c.done ? '#8FAE6B' : '#E3EADC' })),
      tags: c.tags.map(t => ({ label: t })), delay: (i * 40) + 'ms', bg: this.state.sel === c.id ? '#F1F6EA' : 'transparent',
      open: () => this.setState({ sel: c.id }) });
    const sel = C.find(c => c.id === this.state.sel);
    const ai = [
      { label:'Draft a nudge for Dana', kind:'Text to Dana', draft:'Hey Dana! No pressure, just checking in after Tuesday. Did the Sunday solo hike happen?\n\nIf childcare got in the way, want me to move tonight’s session to 8 PM so you can trade mornings with Sam?\n\nRemi', action:'Send text', done:'Sent to Dana' },
      { label:'Check in on Ben, gently', kind:'Email to Ben', draft:'Hi Ben, it’s been a couple of weeks, and that’s okay. Slow Burn is about small steps.\n\nWant a 15-minute Micro quest instead of a full session this week? Reply “yes” and I’ll pick one for you.\n\nRemi', action:'Send email', done:'Sent to Ben. Follow-up moved to Dec 22' },
      { label:'Build today’s follow-up list', kind:'Task list', draft:'1. Nudge Dana (3 days overdue)\n2. Send Glenn his brief before 10 AM tomorrow\n3. Check in with Ben (quiet 14 days)\n4. Confirm Marisol’s intake for Monday', action:'Add to tasks', done:'4 tasks added to today' },
      { label:'Pull Gmail and texts into client timelines', kind:'Connect inbox', draft:'Connect Gmail and Messages so every client email and text lands in their timeline here. Nothing goes out without your review.', action:'Connect', done:'Gmail connected, 12 threads matched' }
    ];
    const MSG = {
      tanvi:['Text to Tanvi','Hi Tanvi! Quick one before 4:30: I’m sending a sleep-log template you can fill in from bed. Two lines a night, that’s it.\n\nRemi'],
      glenn:['Email to Glenn','Hi Glenn, here are three pottery studios with drop-in wheel nights near you. Pick the one that feels least intimidating and we’ll talk it through Friday.\n\nRemi'],
      marisol:['Email to Marisol','Hi Marisol, so glad Bea sent you my way. See you Monday at 9 at the studio. Bring one Sunday you’d love to have back and we’ll start there.\n\nRemi'],
      bea:['Text to Bea','Bea!! The Uchiko dinner made my week. Movie night next? Pick one showing before Monday and grab the aisle seat.\n\nRemi'],
      elaine:['Email to Elaine','Hi Elaine, here’s your packing-light quest: one carry-on, three outfits, one thing that is just for fun. Send me a photo of the bag before Tuesday.\n\nRemi'],
      shun:['Text to Shun','Hi Shun, no need to reply. Hope the move is going okay. I’m holding Jan 5 for us whenever you’re ready.\n\nRemi'],
      tasha:['Email to Tasha','Hi Tasha, it’s been a couple of months since we wrapped. How are the nights out holding up? I have two spots on The Big Detour in February if you want a weekend.\n\nRemi'],
      faisal:['Email to Faisal','Hi Faisal, yes, January works for Plot Twist. It’s 12 weeks, $1,800, and I can start you the week of Jan 11. Want me to hold an intake slot?\n\nRemi']
    };
    const mc = st.msgFor && MSG[st.msgFor] ? C.find(c => c.id === st.msgFor) : null;
    const aiList = mc ? [{ label:'Message ' + mc.name.split(' ')[0], kind: MSG[mc.id][0], draft: MSG[mc.id][1], action:'Send', done:'Sent to ' + mc.name.split(' ')[0] }, ...ai] : ai;
    return {
      I,
      ai: this.aiVals(aiList, 'Message your assistant'),
      onQ: (e) => this.setState({ q: e.target.value }),
      filters: F.map(([k, label, kind]) => ({ label, n: String(kind ? C.filter(c => c.kind === kind).length : C.length), bg: this.state.filter === k ? '#2F3D2E' : '#FFFFFF', fg: this.state.filter === k ? '#FFFFFF' : '#2F3D2E', bd: this.state.filter === k ? '#2F3D2E' : '#E1E8DA', pick: () => this.setState({ filter: k }) })),
      rows: list.map(deco),
      empty: list.length === 0,
      weeks: [22,30,26,34,38,31,40,46].map((h, i) => ({ h: h + 'px', c: i === 7 ? '#8FAE6B' : '#DCE7CF', d: (i * 60) + 'ms' })),
      hasSel: !!sel,
      sel: sel ? deco(sel, 0) : { tags: [] },
      closeSel: () => this.setState({ sel: null }),
      nudgeDana: () => this.setState({ msgFor: null, aiOpen: true, aiPick: 0 }),
      checkBen: () => this.setState({ msgFor: null, aiOpen: true, aiPick: 1 }),
      nudgeSel: () => { const id = this.state.sel; if (id === 'dana' || id === 'ben') this.setState({ sel: null, msgFor: null, aiOpen: true, aiPick: id === 'ben' ? 1 : 0 }); else this.setState({ sel: null, msgFor: id, aiOpen: true, aiPick: 0 }); },
      bellOn: st.bell, bellOpen: String(st.bell), dotD: st.read ? 'none' : 'block', toggleBell: () => this.setState({ bell: !st.bell }),
      markRead: () => this.setState({ read: true }), markLabel: st.read ? 'All caught up' : 'Mark all read',
      notes: [
        { ini:'FK', av:'#EEF3FC', who:'Faisal Karimi', what:'replied: “Is Plot Twist something I could start in January?”', when:'Email, 9:12 AM', href:'1.1-crm-profile.html?id=faisal' },
        { ini:'MI', av:'#EEF3FC', who:'Marisol Ibarra', what:'filled in her intake form for Monday', when:'Form, 8:40 AM', href:'1.1-crm-profile.html?id=marisol' },
        { ini:'TR', av:'#F8E1E7', who:'Tasha Reid', what:'posted in #after-bedtime', when:'Community, 10:15 AM', href:'2.1-comm-channel.html' }
      ].map(n => ({ ...n, bg: st.read ? 'transparent' : '#F7FBF2' })),
      addOn: st.add, openAdd: () => this.setState({ add: true, bell: false }), closeAdd: () => this.setState({ add: false }),
      nf: st.nf,
      onName: (e) => this.setState({ nf: { ...st.nf, name: e.target.value } }), onEmail: (e) => this.setState({ nf: { ...st.nf, email: e.target.value } }),
      onPhone: (e) => this.setState({ nf: { ...st.nf, phone: e.target.value } }), onSrc: (e) => this.setState({ nf: { ...st.nf, src: e.target.value } }),
      progs: Object.keys(PR).map(k => { const on = st.nf.prog === k; return { label: PR[k][0], on: String(on), bg: on ? '#2F3D2E' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2F3D2E', bd: on ? '#2F3D2E' : '#DCE4D3', pick: () => this.setState({ nf: { ...st.nf, prog: k } }) }; }),
      addHint: st.nf.name.trim() ? 'A welcome email is drafted for you to review' : 'Add a name to continue',
      saveOp: st.nf.name.trim() ? '1' : '.45', saveDis: String(!st.nf.name.trim()),
      saveAdd: () => {
        const nm = st.nf.name.trim(); if (!nm) return;
        const pr = PR[st.nf.prog], parts = nm.split(/\s+/), ini = ((parts[0] || '')[0] + ((parts[1] || '')[0] || '')).toUpperCase();
        newClients.add({ name: nm, email: st.nf.email, phone: st.nf.phone, program: pr[0], src: st.nf.src });
        this.setState({ add: false, filter: 'all', nf: { name:'', email:'', phone:'', prog:'map', src:'' } });
        this.toast(parts[0] + ' added. Welcome email drafted for your review');
      }
    };
  }
}

mount(Screen);
