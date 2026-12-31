/* Build Lab 01: Mesh Tactic (Off-Grid Radio). Two full build sessions (about an hour each). The radio IS the build that day.
   Hardware: Heltec WiFi LoRa 32 V4 (case + 3000 mAh battery), runs Meshtastic or MeshCore; phone A; 64GB SanDisk card.
   The AI helper (Claude Code or Codex in ~/zion-builds/projects/radio-lab) is the guide: it walks them through each tool,
   explains every step and error, and makes the logbook and comms card. "hood" = what's really going on, for Dad. */
var ZyRadio = {
  title: "Build Lab 01: Mesh Tactic (Off-Grid Radio)",
  short: "Mesh Tactic",
  folder: "projects/radio-lab",
  when: "Two build sessions, about an hour each. Each one is that day\u2019s whole build block. Start this week: Day 1 on Thu Dec 31 or Sat Jan 2, Day 2 the next day you can. Its home in the term is Week 1 (Jan 4 to 8). Weekend build time is optional in the plan, so a weekend session doesn\u2019t push anything back.",
  challenge: "Get our family\u2019s off-grid radio working, from the box to the go-bag, in two days. This time the AI helper isn\u2019t the thing we build. It\u2019s our guide while we use real tools: the web flasher, the Meshtastic app, the Terminal and an SD card. It can\u2019t see the radio, so Zion is its eyes.",
  win: [
    "Day 1: the radio runs Meshtastic, phone A shows it with its code name, the Family channel exists, and the logbook says who we heard (even if it\u2019s nobody yet).",
    "Day 2: the SD card says DONE and goes in the go-bag, the comms card is printed, we know how many hours the radio lasts, and Zion runs the Radio Check by himself."
  ],
  helper: "You are our radio guide for Build Lab 01. Zion (6) and Dad are setting up a Heltec WiFi LoRa 32 V4 radio with Meshtastic for our family\u2019s off-grid kit. Work in projects/radio-lab. Rules: one step at a time, then wait for us to say done. Explain each step in kid words, and add a \u201cFor Dad:\u201d line when something new comes up. You can\u2019t see the radio or the phone, so ask Zion to read the screen to you and never pretend you checked it. Remind us: antenna first, before any power or cable. Never ask for or write down a channel key, QR code, address or password. Don\u2019t install anything unless Dad types \u201cDad says yes.\u201d Start by making projects/radio-lab/LOGBOOK.md with today\u2019s spec, then ask what step we\u2019re on.",
  hood: "The Heltec V4 is a tiny computer (an ESP32-S3 chip with Wi-Fi and Bluetooth) joined to a LoRa radio chip (the SX1262). LoRa means Long Range: short text messages over a few kilometres, more with height, using very little power and no cell towers or internet. Meshtastic and MeshCore are two different firmwares (the radio\u2019s operating system) for the same board, like two languages. Radios speaking the same one pass each other\u2019s messages along, and that\u2019s the mesh. The family plan runs on Meshtastic. Your phone talks to the radio over Bluetooth, and the radio does the long-distance part.",
  kit: [
    "The Heltec V4 in its case with the 3000 mAh battery, and its LoRa antenna",
    "A USB-C data cable (not a charge-only one)",
    "Phone A (the Pdfbenli) with the Meshtastic app. If phone A isn\u2019t set up yet, use your phone for today and move the radio to phone A later.",
    "His Mac with Chrome (for the web flasher) and Claude Code or Codex open in ~/zion-builds",
    "Day 2: the 64GB SanDisk card in its adapter, and a Miady power bank",
    "Build Lab 01 printables: safety poster, logbook + signal hunt, decoder wheel, comms cards, Radio Check + badge"
  ],
  safety: [
    "Antenna first. Screw the antenna on before the battery, the USB cable or the power switch. A LoRa radio that transmits with no antenna can damage itself.",
    "Dad does the battery. Never bend, poke or squash the flat battery, and charge it only where an adult can see it.",
    "Strangers can read the public channel. Never send your name, age, address, school or where you are.",
    "Position (GPS) sharing stays off on the public channel.",
    "The Family channel key is a password. It belongs to Dad, like every key in the Builder\u2019s Code. Its QR code goes in the vault, not on the fridge.",
    "No ham (licensed) mode. Meshtastic on 915 MHz needs no license in the US. Ham mode does, and it turns encryption off."
  ],
  words: [["Radio wave", "invisible light that carries a message through the air"], ["Antenna", "the part that sends and catches the waves"], ["Firmware", "the program that lives inside the radio, its operating system"], ["Node", "one radio in the mesh"], ["Mesh", "radios passing messages along, like kids passing a note down a row"], ["Hop", "one pass from one radio to the next"], ["Signal (SNR)", "how much louder a message is than the background hiss"], ["Encryption", "scrambling a message so only people with the key can read it"], ["Key", "the secret that locks and unlocks a message"], ["mAh", "how much energy a battery holds"], ["Traceroute", "a test that shows every radio a message passed through"], ["Comms plan", "who talks to whom, when, and on what, decided before you need it"]],
  badge: [
    "Antenna first, every time, without a reminder",
    "Names 4 parts of the radio and what each one does",
    "Explains a mesh in 3 sentences",
    "Reads a signal number and says if it\u2019s strong or weak",
    "Decodes a secret message and explains why the family key belongs to Dad",
    "Works out battery hours with division",
    "Knows what\u2019s on the go-bag SD card and why",
    "Runs the Radio Check by himself"
  ],
  blocked: [
    "The flasher can\u2019t find the radio: try another cable (most problems are charge-only cables), then bootloader mode: hold PRG, tap RST, let go of PRG.",
    "Phone won\u2019t pair: forget the radio in the phone\u2019s Bluetooth settings, restart the radio, pair again from inside the Meshtastic app.",
    "Node list is empty: that\u2019s a real result, not a bug. Put the radio high in a window overnight; some radios only announce themselves every few hours.",
    "Out of time: stop after pairing and settings. That still counts. Finish the channel and the signal hunt next session.",
    "Stuck on an error: Zion reads it to the AI helper word for word and asks what it means in kid words."
  ],
  bonus: [
    ["Two languages (MeshCore)", "Save the Family QR, flash MeshCore Companion (Bluetooth) from flasher.meshcore.io (\u201cHeltec v4\u201d), look for MeshCore radios, fill in the Two Languages scorecard, then flash back to Meshtastic and rescan the Family QR."],
    ["Live wire", "Plug the radio into his Mac. After \u201cDad says yes\u201d, the agent installs the meshtastic Python package in a .venv inside projects/radio-lab and writes a read-only script that lists the radios we hear. Proof: it matches the phone app."],
    ["Radio Station page", "He tells the agent to build a page from his logbook: a signal ladder (strongest first) and a chart of his signal hunt, with no outside code."],
    ["Base node", "When B and C get radios, this one goes high in the attic as the base node (role CLIENT_BASE), and the range walk becomes possible."]
  ],
  days: [
    { title: "Radio online", sub: "From the box to a working family radio", mins: "about 60 min",
      spec: ["Our family\u2019s off-grid radio.", "Our family, for when the phones and internet are down.", "Phone A shows our radio with its code name, our Family channel is set up, and our logbook says who we heard."],
      steps: [
        { id: "setup", title: "Before the clock", mins: "you, 10 min", dad: [
            "Charge the radio over USB-C with the antenna already on.",
            "Mac: Chrome open, the USB-C data cable ready. Phone A: Meshtastic app installed (or your phone for today).",
            "Terminal: cd ~/zion-builds, then mkdir -p projects/radio-lab, then start claude (or codex). Paste the Radio Guide prompt from this page.",
            "Print the safety poster, the node logbook and the signal hunt sheet. Have the decoder wheel cut out if you want the Family channel step to be hands-on."],
          hood: "The AI helper is the guide today, not the product. It walks you through the flasher and the app, explains every step to both of you, and writes the logbook. You run the parts that can go wrong: the battery, the flash, the family key." },
        { id: "spec", title: "Say it", mins: "0 to 5", say: ["Today we\u2019re building something real for our family: a radio that works when the phones and internet don\u2019t. What are we making? Who is it for? How will we know it works?"], zion: "Says the 3-line spec. Then tells the AI helper: \u201cHere\u2019s our spec. Write it at the top of LOGBOOK.md.\u201d", spec: true, kid: "Say it" },
        { id: "meet", title: "Meet the radio", mins: "5 to 12", say: ["Rule number one, forever: antenna first. Can you screw it on?", "Find these parts: the screen, the USB-C port, the PRG button, the RST button and the battery. What do you think each one does?"], zion: "Screws on the antenna. Finds and names the parts. Asks the AI helper: \u201cWhat does PRG mean, and why does a radio need an antenna?\u201d",
          activity: "One wave: our radio wiggles 915 million times a second, so one wave is about 33 cm long. Cut a 33 cm piece of string, then hold it next to the antenna.",
          hood: "Radio waves are light we can\u2019t see. 915 MHz is 915 million wiggles a second; light travels about 300 million metres a second, so one wave is 300 \u00f7 915 = about 33 cm. Antennas are cut to match part of that wave. With no antenna the power has nowhere to go and bounces back into the chip, which is why antenna-first matters.", kid: "Antenna first!" },
        { id: "flash", title: "Put Meshtastic on it", mins: "12 to 25", dad: [
            "Chrome > flasher.meshtastic.org. Plug the radio into the Mac with the data cable.",
            "Select Target Device > Heltec > WiFi LoRa 32 V4. Keep the stable firmware it suggests.",
            "Click Flash > Erase and Install. If it asks for bootloader mode, hand it to Zion: hold PRG, tap RST, let go of PRG.",
            "If the screen already shows a Meshtastic version, you can update instead of erase. Either is fine today."],
          say: ["Firmware is the radio\u2019s brain program. We\u2019re giving it the Meshtastic brain so it can talk to other Meshtastic radios.", "When I say go: hold PRG, tap RST, let go of PRG."], zion: "Presses PRG and RST when Dad says go. Watches the progress bar. Asks the AI helper: \u201cWhat does Erase and Install do?\u201d", hood: "The web flasher talks to the board over USB right from Chrome, with no driver needed on a Mac. Erase and Install wipes old settings and writes fresh firmware. A failed flash isn\u2019t fatal: run it again in bootloader mode.", kid: "Flashing..." },
        { id: "pair", title: "Pair it and set it up", mins: "25 to 35", say: ["Read me the 6 numbers on its screen. Hold them on your fingers while I type.", "Our radio needs a code name, not your real name, because strangers can read it. What should it be? You get 4 letters for the short name."],
          zion: "Reads the 6-digit PIN using HOLD IT. Picks a code name and a short name (for example Lion Base, LION). Reads each setting back to Dad as he ticks it.",
          dad: ["Meshtastic app > + > Bluetooth > pick the radio > type the PIN from its screen."],
          checks: ["LoRa > Region = US (it won\u2019t transmit until this is set)", "Modem preset = LONG_FAST", "Device role = CLIENT", "User: long name and short name = his code name", "MQTT = off", "Position sharing off on the Primary (public) channel"],
          hood: "Region tells the radio which frequencies are legal here (902 to 928 MHz in the US). LONG_FAST is the US default, so you can hear and be relayed by most public nodes. CLIENT means it passes messages along for others too. MQTT is an internet bridge you don\u2019t need off-grid.", kid: "Read me the 6 numbers" },
        { id: "family", title: "Our secret channel", mins: "35 to 42", dad: ["Channels > add a Secondary channel named Family. Let the app make a random 256-bit key. Position sharing on for this channel only.", "Share > QR code. Screenshot it into the vault. That QR is the key."],
          say: ["The public channel has a key too, but everybody in the world knows it. So we\u2019re making our own channel with a key only our radios know. That key is like a password, so it belongs to Dad.", "Here\u2019s a secret code on paper. Every letter slid 3 places. Can you crack it?"],
          zion: "Watches Dad make the channel (without seeing the key). Decodes PHHW DW KRPH on the decoder wheel (key 3: meet at home).",
          hood: "The paper wheel is a Caesar cipher: only 26 keys, so anyone can try them all. The Family channel uses AES-256 with a random 32-byte key; the number of possible keys has 78 digits, far too many to try. Same idea, much bigger key. Every family radio needs the exact same key, which is why the QR lives in the vault.", kid: "PHHW DW KRPH" },
        { id: "hunt", title: "Who\u2019s out there?", mins: "42 to 55", say: ["Every radio in this list is a node. Some are far away, and other radios passed their messages to us. Each pass is a hop.", "This signal number is negative. Which is stronger, minus 5 or minus 12?", "Radio waves mostly go in straight lines. Where in our house do you think it\u2019s best? Guess first, then we test."],
          zion: "Counts the nodes and writes the 3 closest in the logbook (name, hops, SNR). Guesses the best spot, then moves the radio to a window or upstairs and reads the SNR again for the same node. Tells the AI helper the numbers and asks it to add them to LOGBOOK.md.",
          activity: "Number line: draw 0 to \u221220. Put each SNR on it. Closest to zero (or above) is strongest.",
          hood: "Hops counts how many radios passed the message (3 by default). SNR is how much louder the message was than the hiss: +5 is great, \u221210 is weak, around \u221215 to \u221220 messages get lost. Only radios heard directly (0 hops) show SNR. It updates only when a new message arrives, so a reading can take a few minutes. Height wins at 915 MHz, which is why the base node goes in the attic later. An empty list is a real result: leave it high overnight.",
          watch: ["He thinks \u221212 beats \u22125. The number line fixes it.", "He wants to say hi on the public channel. Read only, and never his name."], kid: "Who\u2019s out there?" },
        { id: "log", title: "Logbook + save", mins: "55 to 60", type: "log", say: ["What did we build today, and how do we know it works?"], zion: "Tells the AI helper what to write in LOGBOOK.md: what we built, proof, one real reading, one new word. Then: \u201cSave it with the message: ...\u201d", hood: "Leave the radio charged and high in a window tonight. Tomorrow\u2019s first step checks what it heard overnight.", kid: "What did we build?" }
      ] },
    { title: "Go-bag ready", sub: "SD card kit, battery math, comms card, Radio Check", mins: "about 60 min",
      spec: ["A go-bag radio kit: the radio, a backup SD card and our comms card.", "Our family, for an emergency.", "The SD card says DONE, our comms card is printed, we know how many hours the radio lasts, and I run the Radio Check by myself."],
      steps: [
        { id: "setup", title: "Before the clock", mins: "you, 5 min", dad: [
            "SanDisk card into its adapter, then into the Mac (or a USB card reader).",
            "Decide privately where the family meeting place is. It gets written on the card by hand, never typed.",
            "Start the AI helper again in ~/zion-builds (it reads LOGBOOK.md to see where you left off). Print the comms cards and the Radio Check + badge page."],
          hood: "Today the build is the go-bag: a backup that can rebuild every phone with no internet, a plan everyone knows, and a kid who can run the radio check himself." },
        { id: "spec", title: "Say it", mins: "0 to 5", say: ["Yesterday the radio came online. Today we make it ready for an emergency. What are we making? Who is it for? How will we know it works?"], zion: "Says the spec. Tells the AI helper to add Day 2 to LOGBOOK.md.", spec: true, kid: "Say it" },
        { id: "overnight", title: "What did it hear overnight?", mins: "5 to 10", say: ["Our radio listened all night. Any new nodes? And how much battery did it use?"], zion: "Reads the node count and the battery percent, and compares them with last night. Writes both in the logbook.", hood: "Some nodes only announce themselves every few hours, so the overnight list is usually longer. The battery drop since last night is real data for the battery math next.", kid: "Who did we hear?" },
        { id: "sd", title: "The go-bag SD card", mins: "10 to 22", dad: ["In a new Terminal window, run: bash ~/.aside/u/0/sessions/2026-12-23_SZqn3kPusOsfWFAo/artifacts/Phone-Kit-Files/copy-to-sd.sh", "It finds the card, checks the space, copies the kit (apps, offline medical, water and food library, radio guide) to Prepper-Kit on the card, and checks every file. Wait for DONE, then eject the card in Finder."],
          say: ["This little card holds 64 gigabytes. Our whole off-grid kit is about 2 gigabytes. How many kits fit on the card?", "If the internet goes down, this card can rebuild every phone. That\u2019s why it lives in the go-bag."],
          zion: "Works out 64 \u00f7 2 = 32 in his head. Watches for DONE. Puts the card in the go-bag. Asks the AI helper: \u201cWhat is a gigabyte?\u201d",
          hood: "The kit is about 1.8 GB, so it fits about 35 times. The script runs outside his folder, so you run it, not the agent (his agent rules keep it inside ~/zion-builds).", kid: "64 \u00f7 2 = ?" },
        { id: "battery", title: "Battery math", mins: "22 to 30", say: ["Our battery holds 3000 milliamp-hours. If the radio uses 100 every hour, how many hours does it last?", "Now our real number: how many percent did it use overnight?"],
          zion: "Does 3000 \u00f7 100 = 30 left to right. Works out percent per hour from the overnight drop, then asks the AI helper to check his math and put it in the logbook.",
          hood: "mAh is how much charge a battery holds. Hours = capacity \u00f7 how fast you use it. Real use changes with the screen, Bluetooth and how often it transmits, so his overnight number beats any guess. The 10000 mAh power bank refills the radio about 2 to 3 times, not 3.3, because some energy turns into heat.", kid: "3000 \u00f7 100 = ?" },
        { id: "comms", title: "Our comms card", mins: "30 to 45", say: ["A comms plan is decided before you need it. When do we check in? On which channel? What if the radio doesn\u2019t work?"],
          zion: "Decides the lines and tells the AI helper to build it.",
          agent: "Make comms-card.html in projects/radio-lab. One printed page, big text. It has: our check-in times, our channel name, our radios\u2019 code names, what to do if the radio doesn\u2019t work (walkie-talkie phone C, then the meeting place), and blank lines for the meeting place and phone numbers that we write by hand. No address, key or password anywhere. Plan first.",
          checks: ["It prints on one page", "Mom can read it", "No address, key or password in the folder (Dad checks)", "Meeting place and numbers written by hand, then the card goes in the go-bag"],
          hood: "Check-ins at fixed times (for example the top of every hour during an outage) save battery, because nobody has to listen all the time. The address and meeting place stay off the computer: the card is paper only.", kid: "When do we check in?" },
        { id: "drill", title: "Radio Check (he runs it)", mins: "45 to 55", say: ["You\u2019re the radio operator now. Run the Radio Check. I only help if you ask."],
          checks: ["Antenna on? Battery percent? (Write it down.)", "How many radios can we hear right now?", "Tap the nearest node, then Traceroute. How many hops there and back?", "Send a test message on the Family channel.", "Read the comms card out loud."],
          hood: "A traceroute goes out to another radio and comes back listing every radio that passed it along, so it proves two-way contact without chatting to strangers. With only one family radio, the Family test message has nobody to answer yet; it gets an answer once B and C have radios. No node answers the traceroute? Note it and try again with the radio higher.", kid: "Radio Check" },
        { id: "badge", title: "Show and Tell + badge", mins: "55 to 60", type: "badge", say: ["Show Mom our go-bag radio kit. Start with your spec, then prove each part works."], zion: "Demos the radio, the SD card, the battery math and the comms card for Mom. Explains a mesh in 3 sentences.", kid: "Radio Scout" }
      ] }
  ]
};
if (typeof window !== "undefined") window.ZyRadio = ZyRadio;
