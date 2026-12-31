# Build Lab 03: Starbase (turn the old Mac mini into a server)

Part of the **AI Agent Lab** (Zion AI Agent Academy). A Hardware Lab day: one session of about 60 min. The AI helper (the Server Guide) is the guide, not the product. Teach Mode: https://jbellsolutions.github.io/zion-daily-three/#/lab/3

- **The machine:** Old Mac mini M4, 16 GB memory, 256 GB storage
- **When:** One session. Sun Jan 3 (Dad preps Sat Jan 2 evening). It has to be done before the Mac-off test on Tue Jan 5, because Dad's agents are moving off his main Mac. If Mesh Tactic Day 2 lands on Sat Jan 2, Starbase still goes Sun Jan 3.
- **Computer name:** office-mac · **Nickname:** Starbase

## The challenge

Turn the old Mac mini into Starbase: a server that works for our agents all day and night, with no screen at all. We back it up, wipe it, set it up like a server, put it on our private network, then unplug its face and prove we can still talk to it.

## The spec (Zion says it in his own words)

- **What:** Starbase: our own server, made from the old Mac mini.
- **Who:** Our agents, so they keep working when Dad's computer is off.
- **Done when:** Starbase shows up in Tailscale and answers a ping from my Mac, and we can see its screen from another Mac with its screen unplugged.

## What's going on (for Dad)

A server is just a computer with a job: it waits for other computers to ask it for something. It doesn't need a screen because nobody sits at it; you reach it over the network. Dad's agents stop whenever his main Mac is off, so Starbase takes over the Mac-only jobs (iMessage, Apple apps, a signed-in browser) and can run a small local AI model (9B class, about 28 words a second on 16 GB) for cheap helper work. It is not the main agent brain; DeepSeek stays the brain. Tailscale builds a private, encrypted network between only our devices, so you can reach Starbase from anywhere without opening anything on the home router.

## The evening before (Dad, 15 to 20 min active)

1. Check for anything that lives only on this Mac: Photos (is iCloud Photos on?), Desktop, Documents, Downloads, project folders, saved key files. If Zion's builds folder is on it, it's in the backup.
2. Make one encrypted backup: Disk Utility > File > New Image > Image from Folder > the home folder > Encryption 256-bit AES, format compressed. Save its password in Apple Passwords.
3. Install Google Drive for desktop and drag the .dmg into Drive folder 'Device backups/Old Mac mini M4 2026-12'. Let it upload overnight (100 GB at 50 Mbps is about 4.5 hours).
4. Morning of the lab: Drive for desktop says up to date and the file size in Drive matches. No match, no lab: do an Agent Build day instead.
5. Have ready: a screen with HDMI, a USB keyboard and mouse (wired is easiest after a wipe), an Ethernet cable to the router, tape and a marker for the label.
6. On Zion's Mac: start Claude Code or Codex in ~/zion-builds and paste the Server Guide prompt.

## The kit

- The old Mac mini M4 and its power cord
- A screen with an HDMI cable, a USB keyboard and mouse (just for today)
- An Ethernet cable to the router
- Zion's Mac with Claude Code or Codex and the Server Guide prompt
- Dad's phone with the Tailscale app
- Tape and a marker (or a label maker)
- Optional, about $10: an HDMI dummy plug, only if Screen Sharing looks blank with no screen

## The lab, step by step

### 1. Mission brief + spec (5 min)

- **Say:** "Today we turn the old Mac mini into a server. A server is a computer whose job is to work for other computers. It doesn't even need a screen."
- **Say:** "What should we call it? (Starbase is the plan; it's his call.)"
- **Zion does:** Says the 3-line spec while you type it. Then tells the Server Guide the spec so it can start the logbook.

### 2. Meet the machine + the backup check (5 min)

- **Say:** "Captain's rule: we never wipe a computer until the backup is checked."
- **Zion does:** Turns Starbase around and finds: the power plug, the Ethernet port (the internet plug), the HDMI port (the screen plug), the Thunderbolt ports (the fast plugs), the 2 front USB-C ports, the headphone jack, and the power button (bottom, back corner).
- **Check it:**
  - [ ] Backup file is in Google Drive and the size matches (Dad checked)
  - [ ] Nothing on this Mac lives only here
  - [ ] Ethernet plugged in (or the Wi-Fi password is handy)
  - [ ] Screen, keyboard and mouse plugged in
- **Under the hood:** This is the one irreversible step of the day. Make the backup check a ritual he says out loud; it's the same habit as 'read before you press yes', with higher stakes.

### 3. The big wipe (10 min)

- **Zion does:** Reads the warning out loud and says what it will erase. When the checklist is done, he presses the final Erase button.
- **You do:**
  - System Settings > General > Transfer or Reset > Erase All Content and Settings.
  - Type the Mac's password, then the Apple Account password when it asks (Zion looks away).
  - It signs out of iCloud and turns off Find My for you, so nobody's account stays locked to it.
- **While you wait:** While it erases (a few minutes): draw the fleet map on paper. Dad's Mac, Starbase, Cargo Bay, the cloud computer office-1, the phones. Draw lines for who talks to whom. Write one job next to each.
- **Under the hood:** On Apple silicon the drive is always encrypted. Erase All Content and Settings throws away the key, so the old data becomes unreadable at once. That's why it takes minutes, not hours. Then it reinstalls a clean setup.
- **Watch for:** The backup box isn't ticked: don't press Erase. He presses before reading. The reading out loud is the lesson.

### 4. Wake up Starbase (Setup Assistant) (10 min)

- **Zion does:** Reads each screen out loud, picks the country and language, and chooses the network (Ethernet shows as connected).
- **You do:**
  - Account: full name office, account name office, a strong password saved in Apple Passwords.
  - Apple Account: Set Up Later. Add one later only if a job needs iMessage.
  - FileVault: leave it on (Starbase will hold keys).
  - Siri, Screen Time, analytics: skip or off.
- **Under the hood:** FileVault on means: after a power cut, Starbase waits at a login screen until someone types the password at the Mac. That's the price of keeping its keys safe. A small battery backup (UPS) makes power cuts rare.

### 5. Flip the server switches (10 min)

- **Say:** "A server has to stay awake, come back after a power cut, and let us in from far away. Let's flip those switches."
- **Zion does:** Types the name office-mac. Flips each switch while you read the list, and says what it's for.
- **Check it:**
  - [ ] General > About > Name: office-mac
  - [ ] Energy: Prevent automatic sleeping when the display is off: ON
  - [ ] Energy: Wake for network access: ON
  - [ ] Energy: Start up automatically after a power failure: ON
  - [ ] General > Software Update > Automatic updates: download ON, install OFF (no surprise restarts)
  - [ ] General > Sharing: Remote Login ON, only for office
  - [ ] General > Sharing: Screen Sharing ON
  - [ ] General > Sharing: everything else OFF
- **Under the hood:** Remote Login lets the builder agents work on Starbase over the private network; Screen Sharing lets you see its screen in a window. Everything else stays off so there are fewer doors. Updates download by themselves, but they install only when the builder schedules it, so a running agent job never gets cut off.

### 6. Join the fleet (Tailscale) (10 min)

- **Zion does:** Finds office-mac in the Tailscale machine list on your phone and reads its name out loud.
- **You do:**
  - Safari on Starbase: tailscale.com/download, get the Mac app, install it, open it.
  - Sign in with the same account as the other Macs.
  - Tailscale admin page on your phone (login.tailscale.com): find office-mac, open its menu, Disable key expiry (same as office-1).
- **Under the hood:** Tailscale is a private network made only of our devices. Every connection is encrypted, and it works across the internet without opening anything on the home router. That's how you reach Starbase from your phone at a client's office. Key expiry off means it won't quietly drop off the network in 6 months.

### 7. Unplug its face (the proof) (5 min)

- **Say:** "Now the real test. If we unplug the screen, is Starbase still there?"
- **Zion does:** Unplugs the screen, keyboard and mouse. On his Mac, he tells the Server Guide to ping Starbase, says yes to the command, and reads the result.
- **You do:**
  - On another Mac: Finder > Go > Connect to Server > vnc://office-mac, sign in as office. Starbase's screen shows up in a window.
- **Zion tells the Server Guide:** "Please ping office-mac 3 times and tell me in kid words what the answer means."
- **Check it:**
  - [ ] Ping: 3 packets received, 0% lost
  - [ ] Screen Sharing shows Starbase's desktop with no screen plugged in
- **Under the hood:** Ping sends a tiny 'are you there?' message and times the answer. Answers in a few milliseconds mean the private network works. Screen Sharing is the backup way in for you; the builders will mostly use Remote Login.

### 8. Label it, log it, start the update (5 min)

- **Zion does:** Makes the label: STARBASE (office-mac). Tells the Server Guide what we did so it writes the logbook. Gives Mom a 1-minute demo: the ping and the fleet map.
- **You do:**
  - Plug the screen back in for one minute: General > Software Update > Update Now. It restarts by itself and usually comes back on its own. If it ever sits at a login screen, plug in the screen and type the password once.
  - Unplug the screen again. Starbase lives on a shelf near the router.
  - Message Chief of Staff: office-mac is on Tailscale.

## If you're blocked

- Erase All Content and Settings isn't in Transfer or Reset: macOS is too old. Update macOS first (General > Software Update), then erase. That's a 2-session day.
- No internet after the wipe: plug in Ethernet, or pick Wi-Fi in Setup Assistant (Dad types the password).
- Bluetooth keyboard won't pair after the wipe: use a wired USB keyboard for setup.
- office-mac isn't in the Tailscale list: open the Tailscale app on Starbase and check it says Connected, signed in to the same account as the other Macs.
- Screen Sharing shows a black or tiny screen with no monitor: plug in an HDMI dummy plug (about $10).
- Ping says 'Unknown host': Tailscale is off on Zion's Mac, or the name is spelled wrong. Try office-mac exactly.
- Out of time: stop after the server switches. Tailscale and the proof make a 15-minute second session.

## After the lab (not Zion, not Dad's evening)

- Dad tells Chief of Staff: "office-mac is on Tailscale." Then the builder agent does the rest: its own login key, the basic tools, a small local AI model, the agent software, a nightly backup copy and a daily health check.
- Agent jobs move over one at a time, each with a before-and-after check. Nothing moves until the first test passes.

## Safety rules

1. Captain's rule: no wipe until the backup is checked. Dad ticks the backup box first.
2. Read every warning out loud before pressing the big button.
3. Passwords belong to Dad. Zion looks away while Dad types them. They go in Apple Passwords, never on paper, never in a file.
4. Power cord out before anyone opens a computer. Touch bare metal on the case first (static can hurt chips).
5. The servers stay private: Tailscale only. Nothing gets opened to the public internet.
6. The AI helper only pings. It never logs in to a server and never installs anything.

## The Server Guide prompt

Start Claude Code or Codex in `~/zion-builds` on Zion's Mac and paste:

```
You are our Server Guide for Build Labs 03 and 04. Zion (6) and Dad are turning two old computers into home servers for our agents: Starbase (an old Mac mini, its computer name is office-mac) and Cargo Bay (an old Windows PC becoming an Ubuntu Linux server, its computer name is office-pc). Work in projects/server-lab. Rules: one step at a time, then wait for us to say done. Explain each step in kid words with space or Minecraft comparisons, and add a "For Dad:" line when something new comes up. You can't see the computers, so ask Zion to read the screen to you and never pretend you checked. The only command you may run is ping, on this Mac, after we say yes. Never connect to the servers, never install anything, and never write a password, IP address, network name or key into any file. Start by making projects/server-lab/LOGBOOK.md with today's spec, then ask which step we're on.
```

## The fleet

| Computer | Job |
|---|---|
| Dad's Mac | where Dad works and most agents live today |
| Starbase (office-mac) | always-on agent box: runs agent jobs, a small local AI model, video work |
| Cargo Bay (office-pc) | storage: backups of every computer, the brain backup, model and video archive |
| office-1 (in the cloud) | a rented computer in a data center for jobs that must never stop |
| Phones | talk to Jarvis and see the agents |

## Words

| Word | Meaning |
|---|---|
| Server | a computer whose job is to work for other computers |
| Headless | running with no screen, keyboard or mouse |
| Backup | a copy you can get back if anything goes wrong |
| Wipe | erase everything and start fresh |
| Operating system | the main program that runs a computer: macOS, Windows, Linux |
| Linux (Ubuntu) | a free operating system that most servers in the world run |
| Network | computers connected so they can talk |
| Tailscale | a private, secret network just for our computers, even over the internet |
| Ping | a computer saying 'are you there?' and the other one saying 'yes!' |
| Hostname | a computer's name on the network |
| Processor (CPU) | the computer's brain |
| Memory (RAM) | the computer's desk: what it is working on right now |
| SSD | fast storage with no moving parts |
| Hard drive | big, slower storage with a spinning disk inside |
| Boot | starting up a computer |
