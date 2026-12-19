// comm #2 screen: state, data and handlers. The markup lives in ../../2-comm.html.
import { DCLogic, mount, ICONS } from '../app.js';

class Screen extends DCLogic {
  constructor(p){ super(p); this.state = { q:'', ch:null, composeOpen:false, draftText:'', anns:[], joined:false, react:{}, aiOpen:false, aiPick:null, aiToast:null }; }
  renderVals() {
    const I = ICONS;
    const st = this.state;
    const AV = {
      JL:'#E6EEF0', DW:'#F8E1E7', MB:'#E1ECD3',
      EM:'#F8E1E7', PS:'#E6F2EF', KN:'#E1ECD3',
      BC:'#EDF1F7', SR:'#EEF3FC'
    };
    const chans = [
      { name:'#announcements', ic:I.megaphone, tint:'#F4B9CA', n:0 },
      { name:'#wins', ic:I.medal, tint:'#B9CCF2', n:3 },
      { name:'#quest-board', ic:I.flagPennant, tint:'#A9D8D0', n:0 },
      { name:'#after-bedtime', ic:I.babyCarriage, tint:'#F4B9CA', n:5 },
      { name:'#table-for-one', ic:I.coffee, tint:'#BBD3A0', n:0 },
      { name:'#slow-burn', ic:I.leaf, tint:'#BBD3A0', n:0 }
    ].map(c => { const on = st.ch === c.name, pg = c.name === '#after-bedtime'; return { name:c.name, b:c.ic.b, f:c.ic.f, a:c.ic.a, at:c.ic.at, m:c.ic.m, cid:c.ic.cid, tint:c.tint, n:String(c.n), chipD:c.n ? 'inline-flex' : 'none', fw:(c.n || on) ? 600 : 500, isPage:pg, isFilter:!pg, on:String(on), bg:on ? '#EDF2E2' : 'transparent', pick: () => this.setState({ ch: on ? null : c.name }) }; });
    const onl = ['BH','DP','GO','ED','TK','SM'];
    const NM = { JL:'Bea Halloran', DW:'Dana Pruitt', MB:'Glenn Ostrowski', EM:'Elaine Dorsey', PS:'Tanvi Kulkarni', KN:'Shun Matsuda' };
    const online = onl.map(i => ({ ini:i, name:NM[i], av:AV[i] }));
    const seen = ['BH','DP','GO','ED','TK'].map(i => ({ ini:i, av:AV[i] }));

    const base = [
      { id:'bea', ini:'BH', name:'Bea Halloran', anon:false, time:'12:40 PM', channel:'#wins', text:'ate alone at Uchiko last night and honestly?? loved it. sat at the bar, ordered what I actually wanted, didn’t touch my phone. might make this a monthly thing', hearts:14, claps:9, replies:6 },
      { id:'anon', ini:'', name:'Anonymous', anon:true, time:'9:15 AM', channel:'#quest-board', text:'said no to a weekend shift for the first time in 2 years. hands were shaking when I hit send lol. going to the lake instead', hearts:21, claps:17, replies:11 },
      { id:'dana', ini:'DP', name:'Dana Pruitt', anon:false, time:'Yesterday', channel:'#after-bedtime', text:'Check-in: only one evening off this week, not two. But the kids were down by 8 and I read a whole chapter in the bath, so I’m counting it', hearts:8, claps:5, replies:4 },
      { id:'tanvi', ini:'TK', name:'Tanvi Kulkarni', anon:false, time:'Yesterday', channel:'#slow-burn', text:'made the tea. phone in the other room. ten whole minutes and nobody needed a reconciliation from me', hearts:12, claps:6, replies:3 },
      { id:'shun', ini:'SM', name:'Shun Matsuda', anon:false, time:'Tue', channel:'#table-for-one', text:'mid-move, but I tried the café two blocks from the new place. sat by the window for an hour. fine, actually good', hearts:9, claps:4, replies:2 }
    ];
    const q = (st.q || '').toLowerCase();
    const posts = base.filter(p => (!st.ch || p.channel === st.ch) && (!q || (p.name + p.text + p.channel).toLowerCase().includes(q))).map((p, i) => {
      const mk = (k, ic, tint, label, n0) => {
        const on = !!st.react[p.id + k];
        return { b:ic.b, f:ic.f, a:ic.a, at:ic.at, m:ic.m, cid:ic.cid, tint:tint, label:label, n:String(n0 + (on ? 1 : 0)), aria:on ? 'true' : 'false', cls:on ? 'pop' : '',
          bg:on ? '#FBECEF' : '#FFFFFF', bd:on ? '#F3D3DD' : '#E1E8DA',
          toggle: () => this.setState({ react: { ...this.state.react, [p.id + k]: !this.state.react[p.id + k] } }) };
      };
      return { name:p.name, ini:p.ini, time:p.time, channel:p.channel, text:p.text, replies:String(p.replies),
        av:AV[p.ini] || '#F2F5EE', linkD:p.anon ? 'none' : 'flex', anonD:p.anon ? 'flex' : 'none',
        chipBg:p.channel === '#wins' ? '#EEF3FC' : '#F2F5EE', delay:(120 + i * 70) + 'ms',
        reacts:[ mk('h', I.heart, '#F4B9CA', 'Heart', p.hearts), mk('c', I.handsClapping, '#B9CCF2', 'Applaud', p.claps) ] };
    });

    const joined = st.joined;
    const count = joined ? 12 : 11;
    const ai = [
      { label:'Draft this week’s announcement in Remi’s voice', kind:'Announcement', draft:'Halfway through cohort 4 and we’re at 18 of 30 quests!\n\nThis week’s drop is a quick one: take the long way home. Ten minutes, phone in your bag, then tell us one thing you noticed.\n\nRemi', action:'Post announcement', done:'Posted to 18 members' },
      { label:'Recap this week’s wins', kind:'Recap for #wins', draft:'9 wins this week\n\nBea ate alone at Uchiko and loved it\nSomeone said no to a weekend shift\nDana read a whole chapter in the bath\n\n13 of 18 checked in.', action:'Post recap', done:'Recap posted to #wins' },
      { label:'Suggest the next Quest Drop (Micro)', kind:'Next quest drop', draft:'Next week: do one thing Thursday-you will thank you for. Book the class, prep the lunch, text the friend. Before dinner on Monday.\n\nSelfish on Purpose', action:'Schedule drop', done:'Quest Drop scheduled for Monday 8 AM' },
      { label:'Welcome message for new member Marisol', kind:'Welcome post', draft:'Everyone, say hi to Marisol! Bea brought her in.\n\nMarisol, start wherever you like. #wins is a good first read, and this week’s drop is an easy one.\n\nRemi', action:'Post welcome', done:'Welcome posted for Marisol' }
    ];

    return {
      I,
      ai: this.aiVals(ai, 'Message your assistant'),
      onQ: (e) => this.setState({ q: e.target.value }),
      composeOpen: st.composeOpen,
      openCompose: () => this.setState({ composeOpen: true }),
      closeCompose: () => this.setState({ composeOpen: false }),
      onDraft: (e) => this.setState({ draftText: e.target.value }),
      postAnn: () => {
        const t = (this.state.draftText || '').trim() || 'Quick note for the club: check #quest-board for this week’s drop.';
        this.setState({ anns: [{ text: t }, ...this.state.anns], composeOpen: false, draftText: '' });
        this.toast('Posted to 18 members');
      },
      newAnns: st.anns,
      channels: chans,
      online,
      seen,
      posts,
      noPosts: posts.length === 0,
      hasCh: !!st.ch, chName: st.ch || '', clearCh: () => this.setState({ ch: null }),
      emptyText: st.ch === '#announcements' ? 'Announcements are pinned above. Post a new one with New announcement.' : st.ch ? 'Nothing in ' + st.ch + ' yet this week.' : 'No posts match that search.',
      questPct: Math.round(count / 18 * 100) + '%', ringOff: String(113 - 113 * count / 18),
      questCount: String(count),
      joinLabel: joined ? 'You’re in' : 'I’m in',
      joinAria: joined ? 'true' : 'false',
      joinCls: joined ? 'stamp' : '',
      joinIcon: joined ? I.checkCircle : I.handWaving,
      joinQuest: () => { const j = !this.state.joined; this.setState({ joined: j }); if (j) this.toast('You’re in'); }
    };
  }
}

mount(Screen);
