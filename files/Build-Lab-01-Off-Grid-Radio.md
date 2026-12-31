# Build Lab 01: Mesh Tactic (Off-Grid Radio)

**Two build sessions, about an hour each. Each one is that day's whole build block.** Taught side by side.

**When:** Two build sessions, about an hour each. Each one is that day’s whole build block. Start this week: Day 1 on Thu Dec 31 or Sat Jan 2, Day 2 the next day you can. Its home in the term is Week 1 (Jan 4 to 8). Weekend build time is optional in the plan, so a weekend session doesn’t push anything back.

**The challenge:** Get our family’s off-grid radio working, from the box to the go-bag, in two days. This time the AI helper isn’t the thing we build. It’s our guide while we use real tools: the web flasher, the Meshtastic app, the Terminal and an SD card. It can’t see the radio, so Zion is its eyes.

**What counts as a win:**
- Day 1: the radio runs Meshtastic, phone A shows it with its code name, the Family channel exists, and the logbook says who we heard (even if it’s nobody yet).
- Day 2: the SD card says DONE and goes in the go-bag, the comms card is printed, we know how many hours the radio lasts, and Zion runs the Radio Check by himself.

**App:** https://jbellsolutions.github.io/zion-daily-three/#/radio · **Printables:** Build-Lab-01-Printables.pdf

## What's going on (for Dad)
The Heltec V4 is a tiny computer (an ESP32-S3 chip with Wi-Fi and Bluetooth) joined to a LoRa radio chip (the SX1262). LoRa means Long Range: short text messages over a few kilometres, more with height, using very little power and no cell towers or internet. Meshtastic and MeshCore are two different firmwares (the radio’s operating system) for the same board, like two languages. Radios speaking the same one pass each other’s messages along, and that’s the mesh. The family plan runs on Meshtastic. Your phone talks to the radio over Bluetooth, and the radio does the long-distance part.

## The Radio Guide prompt (paste into Claude Code or Codex in ~/zion-builds)
> You are our radio guide for Build Lab 01. Zion (6) and Dad are setting up a Heltec WiFi LoRa 32 V4 radio with Meshtastic for our family’s off-grid kit. Work in projects/radio-lab. Rules: one step at a time, then wait for us to say done. Explain each step in kid words, and add a “For Dad:” line when something new comes up. You can’t see the radio or the phone, so ask Zion to read the screen to you and never pretend you checked it. Remind us: antenna first, before any power or cable. Never ask for or write down a channel key, QR code, address or password. Don’t install anything unless Dad types “Dad says yes.” Start by making projects/radio-lab/LOGBOOK.md with today’s spec, then ask what step we’re on.

## The kit
- The Heltec V4 in its case with the 3000 mAh battery, and its LoRa antenna
- A USB-C data cable (not a charge-only one)
- Phone A (the Pdfbenli) with the Meshtastic app. If phone A isn’t set up yet, use your phone for today and move the radio to phone A later.
- His Mac with Chrome (for the web flasher) and Claude Code or Codex open in ~/zion-builds
- Day 2: the 64GB SanDisk card in its adapter, and a Miady power bank
- Build Lab 01 printables: safety poster, logbook + signal hunt, decoder wheel, comms cards, Radio Check + badge

## Radio safety rules
1. Antenna first. Screw the antenna on before the battery, the USB cable or the power switch. A LoRa radio that transmits with no antenna can damage itself.
2. Dad does the battery. Never bend, poke or squash the flat battery, and charge it only where an adult can see it.
3. Strangers can read the public channel. Never send your name, age, address, school or where you are.
4. Position (GPS) sharing stays off on the public channel.
5. The Family channel key is a password. It belongs to Dad, like every key in the Builder’s Code. Its QR code goes in the vault, not on the fridge.
6. No ham (licensed) mode. Meshtastic on 915 MHz needs no license in the US. Ham mode does, and it turns encryption off.

---

## Day 1: Radio online (about 60 min)
**Spec:** *What:* Our family’s off-grid radio. *Who:* Our family, for when the phones and internet are down. *Done when:* Phone A shows our radio with its code name, our Family channel is set up, and our logbook says who we heard.

### you, 10 min: Before the clock
**You do:**
1. Charge the radio over USB-C with the antenna already on.
2. Mac: Chrome open, the USB-C data cable ready. Phone A: Meshtastic app installed (or your phone for today).
3. Terminal: cd ~/zion-builds, then mkdir -p projects/radio-lab, then start claude (or codex). Paste the Radio Guide prompt from this page.
4. Print the safety poster, the node logbook and the signal hunt sheet. Have the decoder wheel cut out if you want the Family channel step to be hands-on.

**What's going on:** The AI helper is the guide today, not the product. It walks you through the flasher and the app, explains every step to both of you, and writes the logbook. You run the parts that can go wrong: the battery, the flash, the family key.

### 0 to 5: Say it
**Say:** "Today we’re building something real for our family: a radio that works when the phones and internet don’t. What are we making? Who is it for? How will we know it works?"

**Zion does:** Says the 3-line spec. Then tells the AI helper: “Here’s our spec. Write it at the top of LOGBOOK.md.”


### 5 to 12: Meet the radio
**Say:** "Rule number one, forever: antenna first. Can you screw it on?" "Find these parts: the screen, the USB-C port, the PRG button, the RST button and the battery. What do you think each one does?"

**Zion does:** Screws on the antenna. Finds and names the parts. Asks the AI helper: “What does PRG mean, and why does a radio need an antenna?”

**Hands-on:** One wave: our radio wiggles 915 million times a second, so one wave is about 33 cm long. Cut a 33 cm piece of string, then hold it next to the antenna.

**What's going on:** Radio waves are light we can’t see. 915 MHz is 915 million wiggles a second; light travels about 300 million metres a second, so one wave is 300 ÷ 915 = about 33 cm. Antennas are cut to match part of that wave. With no antenna the power has nowhere to go and bounces back into the chip, which is why antenna-first matters.

### 12 to 25: Put Meshtastic on it
**You do:**
1. Chrome > flasher.meshtastic.org. Plug the radio into the Mac with the data cable.
2. Select Target Device > Heltec > WiFi LoRa 32 V4. Keep the stable firmware it suggests.
3. Click Flash > Erase and Install. If it asks for bootloader mode, hand it to Zion: hold PRG, tap RST, let go of PRG.
4. If the screen already shows a Meshtastic version, you can update instead of erase. Either is fine today.

**Say:** "Firmware is the radio’s brain program. We’re giving it the Meshtastic brain so it can talk to other Meshtastic radios." "When I say go: hold PRG, tap RST, let go of PRG."

**Zion does:** Presses PRG and RST when Dad says go. Watches the progress bar. Asks the AI helper: “What does Erase and Install do?”

**What's going on:** The web flasher talks to the board over USB right from Chrome, with no driver needed on a Mac. Erase and Install wipes old settings and writes fresh firmware. A failed flash isn’t fatal: run it again in bootloader mode.

### 25 to 35: Pair it and set it up
**You do:**
1. Meshtastic app > + > Bluetooth > pick the radio > type the PIN from its screen.

**Say:** "Read me the 6 numbers on its screen. Hold them on your fingers while I type." "Our radio needs a code name, not your real name, because strangers can read it. What should it be? You get 4 letters for the short name."

**Zion does:** Reads the 6-digit PIN using HOLD IT. Picks a code name and a short name (for example Lion Base, LION). Reads each setting back to Dad as he ticks it.

- [ ] LoRa > Region = US (it won’t transmit until this is set)
- [ ] Modem preset = LONG_FAST
- [ ] Device role = CLIENT
- [ ] User: long name and short name = his code name
- [ ] MQTT = off
- [ ] Position sharing off on the Primary (public) channel

**What's going on:** Region tells the radio which frequencies are legal here (902 to 928 MHz in the US). LONG_FAST is the US default, so you can hear and be relayed by most public nodes. CLIENT means it passes messages along for others too. MQTT is an internet bridge you don’t need off-grid.

### 35 to 42: Our secret channel
**You do:**
1. Channels > add a Secondary channel named Family. Let the app make a random 256-bit key. Position sharing on for this channel only.
2. Share > QR code. Screenshot it into the vault. That QR is the key.

**Say:** "The public channel has a key too, but everybody in the world knows it. So we’re making our own channel with a key only our radios know. That key is like a password, so it belongs to Dad." "Here’s a secret code on paper. Every letter slid 3 places. Can you crack it?"

**Zion does:** Watches Dad make the channel (without seeing the key). Decodes PHHW DW KRPH on the decoder wheel (key 3: meet at home).

**What's going on:** The paper wheel is a Caesar cipher: only 26 keys, so anyone can try them all. The Family channel uses AES-256 with a random 32-byte key; the number of possible keys has 78 digits, far too many to try. Same idea, much bigger key. Every family radio needs the exact same key, which is why the QR lives in the vault.

### 42 to 55: Who’s out there?
**Say:** "Every radio in this list is a node. Some are far away, and other radios passed their messages to us. Each pass is a hop." "This signal number is negative. Which is stronger, minus 5 or minus 12?" "Radio waves mostly go in straight lines. Where in our house do you think it’s best? Guess first, then we test."

**Zion does:** Counts the nodes and writes the 3 closest in the logbook (name, hops, SNR). Guesses the best spot, then moves the radio to a window or upstairs and reads the SNR again for the same node. Tells the AI helper the numbers and asks it to add them to LOGBOOK.md.

**Hands-on:** Number line: draw 0 to −20. Put each SNR on it. Closest to zero (or above) is strongest.

**What's going on:** Hops counts how many radios passed the message (3 by default). SNR is how much louder the message was than the hiss: +5 is great, −10 is weak, around −15 to −20 messages get lost. Only radios heard directly (0 hops) show SNR. It updates only when a new message arrives, so a reading can take a few minutes. Height wins at 915 MHz, which is why the base node goes in the attic later. An empty list is a real result: leave it high overnight.

### 55 to 60: Logbook + save
**Say:** "What did we build today, and how do we know it works?"

**Zion does:** Tells the AI helper what to write in LOGBOOK.md: what we built, proof, one real reading, one new word. Then: “Save it with the message: ...”

**What's going on:** Leave the radio charged and high in a window tonight. Tomorrow’s first step checks what it heard overnight.

---

## Day 2: Go-bag ready (about 60 min)
**Spec:** *What:* A go-bag radio kit: the radio, a backup SD card and our comms card. *Who:* Our family, for an emergency. *Done when:* The SD card says DONE, our comms card is printed, we know how many hours the radio lasts, and I run the Radio Check by myself.

### you, 5 min: Before the clock
**You do:**
1. SanDisk card into its adapter, then into the Mac (or a USB card reader).
2. Decide privately where the family meeting place is. It gets written on the card by hand, never typed.
3. Start the AI helper again in ~/zion-builds (it reads LOGBOOK.md to see where you left off). Print the comms cards and the Radio Check + badge page.

**What's going on:** Today the build is the go-bag: a backup that can rebuild every phone with no internet, a plan everyone knows, and a kid who can run the radio check himself.

### 0 to 5: Say it
**Say:** "Yesterday the radio came online. Today we make it ready for an emergency. What are we making? Who is it for? How will we know it works?"

**Zion does:** Says the spec. Tells the AI helper to add Day 2 to LOGBOOK.md.


### 5 to 10: What did it hear overnight?
**Say:** "Our radio listened all night. Any new nodes? And how much battery did it use?"

**Zion does:** Reads the node count and the battery percent, and compares them with last night. Writes both in the logbook.

**What's going on:** Some nodes only announce themselves every few hours, so the overnight list is usually longer. The battery drop since last night is real data for the battery math next.

### 10 to 22: The go-bag SD card
**You do:**
1. In a new Terminal window, run: bash ~/.aside/u/0/sessions/2026-12-23_SZqn3kPusOsfWFAo/artifacts/Phone-Kit-Files/copy-to-sd.sh
2. It finds the card, checks the space, copies the kit (apps, offline medical, water and food library, radio guide) to Prepper-Kit on the card, and checks every file. Wait for DONE, then eject the card in Finder.

**Say:** "This little card holds 64 gigabytes. Our whole off-grid kit is about 2 gigabytes. How many kits fit on the card?" "If the internet goes down, this card can rebuild every phone. That’s why it lives in the go-bag."

**Zion does:** Works out 64 ÷ 2 = 32 in his head. Watches for DONE. Puts the card in the go-bag. Asks the AI helper: “What is a gigabyte?”

**What's going on:** The kit is about 1.8 GB, so it fits about 35 times. The script runs outside his folder, so you run it, not the agent (his agent rules keep it inside ~/zion-builds).

### 22 to 30: Battery math
**Say:** "Our battery holds 3000 milliamp-hours. If the radio uses 100 every hour, how many hours does it last?" "Now our real number: how many percent did it use overnight?"

**Zion does:** Does 3000 ÷ 100 = 30 left to right. Works out percent per hour from the overnight drop, then asks the AI helper to check his math and put it in the logbook.

**What's going on:** mAh is how much charge a battery holds. Hours = capacity ÷ how fast you use it. Real use changes with the screen, Bluetooth and how often it transmits, so his overnight number beats any guess. The 10000 mAh power bank refills the radio about 2 to 3 times, not 3.3, because some energy turns into heat.

### 30 to 45: Our comms card
**Say:** "A comms plan is decided before you need it. When do we check in? On which channel? What if the radio doesn’t work?"

**Zion does:** Decides the lines and tells the AI helper to build it.

**Zion tells the AI helper:** "Make comms-card.html in projects/radio-lab. One printed page, big text. It has: our check-in times, our channel name, our radios’ code names, what to do if the radio doesn’t work (walkie-talkie phone C, then the meeting place), and blank lines for the meeting place and phone numbers that we write by hand. No address, key or password anywhere. Plan first."

- [ ] It prints on one page
- [ ] Mom can read it
- [ ] No address, key or password in the folder (Dad checks)
- [ ] Meeting place and numbers written by hand, then the card goes in the go-bag

**What's going on:** Check-ins at fixed times (for example the top of every hour during an outage) save battery, because nobody has to listen all the time. The address and meeting place stay off the computer: the card is paper only.

### 45 to 55: Radio Check (he runs it)
**Say:** "You’re the radio operator now. Run the Radio Check. I only help if you ask."

- [ ] Antenna on? Battery percent? (Write it down.)
- [ ] How many radios can we hear right now?
- [ ] Tap the nearest node, then Traceroute. How many hops there and back?
- [ ] Send a test message on the Family channel.
- [ ] Read the comms card out loud.

**What's going on:** A traceroute goes out to another radio and comes back listing every radio that passed it along, so it proves two-way contact without chatting to strangers. With only one family radio, the Family test message has nobody to answer yet; it gets an answer once B and C have radios. No node answers the traceroute? Note it and try again with the radio higher.

### 55 to 60: Show and Tell + badge
**Say:** "Show Mom our go-bag radio kit. Start with your spec, then prove each part works."

**Zion does:** Demos the radio, the SD card, the battery math and the comms card for Mom. Explains a mesh in 3 sentences.


---

## If you're blocked
- The flasher can’t find the radio: try another cable (most problems are charge-only cables), then bootloader mode: hold PRG, tap RST, let go of PRG.
- Phone won’t pair: forget the radio in the phone’s Bluetooth settings, restart the radio, pair again from inside the Meshtastic app.
- Node list is empty: that’s a real result, not a bug. Put the radio high in a window overnight; some radios only announce themselves every few hours.
- Out of time: stop after pairing and settings. That still counts. Finish the channel and the signal hunt next session.
- Stuck on an error: Zion reads it to the AI helper word for word and asks what it means in kid words.

## Radio Scout badge
- [ ] Antenna first, every time, without a reminder
- [ ] Names 4 parts of the radio and what each one does
- [ ] Explains a mesh in 3 sentences
- [ ] Reads a signal number and says if it’s strong or weak
- [ ] Decodes a secret message and explains why the family key belongs to Dad
- [ ] Works out battery hours with division
- [ ] Knows what’s on the go-bag SD card and why
- [ ] Runs the Radio Check by himself

## Bonus builds (later, one session each)
- **Two languages (MeshCore):** Save the Family QR, flash MeshCore Companion (Bluetooth) from flasher.meshcore.io (“Heltec v4”), look for MeshCore radios, fill in the Two Languages scorecard, then flash back to Meshtastic and rescan the Family QR.
- **Live wire:** Plug the radio into his Mac. After “Dad says yes”, the agent installs the meshtastic Python package in a .venv inside projects/radio-lab and writes a read-only script that lists the radios we hear. Proof: it matches the phone app.
- **Radio Station page:** He tells the agent to build a page from his logbook: a signal ladder (strongest first) and a chart of his signal hunt, with no outside code.
- **Base node:** When B and C get radios, this one goes high in the attic as the base node (role CLIENT_BASE), and the range walk becomes possible.

## Words
- **Radio wave:** invisible light that carries a message through the air
- **Antenna:** the part that sends and catches the waves
- **Firmware:** the program that lives inside the radio, its operating system
- **Node:** one radio in the mesh
- **Mesh:** radios passing messages along, like kids passing a note down a row
- **Hop:** one pass from one radio to the next
- **Signal (SNR):** how much louder a message is than the background hiss
- **Encryption:** scrambling a message so only people with the key can read it
- **Key:** the secret that locks and unlocks a message
- **mAh:** how much energy a battery holds
- **Traceroute:** a test that shows every radio a message passed through
- **Comms plan:** who talks to whom, when, and on what, decided before you need it

## Sources
- Heltec WiFi LoRa 32 V4: https://heltec.org/product/wifi-lora-32-v4 · Meshtastic flashing: https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4/meshtastic/flashing · MeshCore: https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4/meshcore
- Flashers: https://flasher.meshtastic.org · https://flasher.meshcore.io · Antenna-first: https://nodakmesh.org/setup/heltec-v4
