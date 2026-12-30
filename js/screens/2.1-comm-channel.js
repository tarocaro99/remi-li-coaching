// comm channel #2.1 screen: state, data and handlers. The markup lives in ../../2.1-comm-channel.html.
import { DCLogic, mount, ICONS } from '../app.js';

class Screen extends DCLogic {
  get overlayKeys() { return ['aiOpen', 'infoOpen']; }
  constructor(p){ super(p); this.state = { draft:'', priv:'public', posts:[], rx:{}, lastRx:null, joined:false, attached:false, replyTo:null, infoOpen:false, aiOpen:false, aiPick:null, aiToast:null }; }
  renderVals() {
    const I = ICONS;
    const st = this.state;
        const AV = {
      dana:'#F8E1E7', tasha:'#E6F2EF', faisal:'#EEF3FC',
      tanvi:'#E6F2EF', remi:'transparent', anon:'#E6EEF0', me:'#E1ECD3'
    };
    const base = [
      { id:'m1', who:'remi', name:'Remi Li', ini:'RL', coach:true, pinned:true, time:'8:02 AM', text:'This week’s quest: 20 minutes after bedtime that are only yours. Reply with what you pick.', n:[9,4,2] },
      { id:'m2', who:'dana', name:'Dana Pruitt', ini:'DP', time:'8:41 AM', text:'bath + audiobook, 22 min. nobody needed anything from me for once', n:[7,3,3] },
      { id:'m3', who:'tasha', name:'Tasha R.', ini:'TR', time:'10:15 AM', text:'still deciding. maybe sitting in the car in the driveway w the engine off? does that count', n:[4,1,0] },
      { id:'m4', who:'faisal', name:'Faisal K.', ini:'FK', time:'1:20 PM', text:'walked the dog the long way, no phone. felt weirdly like being 16 again', n:[6,2,4] },
      { id:'m5', who:'anon', name:'Anonymous', ini:'', anon:true, tag:'Anonymous', time:'3:05 PM', text:'does anyone else feel guilty the whole 20 min? I thought about the laundry the entire time. did it anyway though', n:[11,0,1] },
      { id:'m6', who:'remi', name:'Remi Li', ini:'RL', coach:true, time:'3:32 PM', text:'Thank you for posting this. Feeling guilty doesn’t mean you’re doing it wrong, it usually means you’ve put yourself last for a while. Keep taking the 20 minutes.', n:[8,5,3] }
    ];
    const PR = {
      public: { label:'Public', note:'Everyone in the channel sees your name.', icon:I.usersThree, tint:'#BBD3A0', tag:'Public', tagBg:'#F2F5EE', toast:'Posted to #after-bedtime' },
      anonymous: { label:'Anonymous', note:'Shared with the channel, your name hidden.', icon:I.maskHappy, tint:'#A9D8D0', tag:'Anonymous', tagBg:'#EAF5F2', toast:'Posted to #after-bedtime' },
      private: { label:'Private', note:'Only Remi sees it. It goes into your next session brief.', icon:I.lockSimple, tint:'#B9CCF2', tag:'Only you and Remi', tagBg:'#DDE6F8', toast:'Sent privately to Remi' }
    };
    const KINDS = [ ['heart','Heart',I.heart,'#F4B9CA'], ['clap','Clapping hands',I.handsClapping,'#B9CCF2'] ];
    const all = [
      ...base,
      ...st.posts
    ];
    const msgs = all.map((m, i) => {
      const priv = m.priv === 'private';
      const anon = !!m.anon;
      const rxn = m.n || [0,0,0];
      const rx = KINDS.map(([k, label, ic, tint], j) => {
        const key = m.id + ':' + k;
        const on = !!st.rx[key];
        return { label: label + ' reaction', b:ic.b, f:ic.f, a:ic.a, at:ic.at, m:ic.m, cid:ic.cid, tint: tint, n: String(rxn[j] + (on ? 1 : 0)), bg: on ? '#FDF1F5' : '#FFFFFF', bd: on ? '#F0B3C5' : '#E1E8DA', cls: st.lastRx === key + (on ? '' : 'x') && on ? 'pop' : '',
          toggle: () => { this.setState({ rx: { ...st.rx, [key]: !on }, lastRx: key }); } };
      });
      return { ...m, anon, notAnon: !anon, isRemi: m.who === 'remi', hasIni: !anon && m.who !== 'remi', av: AV[m.who], avSh: 'none',
        link: !anon && m.who !== 'remi' && m.who !== 'me', noLink: anon || m.who === 'remi' || m.who === 'me', hasTag: !!m.tag, tagBg: m.tagBg || '#EAF5F2',
        bg: priv ? '#EEF3FC' : (m.pinned ? '#FBFCFA' : 'transparent'), boxPad: (priv || m.pinned) ? '10px 14px' : '2px 0', pad: '',
        attachLabel: m.attachLabel || 'Photo', delay: (i < 7 ? i * 70 : 0) + 'ms', rx,
        reply: () => { this.setState({ replyTo: m.name }); } };
    });
    const privs = Object.keys(PR).map(k => { const p = PR[k]; const on = st.priv === k; return { label: p.label, b:p.icon.b, f:p.icon.f, a:p.icon.a, at:p.icon.at, m:p.icon.m, cid:p.icon.cid, tint: on ? p.tint : '#D3DCC8', ink: on ? '#FFFFFF' : '#5E6B58', bg: on ? '#2F3D2E' : 'transparent', fg: on ? '#FFFFFF' : '#2F3D2E', sh: on ? '0 4px 10px -6px rgba(47,61,46,.6)' : 'none', pressed: on ? 'true' : 'false', pick: () => this.setState({ priv: k }) }; });
    const joinedN = 5 + (st.joined ? 1 : 0);
    const members = [
      { ini:'DP', name:'Dana Pruitt', program:'After Bedtime', eve:true, av:AV.dana },
      { ini:'TR', name:'Tasha R.', program:'After Bedtime alum', eve:true, av:AV.tasha },
      { ini:'FK', name:'Faisal K.', program:'After Bedtime alum', eve:false, av:AV.faisal },
      { ini:'TK', name:'Tanvi Kulkarni', program:'Slow Burn Reset', eve:true, av:AV.tanvi },
      { ini:'BH', name:'Bea Halloran', program:'Table for One', eve:false, av:'#E6EEF0' }
    ];
    const ai = [
      { label:'Draft a reply to the anonymous post', kind:'Reply in #after-bedtime', draft:'You’re definitely not the only one, look at the hearts on this.\n\nLet the guilt come along. It doesn’t get to decide whether you stay.\n\nRemi', action:'Post reply', done:'Reply posted to #after-bedtime' },
      { label:'Recap this week in the channel', kind:'Weekly recap', draft:'18 posts this week. 5 of 7 parents did the 20 minutes, mostly baths, walks and audiobooks.\n\nGuilt came up a lot. The anonymous post about it got 11 hearts.\n\nTasha hasn’t picked hers yet.', action:'Pin recap', done:'Recap pinned in the channel' },
      { label:'Suggest next week’s prompt', kind:'Next week’s prompt', draft:'Next week: spend 20 minutes somewhere that isn’t your house. Tell us where you went.', action:'Schedule prompt', done:'Prompt scheduled for Monday 8:00 AM' },
      { label:'Nudge Tasha, she hasn’t picked yet', kind:'Private message to Tasha', draft:'Hi Tasha, the driveway totally counts. Want me to check in Saturday night to see how it went?\n\nRemi', action:'Send message', done:'Sent to Tasha' }
    ];
    return {
      I,
      ai: this.aiVals(ai, 'Message your assistant'),
      stack: members.map((p, i) => ({ ini: p.ini, name: p.name, av: p.av, ml: i === 0 ? '0' : '-8px' })),
      infoOpen: st.infoOpen, toggleInfo: () => this.setState({ infoOpen: !st.infoOpen }), closeInfo: () => this.setState({ infoOpen: false }),
      pin: () => this.toast('Pinned prompt stays at the top of the channel'),
      bell: () => this.toast('You’ll get a note when parents post here'),
      msgs, privs, members,
      privNote: PR[st.priv].note,
      draft: st.draft,
      onDraft: (e) => this.setState({ draft: e.target.value }),
      attached: st.attached,
      attach: () => this.setState({ attached: !st.attached }),
      hasReply: !!st.replyTo, replyName: st.replyTo || '',
      clearReply: () => this.setState({ replyTo: null }),
      post: () => {
        const text = (st.draft || '').trim();
        if (!text) { this.toast('Write something first, even one line'); return; }
        const p = PR[st.priv];
        const anon = st.priv === 'anonymous';
        const mine = { id:'p' + st.posts.length, who: anon ? 'anon' : 'me', name: anon ? 'Anonymous' : 'You', ini:'YO', anon, priv: st.priv, tag:p.tag, tagBg:p.tagBg, time:'Just now', text: (st.replyTo ? '@' + st.replyTo + ' ' : '') + text, attach: st.attached, attachLabel:'IMG_4417.jpg', n:[0,0,0] };
        this.setState({ posts: [...st.posts, mine], draft:'', attached:false, replyTo:null });
        this.toast(p.toast);
      },
      questPct: String(Math.round(joinedN / 7 * 100)) + '%',
      questText: joinedN + ' of 7 parents are in', joinedN: String(joinedN), ringOff: String(113 - 113 * joinedN / 7),
      joined: st.joined ? 'true' : 'false',
      joinLabel: st.joined ? 'You’re in' : 'I’m in',
      joinQuest: () => { this.setState({ joined: !st.joined }); this.toast(st.joined ? 'Removed' : 'You’re in'); },
      bars: [2,3,1,4,3,2,3].map((n, i) => ({ h: (n * 8 + 4) + 'px', c: i === 6 ? '#8FAE6B' : '#D2E3BD', d: (i * 60) + 'ms' }))
    };
  }
}

mount(Screen);
