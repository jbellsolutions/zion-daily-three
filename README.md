# The Daily Three: Teach Mode

A parent-led teaching app for one homeschool term (Winter 2027, Jan 4 to Mar 26, placement week Dec 29 to Jan 1). The parent teaches, side by side with the child, three blocks a day:

1. **Mental math** (15 min): Arthur Benjamin's methods from *Secrets of Mental Math*, at about a 3rd to 5th grade level, using the printed Spellbook.
2. **Chess** (25 to 30 min): a mini-lesson on a real board, puzzles, a game with the parent, and a strategy talk.
3. **AI Agent Lab** (60 min, Friday 20): Agent Build days are space and Minecraft missions where the child decides and talks, Claude Code or Codex types, and the parent guides. Hardware Lab days are real machines (a mesh radio, two home servers), one session each, with the AI helper as the guide.

Built for Zion (age 6) and his dad. Names can be changed in Settings, so other families can use it too.

## How it works

- **Today** opens the right day. Each block is a short script of steps: what to say, what's going on (for the parent), what to watch for, and when to step in.
- **Kid view** (press `K` or the gold button) puts a big, clean screen in front of the child: the problem, the chain step, or the chess position. Answers never show there.
- **Second screen:** Settings, then "Open second screen". Drag it to a TV or second monitor. It follows along live.
- **Answers stay private:** press and hold "Hold to peek". Mark each answer with `1` right, `2` right the old way, `3` not yet.
- **Chains** can be read out loud by the browser voice, at your pace.
- **Progress** (tests, chain records, chess journal, logbook) saves in this browser only. Use Progress, then "Export backup" to move it to another device.

Keys: `K` kid view, `Esc` close it, `N` next step, `B` back, `1` `2` `3` mark, `Space` next chain step.

## Files

- `files/Zion-Mental-Math-Spellbook-Winter-2027.pdf`: 77 pages (placement, 60 daily pages, answer keys, show program). Every problem was checked by computer.
- `files/Zion-Daily-Three-Printables.pdf`: daily checklist, chess journal, term scoreboard, Builder's Code poster, bake-off scorecard.
- `files/zion-builds-starter.zip`: the child's build folder (AGENTS.md coach rules, CLAUDE.md, MISSIONS.md, LOGBOOK.md, DAD-SETUP.md).
- `files/Co-Teacher-Prompt.md`: paste into a ChatGPT GPT or a Claude Project to get a teaching assistant for the parent.
- `files/Zion-Daily-Three-Curriculum.md`: the full term plan.

## Run it

It is a static site: plain HTML, CSS and JavaScript, no build step, no tracking, no accounts. Open `index.html`, or serve the folder (`python3 -m http.server`).

Chess positions were checked with a move generator. Math answers and step-by-step explanations come from the same checked source as the Spellbook.

Safety: children under 18 use Claude Code and Codex on a parent's account with the parent present. Never use bypass permission mode with a child.

## Build Lab 01: Mesh Tactic (Off-Grid Radio)
Two guided build sessions with a Heltec V4 LoRa mesh radio (Meshtastic or MeshCore) in the **Build Lab** tab (`#/radio`). Files: `files/Build-Lab-01-Off-Grid-Radio.md`, `files/Build-Lab-01-Printables.pdf`. Data in `src/guide-radio.js`, pages and steps in `src/app-radio.js`.

## Build Lab 02: Rabbit-to-Jarvis Walkie-Talkie
Week 2, after Mesh Tactic. Follow the [lesson in Skool](https://www.skool.com/zyaiacademy-6081/classroom/3abc0448?md=7f0f9ce56e7f43b083b29e66f49ab553).

## AI Agent Lab (Zion AI Agent Academy)
The **Agent Lab** tab (`#/labs`) explains the two kinds of lab days and the time rules for a working parent (one hour hard stop, 2-minute prep, a 20-minute busy-day version, at most one hardware lab a week). Agent Build missions are in `src/guide-build.js` (Asteroid Math, the Minecraft Blueprint Planner, Hidden Planet, Mission Control Coach, the Daily Mission Maker).

## Build Lab 03: Starbase and Build Lab 04: Cargo Bay
One-session hardware labs that turn an old Mac mini into a headless home server (`#/lab/3`) and an old Windows PC into an Ubuntu storage server (`#/lab/4`), with a night-before prep list, a Server Guide prompt for the AI helper, checklists, and the Server Commander badge. Data in `src/guide-servers.js`, pages and player in `src/app-servers.js`. Printable versions: `files/Build-Lab-03-Starbase-Mac-Server.md`, `files/Build-Lab-04-Cargo-Bay-PC-Server.md`.
