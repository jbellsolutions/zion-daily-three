# Radio Lab: Off-Grid Messenger

**A 2-week Build project for Zion's Daily Three** (10 build sessions, 45 to 50 min each). Taught side by side, like every block.

Zion builds a Radio Station app for the family’s off-grid radio: a logbook of the radios he hears, a signal ladder, a secret decoder, a signal chart, a battery calculator, a live feed from the radio over USB, and the family comms card. Every session starts with 10 to 15 minutes of hands-on radio time, then the usual Builder’s Loop. The agent can’t see the radio, so Zion is its eyes: he brings real readings back to the build.

**When:** Two weeks of build time. Default slot: Weeks 13 and 14 (Mon Mar 29 to Fri Apr 9, 2027), right after Demo Day. It can also be swapped in for any two build weeks once Week 4 (save points) is done. Part 2 has the term’s first install, so it fits best after Week 8.

**Teach Mode app:** https://jbellsolutions.github.io/zion-daily-three/#/radio (step-by-step scripts and Kid view)
**Printables:** Radio-Lab-Printables.pdf (safety poster, node logbook, signal hunt + battery log, decoder wheel, Two Languages scorecard, comms cards, Radio Scout badge)

## What's going on (for Dad)
The Heltec V4 is a tiny computer (an ESP32-S3 chip with Wi-Fi and Bluetooth) joined to a LoRa radio chip (the SX1262). LoRa means Long Range: it sends short text messages a few kilometres, more with height, using very little power and no cell towers or internet. Meshtastic and MeshCore are two different firmwares (the radio’s operating system) for the same board, like two languages. Radios speaking the same one pass each other’s messages along, and that’s the mesh. The family plan runs on Meshtastic, so the radio lives on Meshtastic and visits MeshCore for one session.

## The kit
- The Heltec WiFi LoRa 32 V4 in its case, with the 3000 mAh battery (the Amazon kit)
- Its LoRa antenna, screwed on before anything else
- A USB-C data cable (not a charge-only one)
- Phone A (the Pdfbenli) with the Meshtastic app
- His Mac with Chrome (for the web flasher) and Claude Code or Codex
- The 64GB SanDisk card + adapter (Week 2, Thursday)
- A Miady power bank, a ruler, string and scissors
- Radio Lab printables (logbook, signal hunt, decoder wheel, comms card, badge)

## Radio safety rules
1. Antenna first. Screw the antenna on before the battery, the USB cable or the power switch. A LoRa radio that transmits with no antenna can damage itself.
2. Dad plugs and unplugs the battery. Never bend, poke or squash the flat battery, and charge it only where an adult can see it.
3. The radio talks to strangers. On the public channel Zion reads with Dad and never sends his name, age, address, school or where he is.
4. Position (GPS) sharing stays off on the public channel.
5. The family channel key is a password. It belongs to Dad, like every key in the Builder’s Code. Its QR code lives in the vault, not on the fridge.
6. No ham (licensed) mode. Meshtastic on the 915 MHz band needs no license in the US. Ham mode does, and it turns encryption off.

## A session
| Part | Time | What happens |
|---|---|---|
| Radio time | 10 to 15 min | Hands-on with the real radio |
| Say it + Plan it | 5 to 10 min | He tells the agent what to add to his Radio Station. Plan first. |
| Build it + Prove it | 15 to 25 min | One step at a time; proof uses real radio readings |
| Save it + Logbook | 5 min | A commit in his words, plus one real reading in the logbook |

---

## Week R1: Radio Station v1 (Part 1: no installs)
- **Build:** Radio Station v1: logbook, signal ladder, decoder ring, signal chart
- **Learn:** Real hardware. The agent can’t see or touch the radio, so Zion is its eyes: he reads the radio and brings real numbers back to the build.
- **Spec:** *What:* A Radio Station page for our mesh radio: a logbook of the radios we hear, a signal ladder and a secret decoder. *Who:* Our family, for off-grid practice. *Done when:* I can add a radio to my logbook, close the page, open it again, and it’s still there.
- **Under the hood:** Everything this week is plain web pages in projects/radio-station, with no outside code. The page keeps its logbook in the browser’s own storage (localStorage), like a pocket the page carries around. No internet, no accounts. Zion types in what the radio shows him; next week his program reads the radio directly.
- **Words:** **Radio wave** (invisible light that carries a message through the air) · **Antenna** (the part that sends and catches the radio waves) · **Node** (one radio in the mesh) · **Mesh** (radios passing messages along to each other, like kids passing a note down a row) · **Hop** (one pass from one radio to the next) · **Signal (SNR)** (how much louder a message is than the background hiss) · **Encryption** (scrambling a message so only people with the key can read it) · **Key** (the secret that locks and unlocks a message) · **Data** (facts we wrote down, like signal numbers)
- **Watch for:** He wants to send messages to strangers on the public channel. Read together; you decide what gets sent. The node list is empty. That’s a real result (out of range), not a bug. Put the radio high in a window overnight and look again. The agent says it can “check the radio.” It can’t this week. Ask: “How would you know? Zion is the one who can see it.”

### Mon: Meet the radio
Unbox, antenna first, wake it up with Meshtastic, pair it to phone A, pick a code name. Then start the Radio Station page.

**Before you start (Dad):**
1. Before he joins: charge the radio over USB-C (antenna already on). If the screen shows the Meshtastic logo, it came with Meshtastic; you only need to update it.
2. Flash or update: Chrome on the Mac, go to flasher.meshtastic.org, plug the radio in with a data cable, choose Heltec > WiFi LoRa 32 V4, keep the stable firmware it suggests, click Flash and choose Erase and Install. If it asks for bootloader mode: hold PRG, tap RST, let go of PRG.
3. Pair: Meshtastic app on phone A > + > Bluetooth > pick the radio > type the 6-digit PIN from its screen.
4. Settings: LoRa > Region = US (it won’t transmit until you set this), Modem preset = LONG_FAST, Role = CLIENT. MQTT off. Position sharing off on the Primary (public) channel.

**Radio time (15 min). Say:** "This is a radio that sends text messages with no cell towers and no internet. Radios like it pass messages along to each other, like kids passing a note down a row. That’s called a mesh." "Rule number one, forever: antenna first. Can you screw it on?" "Read me the 6 numbers on its screen. Hold them on your fingers while I type." "Our radio needs a code name. Not your real name, because strangers can read it. What should it be? You get 4 letters for the short name."

**Zion does:** Screws on the antenna. Finds the screen, the USB-C port, the PRG and RST buttons and the battery. Reads the 6-digit PIN to Dad using HOLD IT. Picks a code name and a 4-letter short name (for example Lion Base, LION).

**Hands-on:** One wave: our radio wiggles 915 million times a second, so one wave is about 33 cm long. Cut a 33 cm piece of string. That’s one wave. Now measure the antenna and see how it compares.

**What's going on:** Radio waves are a kind of light we can’t see. Ours is 915 MHz: 915 million wiggles a second. Light travels about 300 million metres a second, so one wave is 300 ÷ 915 = about 0.33 m, or 33 cm. Antennas are cut to match a part of that wave (a quarter wave is about 8 cm), which is why the right antenna matters and no antenna is harmful: the power has nowhere to go and bounces back into the chip.

**Zion says to the agent:** "Read AGENTS.md. New project in projects/radio-station: a Radio Station page for our mesh radio. Step 1 only: a big title with our radio’s code name, and a logbook where I can type a radio’s name and the day I heard it. It must remember them after I close the page. Plan first."

**Proof:** He adds 2 radios (made-up names are fine today), closes the browser, opens the page again, and they’re still there.

**Stretch:** A drawing of the radio with its parts labeled (he tells the agent where each label goes).

### Tue: Who’s out there?
Read the node list: names, hops, signal numbers. Negative numbers. Add a signal ladder that sorts strongest first, with a test.

**Radio time (15 min). Say:** "Let’s see who our radio can hear. Every radio in this list is a node. Some are far away, and other radios passed their messages to us. Each pass is a hop." "This number is the signal. It’s negative, below zero. Which is stronger, minus 5 or minus 12?" "On this channel, everybody can read everything. So we read, and we don’t tell anybody who we are."

**Zion does:** Counts the nodes. For the 3 closest, reads out the name, how many hops, the SNR and the signal. Writes them on the logbook sheet. Starts the Signal Hunt sheet: today’s first reading from the kitchen table.

**Hands-on:** Number line: draw 0 to −20 on paper. Put each radio’s SNR on the line. The one closest to zero (or above it) is the strongest.

**What's going on:** “Hops” counts how many radios passed the message along to reach us; Meshtastic lets a message take 3 hops by default. SNR (signal-to-noise ratio) is how much louder the message was than the background hiss, in decibels. LoRa can still decode messages a bit below the hiss, so SNR is often negative: +5 is great, −10 is weak, and down around −15 to −20 messages start getting lost. “Signal” (RSSI) is the raw loudness and is always negative: −60 is loud, −120 is a whisper. Only radios we hear directly (0 hops) show SNR and RSSI. If the list is empty, nobody is in range yet: put the radio high in a window overnight, because some nodes only announce themselves every few hours.

**Zion says to the agent:** "Add a Signal Ladder to my Radio Station. Each radio in my logbook gets its hops and its signal number, and the ladder shows the strongest one at the top. Then write a test that checks the ladder puts −5 above −12, and 3 above −5. Plan first."

**Proof:** The test passes. Then he breaks the ladder on purpose (asks the agent to sort it backwards), the test fails, he fixes it, and it passes again.

**Stretch:** Color the ladder: green for strong, yellow for OK, red for weak. He picks the cut-off numbers.

### Wed: Secret codes
Why the public channel is public. Dad makes the Family channel and its key. Zion builds a decoder ring with a round-trip test.

**Before you start (Dad):**
1. Meshtastic app > Channels > add a Secondary channel named Family (or your choice). Let the app make a random 256-bit key. Turn position sharing ON for this channel only.
2. Share > QR code. Screenshot it into the vault (it is the key). Don’t print it for the fridge.

**Radio time (15 min). Say:** "The public channel has a key too, but everybody in the world knows it. It’s a secret that isn’t secret." "So I’m making our own family channel with a key that only our radios know. That key is like a password, so it belongs to Dad." "Let’s make a secret code on paper first. We slide every letter 3 places: A becomes D."

**Zion does:** Watches Dad make the Family channel (without seeing the key). Cuts out the decoder wheel from the printables and decodes Dad’s note: PHHW DW KRPH (meet at home).

**Hands-on:** Decoder wheel: cut out the two circles, pin them together, turn the inside one 3 letters. Encode your name, then decode Dad’s note.

**What's going on:** The paper wheel is a Caesar cipher. It has only 26 possible keys, so anyone can try them all in an afternoon. The Family channel uses AES-256 with a random 32-byte key. The number of possible keys has 78 digits: far too many to try, even for every computer on Earth working together. Same idea, much bigger key. Direct messages in Meshtastic use a different kind of key (public-key encryption), so only the person you message can read them.

**Zion says to the agent:** "Add a Decoder Ring to my Radio Station. I type a message and a secret number, and it slides every letter that many places. It can also slide them back. Then write a test: encode MEET AT HOME with 3, decode it with 3, and check it comes back the same. Plan first."

**Proof:** The round-trip test passes on 3 different messages, and the page decodes PHHW DW KRPH with key 3.

**Stretch:** A “crack it” button that tries all 26 keys and shows them, to prove why a small key is weak.

### Thu: Height wins
Finish the Signal Hunt readings and learn line of sight. Build a signal chart from his own data, with no chart libraries.

**Radio time (10 min). Say:** "Radio waves from our radio mostly go in straight lines. Walls, trees, houses and hills get in the way." "So where in our house do you think the signal is best? Let’s test it, not guess."

**Zion does:** Takes the last Signal Hunt readings. Same node each time, at 4 places: floor, table, window, and upstairs or outside. Waits for the next message from that node before reading the SNR, then writes it on the sheet. Predicts the winner first.

**Hands-on:** Flashlight test: in a dark room, shine a flashlight across the room, then put a book in the way. Radio waves at 915 MHz behave a lot like that light.

**What's going on:** At 915 MHz the signal needs a mostly clear line between the antennas. Height clears houses and trees, and it reaches over the curve of the Earth, which is why the base node goes in the attic or on the roof later. SNR only updates when a new message arrives from that node, so a reading can take a few minutes. If this afternoon is too short, finish the hunt across the day and chart tomorrow.

**Zion says to the agent:** "Add a Signal Chart to my Radio Station. I’ll tell you my 4 readings from the Signal Hunt sheet. Draw a bar for each place, with no outside code or chart libraries, and label each bar. Plan first."

**Proof:** Dad reads 3 numbers off the paper sheet and Zion points at the matching bars. The best spot is the tallest bar (closest to zero counts as best).

**Stretch:** A line on the chart where messages start getting lost (he picks it from the ladder colors).

### Fri: Show and Tell: Radio Station v1
Demo for Mom: the logbook, the ladder, the decoder and the chart. Explain a mesh in 3 sentences.

**Show and Tell:**
1. Antenna on, radio on, phone A connected. Show Mom the node list.
2. Open the Radio Station: show the logbook and the signal ladder.
3. Mom encodes a message on the paper wheel; Zion decodes it with his Decoder Ring.
4. Show the Signal Chart and say where the best spot in the house is.
5. Explain a mesh in 3 sentences, then one new word.

---

## Week R2: Radio Station v2: live (Part 2: real radio data)
- **Build:** Radio Station v2: two languages, battery math, a live feed over USB, the comms card
- **Learn:** Hardware + real code. The radio talks to his program over a USB cable. The one install this project needs waits for Dad to type “Dad says yes.”
- **Spec:** *What:* Radio Station v2: it reads the real radio over USB and shows who we can hear, plus a battery calculator and our family comms card. *Who:* Our family. *Done when:* I run one command and my page shows the same radios the phone app shows.
- **Under the hood:** This week the radio and his code meet. The radio appears on the Mac as a serial port (a name like /dev/cu.usbmodem…). Meshtastic speaks a compact binary language over that cable, and the official meshtastic Python package translates it. That package is the first outside code in his folder, which is why it waits for your yes. It goes in a virtual environment inside projects/radio-station, so nothing changes on the rest of the Mac.
- **Words:** **Firmware** (the program that lives inside the radio, its operating system) · **Protocol** (a language that machines agree to speak) · **Repeater** (a radio whose only job is to pass messages along) · **mAh** (how much energy a battery holds) · **Division** (sharing a number into equal parts, like battery into hours) · **Serial port** (the doorway a USB device uses to talk to the computer) · **Script** (a small program you run with one command) · **Traceroute** (a test that shows every radio a message passed through) · **Comms plan** (who talks to whom, when, and on what, written down before you need it)
- **Watch for:** The agent wants to install things globally (with sudo or outside his folder). No: a virtual environment inside his project, and only after “Dad says yes.” Flashing went wrong. Reflash with Erase and Install; it can’t really break from a bad flash. The comms card asks for the home address or the family key. Those get written by hand on paper, never typed into the agent.

### Mon: Two languages
The radio visits MeshCore for a day. Zion compares the two languages and builds a scorecard.

**Before you start (Dad):**
1. First: make sure the Family channel QR screenshot is safe in the vault. Flashing a new firmware wipes the radio’s settings.
2. Chrome on the Mac > flasher.meshcore.io > choose “Heltec v4” (not the R8 or the Expansion Kit entries) > role Companion (Bluetooth) > latest stable > flash. Bootloader mode if asked: hold PRG, tap RST, let go of PRG.
3. Install the MeshCore app on phone A (or your phone if it won’t install on Android 10). Connect over Bluetooth, set a name (the code name again), and choose the US radio settings in the app.

**Radio time (15 min). Say:** "Today our radio learns a second language, MeshCore. Meshtastic radios and MeshCore radios can’t understand each other, even though they’re the same kind of radio." "Let’s see who speaks MeshCore around here. Then you decide which language is better for our family, and you have to give reasons."

**Zion does:** Watches the flash. Looks for MeshCore radios (contacts and adverts) in the app. Fills in the scorecard sheet: how many radios we heard in each language, how easy the app was, and whether our radio passes messages along.

**What's going on:** Meshtastic is simple: every radio repeats what it hears (a flood), up to 3 hops. MeshCore is smarter about routes: it learns paths and can go much further, but handheld radios (companions) don’t pass messages along; only repeaters do. So MeshCore shines where people have already put up repeaters, and Meshtastic shines when it’s just a few family radios. Same board, different firmware, and they can’t talk to each other. Today he finds out which one is busier around us.

**Zion says to the agent:** "Add a Two Languages page to my Radio Station: a scorecard for Meshtastic vs MeshCore. Rows: radios we heard, how easy the app was, does my radio pass messages along, can it talk to the other language, which one our family uses. I’ll tell you my stars and notes for each one. Then show the winner and my 2 reasons. Plan first."

**Proof:** The scorecard has his real observations from today (not made up), a winner, and 2 reasons he can say out loud.

**Stretch:** A “when would MeshCore win?” box with one idea.

### Tue: Back home + power math
Flash back to Meshtastic and restore the family channel. Battery math with division; build a battery calculator with a test.

**Before you start (Dad):**
1. flasher.meshtastic.org > Heltec WiFi LoRa 32 V4 > stable > Flash > Erase and Install.
2. Pair phone A again. Region US, LONG_FAST, CLIENT, the code name. Scan the Family QR from the vault so the family channel comes back. MQTT off, position off on the public channel.

**Radio time (15 min). Say:** "Welcome home, radio. It forgot everything, so we’re giving it back its settings. That’s why we saved them first." "Our battery holds 3000 milliamp-hours. If the radio uses 100 every hour, how many hours does it last? That’s a division problem."

**Zion does:** Checks that the Family channel is back. Reads the battery percent off the screen or the app and writes it on the battery log (he’ll check it again tonight). Does 3000 ÷ 100 in his head (left to right: 30).

**Hands-on:** Battery log: write the battery percent now and again at bedtime. How many percent per hour did it use?

**What's going on:** mAh (milliamp-hours) is how much charge a battery holds. Hours = capacity ÷ how fast you use it. The radio’s real use changes with the screen, Bluetooth and how often it transmits, so his battery log beats any guess. The 10000 mAh power bank can refill the 3000 mAh battery about 2 to 3 times, not 3.3, because some energy turns into heat on the way.

**Zion says to the agent:** "Add a Battery Calculator to my Radio Station. I type the battery size in mAh and how many mA the radio uses, and it tells me how many hours it lasts. Then write a test: 3000 mAh at 100 mA must say 30 hours. Plan first."

**Proof:** The test passes, and the calculator gives a sensible answer for his real battery-log numbers (checked with Dad).

**Stretch:** A power bank row: how many refills from a 10000 mAh bank, counting some energy lost as heat.

### Wed: Live wire
Plug the radio into his Mac. With Dad’s yes, the agent installs the meshtastic package in his project and writes a script that fills his logbook from the real radio.

**Before you start (Dad):**
1. Antenna on. Disconnect phone A’s Bluetooth from the radio so the Mac has it to itself. Plug the radio into his Mac with the USB-C data cable.
2. Read the install request with him before you type “Dad says yes”: it should be a virtual environment inside projects/radio-station and the package named meshtastic. Nothing global, no sudo.

**Radio time (10 min). Say:** "Until now you were the agent’s eyes. Today we connect the radio to the computer with a cable, so your program can read it." "To understand the radio, the agent needs a translator program from the people who made Meshtastic. That’s an install, so what’s the rule?"

**Zion does:** Plugs in the cable (antenna already on). Answers the rule: installs wait for “Dad says yes.” Reads the install approval out loud before Dad types it.

**What's going on:** The radio shows up as a serial port. Meshtastic sends its data over it as protobufs (a compact binary format), and the meshtastic Python package decodes them. “meshtastic --info” shows the radio’s settings; “meshtastic --nodes” prints the node list. A short script can save that list as data for his page. If the page can’t load the saved file when it’s opened by double-clicking, that’s the browser’s safety rule for local files; the fix is to save it as a small .js file the page includes.

**Zion says to the agent:** "My radio is plugged in by USB. Plan a script called get-radios that reads the radio’s node list and saves it so my Radio Station page can show it. Use a virtual environment inside projects/radio-station, and wait for Dad to say yes before you install anything. The script only reads, it never changes the radio. Plan first."

**Proof:** He runs get-radios, refreshes the page, and the list matches the phone app’s node list (within a node or two, because the list keeps changing).

**Stretch:** Show when each radio was last heard, like “5 minutes ago.”

**Commands:** `python3 -m venv .venv` (a private toolbox inside my project) · `source .venv/bin/activate` (open my toolbox) · `pip install meshtastic` (the translator (after Dad says yes)) · `meshtastic --info` (ask the radio about itself) · `meshtastic --nodes` (who can my radio hear?)

### Thu: Go-bag day
Copy the off-grid kit onto the 64GB card (storage math). Build the family comms card, with no address or keys typed anywhere.

**Before you start (Dad):**
1. Put the SanDisk card in its adapter and into the Mac (or a USB card reader). Run the kit’s copy-to-sd.sh (Prepper kit folder). It copies the phone kit, the offline library and the radio guide to the card.
2. When it’s done, eject the card and put it in the go-bag.

**Radio time (15 min). Say:** "This little card holds 64 gigabytes. Our whole off-grid kit (the apps, the medical books and the radio guide) is about 2 gigabytes. How many kits fit on the card?" "If the internet goes down, this card can rebuild every phone. That’s why it lives in the go-bag."

**Zion does:** Puts the card in the adapter. Works out about how many kits fit (64 ÷ 2 = 32). Watches the copy finish and puts the card in the go-bag. Then decides the comms card lines: check-in times, our channel name, the radios’ code names, and the backups.

**What's going on:** The kit is about 1.8 GB, so the card holds it about 35 times over: plenty of room to add maps later. A comms plan is decided before you need it: when everyone checks in (for example the top of every hour during an outage), on which channel, and what to do if the radio fails (walkie-talkie phone C, then the meeting place). The meeting place and the address get written by hand on the printed card. They never go into the agent, the app or git.

**Zion says to the agent:** "Add a Family Comms Card to my Radio Station that prints on one page. It has: our check-in times, our channel name, our radios’ code names, what to do if the radio doesn’t work, and blank lines for the meeting place and phone numbers that we write by hand. Don’t put any address, key or password in it. Plan first."

**Proof:** It prints on one page, Mom can read it, and Dad searches the project folder: no address, key or password anywhere.

**Stretch:** A tiny wallet-size version.

### Fri: Radio Drill + Show and Tell
Zion runs the Radio Check by himself, then demos Radio Station v2 for Mom and earns the Radio Scout badge.

**Radio Check (Zion runs it):**
1. Antenna on? Battery percent? (Write it on the battery log.)
2. Run get-radios. How many radios can we hear right now?
3. Phone A: tap the nearest node, then Traceroute. Read out how many hops there and back. (That proves our radio really talks, both ways.)
4. Send a test on the Family channel. A check mark means a nearby radio passed it along.
5. Read the comms card out loud to Mom.

**Show and Tell:**
1. Show the live node list on the Radio Station page.
2. Show the Two Languages scorecard and defend the winner.
3. Battery Calculator: how long does our radio last on one charge?
4. The comms card: where it lives and when we use it.
5. One new word, and what you’d build next for the radio.

---

## Radio Scout badge
- [ ] Antenna first, every time, without a reminder
- [ ] Names 4 parts of the radio and what each one does
- [ ] Explains a mesh in 3 sentences
- [ ] Reads a signal number and says if it’s strong or weak
- [ ] Encodes and decodes a secret message
- [ ] Explains why the family key belongs to Dad
- [ ] Tells Meshtastic and MeshCore apart
- [ ] Works out battery hours with division
- [ ] Runs his own program that talks to the radio
- [ ] Runs the Friday Radio Check by himself

## Sources
- Heltec WiFi LoRa 32 V4: https://heltec.org/product/wifi-lora-32-v4 and the Heltec flashing guides (Meshtastic: https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4/meshtastic/flashing , MeshCore: https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4/meshcore)
- Meshtastic web flasher: https://flasher.meshtastic.org · MeshCore web flasher: https://flasher.meshcore.io
- Antenna-first warning: https://nodakmesh.org/setup/heltec-v4
- Meshtastic Python CLI: https://meshtastic.org/docs/software/python/cli/
