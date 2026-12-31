# Build Lab 04: Cargo Bay (turn the old Windows PC into a Linux server)

Part of the **AI Agent Lab** (Zion AI Agent Academy). A Hardware Lab day: one session of about 60 min. The AI helper (the Server Guide) is the guide, not the product. Teach Mode: https://jbellsolutions.github.io/zion-daily-three/#/lab/4

- **The machine:** Old Windows PC with 32 GB memory. The one Dad linked is a Dell OptiPlex 7040 small desktop (Intel Core i7-6700, no graphics card, 1 TB SSD + 2 TB hard drive in that listing). Check the real drives the evening before.
- **When:** One session. Sat Jan 9 (Dad preps Fri Jan 8 evening), or any weekend after Starbase works. It replaces that day's Agent Build.
- **Computer name:** office-pc · **Nickname:** Cargo Bay

## The challenge

Turn the old Windows PC into Cargo Bay: the storage server that keeps copies of everything. Today Zion looks inside a real computer, we swap Windows for Linux (the system most servers in the world run), put it on our private network, and prove it answers with no screen.

## The spec (Zion says it in his own words)

- **What:** Cargo Bay: our storage server, made from the old Windows PC.
- **Who:** Our computers and agents, to keep copies of everything safe.
- **Done when:** Cargo Bay shows up in Tailscale and answers a ping from my Mac, with its screen unplugged.

## What's going on (for Dad)

This PC has lots of memory and about 3 TB of drives but no graphics card and a 2015 processor, so it's too slow to run AI for agents (long agent prompts would take minutes). It's great at storage: Time Machine backups for the Macs, a third copy of the brain backup, and an archive for models and video, plus light overnight jobs. Ubuntu Server is the same free Linux that office-1 runs in the cloud, so the builders already know how to look after it. It has no desktop, only a text screen, which is exactly what a headless server needs.

## The evening before (Dad, 15 to 20 min active)

1. Check for anything that lives only on this PC: Desktop, Documents, Pictures, Downloads, and anything on the big second drive.
2. Back it up once to Google Drive: Google Drive for desktop on Windows, or a password-protected 7-Zip file of your user folder (password in Apple Passwords). Let it upload overnight. Morning check: the size in Drive matches.
3. On your main Mac: download Ubuntu Server 26.04 LTS from ubuntu.com/download/server and flash it to a USB stick (8 GB or bigger) with balenaEtcher. The stick gets erased.
4. In Windows: Disk Management. Write down the drives and their sizes. Ubuntu goes on the SSD; the big hard drive becomes the cargo hold.
5. Have ready: a screen, a USB keyboard, an Ethernet cable to the router, tape and a marker.
6. On Zion's Mac: Claude Code or Codex open in ~/zion-builds with the Server Guide prompt.

## The kit

- The old Windows PC and its power cord
- The Ubuntu Server USB stick
- A screen, a USB keyboard (just for today)
- An Ethernet cable to the router
- Zion's Mac with the Server Guide
- Dad's phone with the Tailscale app
- Tape and a marker

## The lab, step by step

### 1. Mission brief + spec (5 min)

- **Say:** "Starbase does the work. Today we build Cargo Bay: the computer that keeps a copy of everything, so nothing ever gets lost."
- **Say:** "And today we look inside a real computer."
- **Zion does:** Says the 3-line spec while you type it, then tells the Server Guide so it starts the logbook.

### 2. Look inside a computer (10 min)

- **Zion does:** Finds and names the parts: the processor (under the big metal fan), the memory sticks, the SSD (a flat card, fast), the hard drive (the metal box, big and slower), and the power supply. Counts the memory sticks and works out 32 GB divided by the number of sticks.
- **You do:**
  - Shut the PC down, pull out the power cord, then press the power button once (it drains leftover power).
  - Open the side cover (on a Dell OptiPlex small desktop: slide the release latch and lift the cover off).
  - Both of you touch bare metal on the case before touching anything inside.
- **Check it:**
  - [ ] Backup checked in Google Drive (Dad)
  - [ ] Power cord out, power button pressed once
  - [ ] Found the processor, memory, SSD, hard drive and power supply
  - [ ] Memory math: 32 GB / ___ sticks = ___ GB each
  - [ ] Cover back on, power cord back in
- **Under the hood:** The processor does the thinking, memory is the desk it works on, the SSD and hard drive are the shelves. A server is the same parts as any PC; only the job changes. Pressing power with the cord out empties the last bit of stored power so nothing sparks.

### 3. Boot from the USB stick + install Ubuntu (20 min)

- **Zion does:** Taps F12, reads each installer screen out loud, ticks the OpenSSH box, and watches the install log scroll.
- **You do:**
  - Plug in the USB stick, screen, keyboard and Ethernet, then power.
  - Press power. Zion taps F12 over and over to open the boot menu. Pick the USB stick.
  - Installer: language English, keyboard English (US). Network: Ethernet gets an address by itself.
  - Storage: Use an entire disk. Pick the SSD (about 1 TB), NOT the 2 TB hard drive. Confirm the 'destructive action' box.
  - Profile: your name, server name office-pc, username office, a strong password (Apple Passwords).
  - SSH: tick Install OpenSSH server. Skip the featured server snaps.
  - When it says Installation complete: Reboot Now, and pull the USB stick out when it tells you.
- **While you wait:** While it installs (about 10 minutes): add Cargo Bay to the fleet map and fill in the server card: name, job, which computer it backs up.
- **Under the hood:** The USB stick holds a tiny Ubuntu that installs the real one onto the SSD. Choosing only the SSD keeps the 2 TB drive untouched for the builder to set up as storage. OpenSSH is the door the builders use to look after it over Tailscale.
- **Watch for:** Picking the wrong disk. Read the sizes out loud together before confirming. Walking away from the reboot screen: the USB stick must come out or it starts the installer again.

### 4. First login (5 min)

- **Zion does:** Types hostname and reads the answer (office-pc). Types lsblk and finds the big drive in the list.
- **You do:**
  - Type the username office and your password (Zion looks away).
- **Under the hood:** lsblk lists the drives. The 2 TB drive shows as about 1.8T because drive makers count in thousands and computers count in 1,024s. A fun one for math: every step is about 10% smaller.

### 5. Join the fleet (Tailscale) (10 min)

- **Zion does:** Finds office-pc in the Tailscale list on your phone and reads its name out loud.
- **You do:**
  - Type: curl -fsSL https://tailscale.com/install.sh | sh
  - Then: sudo tailscale up
  - It prints a link. Open it on your phone and approve office-pc.
  - Tailscale admin page: office-pc > Disable key expiry.
- **Under the hood:** Same private network as Starbase. The install script comes from Tailscale itself; you're running it on a fresh machine with nothing on it yet.

### 6. Unplug its face (the proof) (5 min)

- **Zion does:** Unplugs the screen and keyboard. On his Mac, tells the Server Guide to ping Cargo Bay and reads the result.
- **You do:**
  - In Terminal on your Mac: ssh office@office-pc. The Ubuntu welcome message shows. Type exit.
- **Zion tells the Server Guide:** "Please ping office-pc 3 times and tell me in kid words what the answer means."
- **Check it:**
  - [ ] Ping: 3 packets received, 0% lost
  - [ ] ssh from the Mac shows the Ubuntu welcome

### 7. Label it, log it, earn the badge (5 min)

- **Zion does:** Makes the label: CARGO BAY (office-pc). Tells the Server Guide what we did for the logbook. Shows Mom the fleet map, and checks off the Server Commander badge.
- **You do:**
  - Cargo Bay goes on the shelf next to Starbase, near the router.
  - Message Chief of Staff: office-pc is on Tailscale.
- **Server Commander badge** (across Labs 03 and 04):
  - [ ] Explains what a server is in 2 sentences
  - [ ] Names 4 ports on Starbase
  - [ ] Says the Captain's rule and waits for the backup check
  - [ ] Reads a warning out loud before pressing the big button
  - [ ] Flips the server switches and says why one of them matters
  - [ ] Names 4 parts inside a computer
  - [ ] Finds both servers in the Tailscale list
  - [ ] Runs a ping and reads the result
  - [ ] Draws the fleet map: which computer does what

## If you're blocked

- F12 does nothing: tap it right after pressing power, over and over. Still nothing? Turn it off and try again, or use the BIOS setup key (F2 on Dell) and pick the USB stick there.
- The installer doesn't see the internet: check the Ethernet cable. It can finish without internet; Tailscale then needs it after.
- Not sure which disk is the SSD: the SSD is the smaller one (about 1 TB, often called nvme). The hard drive is about 2 TB. When in doubt, stop and ask the Server Guide to explain the list.
- office-pc isn't in Tailscale: run sudo tailscale up again and open the new link it prints.
- Ping says 'Unknown host': Tailscale is off on Zion's Mac, or the name is spelled wrong. Try office-pc exactly.
- Out of time: stop after the install. First login, Tailscale and the proof make a 20-minute second session.

## After the lab (not Zion, not Dad's evening)

- Dad tells Chief of Staff: "office-pc is on Tailscale." Then the builder does the rest: login keys only (password login off), automatic security updates, grow the system disk to the whole SSD, set up the 2 TB drive as the cargo hold, Time Machine for the Macs, the third brain backup copy, the model and video archive.
- No AI model runs here; agents keep using Starbase and the cloud.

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
