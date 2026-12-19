# Remi Li Coaching on Uare.ai

A clickable prototype of the three tabs an independent coach would use every day on Uare.ai: **clients (CRM)**, **community** and **calendar**, plus their subpages. The coach is Remi Li, who runs "Off-Clock Club", a practice that helps drained professionals build a life outside work.

**Live prototype:** https://tarocaro99.github.io/remi-li-coaching/

Built for desktop. The layout fills any window from 1180 × 680 up to large monitors, where the content stays centred at a readable width. Every page scrolls vertically when its content is taller than the window.

## Run it

The pages load JavaScript modules, so they need a local server (double-clicking the HTML file won't work).

**In VS Code:** install the **Live Server** extension (by Ritwick Dey), open `1-crm.html` and click **Go Live** in the status bar.

**From a terminal:**

```
python3 -m http.server 8000
```

then open http://localhost:8000.

Nothing to install or build. Vue is included as a single file in `js/vendor/`.

## Where everything is

Files are numbered in flow order and named after the screens.

| Screen | Page | Code | What it covers |
| --- | --- | --- | --- |
| design system | `0-design-system.html` | `js/screens/0-design-system.js` | Colours, type, buttons, chips, surfaces, icons, avatars, progress, motion and the sidebar, all rendered from the real styles |
| crm #1 | `1-crm.html` | `js/screens/1-crm.js` | Client list with every CRM field, filters, search, client preview, nudges, add client, notifications |
| crm profile #1.1 | `1.1-crm-profile.html` | `js/screens/1.1-crm-profile.js` | Full profile for each of the 10 clients: goal and progress, sessions, quests, notes, follow-up, timeline |
| comm #2 | `2-comm.html` | `js/screens/2-comm.js` | Community home: announcements with "seen by", quest drop, channels |
| comm channel #2.1 | `2.1-comm-channel.html` | `js/screens/2.1-comm-channel.js` | One channel (#after-bedtime): posts, replies, reactions, public / anonymous / private posting |
| cal #3 | `3-cal.html` | `js/screens/3-cal.js` | Week and day views, session brief before, wrap-up and follow-up after |
| cal booking #3.1 | `3.1-cal-booking.html` | `js/screens/3.1-cal-booking.js` | Four-step booking: client, session type, overlapping free time, confirm |

Inside each page, comments mark every section, for example `<!-- crm #1: client table -->`.

**Shared files**

- `css/app.css`: colours, frosted glass, buttons, chips, motion
- `js/app.js`: the small runtime every screen uses (state, toasts, client photos, links)
- `js/components/sidebar.js`: left sidebar and tabs
- `js/components/assistant.js`: assistant button, panel and confirmation toast
- `js/components/frost-icon.js`: the frosted-glass icon style
- `js/icons.js`: icon shapes (Phosphor Icons, MIT)
- `assets/`: client photos, sidebar paintings, background

**How a screen works:** the page holds the markup (in `<script type="text/x-template" id="screen">`), and the matching file in `js/screens/` holds the state, the mock data and what each click does. Vue connects the two.

## Links into any moment of a flow

Every client has their own profile and booking page:

- `1.1-crm-profile.html?id=ben` (ids: dana, ben, tanvi, glenn, marisol, bea, elaine, shun, tasha, faisal)
- `3.1-cal-booking.html?client=ben`

Any starting state can be set from the address bar, which is handy for showing one specific moment:

- `1-crm.html?sel=ben` opens Ben's preview
- `1-crm.html?aiOpen=true&aiPick=0` opens the assistant with a draft ready
- `3-cal.html?sel=danaTue` opens Dana's Tuesday session
- `3.1-cal-booking.html?step=4&type=coach&slot=mon-19.5&booked=true` shows a booked session

## Design choices

- **Constraints, not age.** Clients are grouped by what's in their way (time, energy, kids, confidence), so the CRM shows status and the next action first, not demographics.
- **One clear next step per card.** "Needs you today" sits above the client table, and every card has a single main button.
- **Calm, not clinical.** Matcha and baby pink with soft blue, frosted glass, and ink-wash paintings kept to the sidebar so they never sit behind content.
- **Cooperative community.** No leaderboards. Members post publicly, anonymously or privately to Remi, and private posts flow into her session brief.
- **Sessions are connected.** A calendar event opens a brief before the session and a wrap-up after, and both land on the client's record.
- **The assistant drafts, Remi decides.** It writes in Remi's voice, and nothing sends until she approves it.

## Publish on GitHub Pages

Push this folder to a GitHub repository, then go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`. The site will be live at `https://<username>.github.io/<repo>/`.
