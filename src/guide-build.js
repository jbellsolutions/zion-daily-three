/* AI Agent Lab: Dad’s guide to the Agent Build days, Weeks 0 to 12 (space and Minecraft missions). Zion talks to the agent, Dad sits next to him and runs the session.
   Hardware Lab days (radio, servers) live in guide-radio.js and guide-servers.js. "hood" = what is really happening, so Dad can explain it. */
var ZyBuild = {
 "loop": [
  [
   "Dream it",
   "Pick the idea."
  ],
  [
   "Say it",
   "3 lines: What are we making? Who is it for? How will we know it works?"
  ],
  [
   "Plan it",
   "The agent plans first. Read it together, change one thing, then say go."
  ],
  [
   "Build it",
   "One small step at a time."
  ],
  [
   "Prove it",
   "Run it, click it, test it. Done means something you can see."
  ],
  [
   "Save it",
   "A git commit, with a message Zion says."
  ],
  [
   "Ship it",
   "Show someone. Put it online when it’s ready."
  ],
  [
   "Teach it",
   "Zion explains what he built and one new word."
  ]
 ],
 "code": [
  "Say exactly what you want and how you’ll know it’s done.",
  "Plan before you build.",
  "One thing at a time.",
  "Don’t trust \"done.\" Make it prove it.",
  "Save often.",
  "Read before you press yes.",
  "Passwords and keys belong to Dad. Never type them, never paste them.",
  "Stuck? Give the agent the exact error and ask what it means.",
  "If you can’t explain it, you don’t own it yet."
 ],
 "questions": [
  "What are we making?",
  "How will we know it works?",
  "What is it about to do?",
  "Show me."
 ],
 "stepIn": [
  "Anything asking for a login, password, key or payment.",
  "Anything touching files outside his folder.",
  "Installs or downloads (the agent waits for you to type \"Dad says yes\").",
  "Tears. End on a small win and stop."
 ],
 "session": [
  [
   "0 to 5",
   "Dream and Say: he says the 3-line spec (on Mondays he writes it)."
  ],
  [
   "5 to 12",
   "Plan: the agent plans, you read it together, he changes one thing."
  ],
  [
   "12 to 47",
   "Build and Prove: one step, then proof, then the next step."
  ],
  [
   "47 to 55",
   "Save (a commit in his words) and the logbook."
  ],
  [
   "55 to 60",
   "Teach: a 1-minute demo for you (or Mom)."
  ]
 ],
 "approvals": [
  "When the agent asks permission, stop. Zion reads the request out loud.",
  "Ask: \"What is it about to do? Is that OK?\"",
  "He decides yes or no. You can veto. Never use bypass mode with him."
 ],
 "stuck": [
  "Copy the exact error and say: \"This is the error. What does it mean, in kid words? What’s your guess about why?\"",
  "Make the step smaller: \"Just do the first part.\"",
  "Ask the agent to show proof: \"Open it so I can see it.\"",
  "Still stuck after 10 minutes? Save what works, write the problem in the logbook, and stop on a win."
 ],
 "dayFocus": [
  "Monday: new mission. Dream it and say it: he writes the 3-line spec.",
  "Tuesday: plan it, then build step 1.",
  "Wednesday: build, then prove it.",
  "Thursday: polish, save, and get it ready to ship.",
  "Friday: Show and Tell for Mom and Dad, then the logbook."
 ],
 "weeks": [
  {
   "w": 0,
   "title": "Hello, Agent",
   "project": "All About Zion mission page (space or Minecraft style)",
   "folder": "projects/about-me",
   "learn": "Open Terminal, go to your folder, start the agent, and read approvals before saying yes.",
   "hood": "Claude Code and Codex are programs that run in the Terminal. When you start one inside a folder, it can read the files there, write new ones and run commands, but in default mode it asks before it changes anything. Each approval is a decision, and that’s the lesson: Zion reads what it wants to do and decides. A web page is just a text file (index.html) that the browser draws.",
   "dadDoes": [
    "Before the first session: install Claude Code and Codex on his Mac and sign in with your accounts (Anthropic requires users to be 18+, so it’s your account and you’re in the room).",
    "Copy the starter kit to ~/zion-builds and save the first commit (see DAD-SETUP.md).",
    "Leave the agent in default mode. Never bypass mode."
   ],
   "commands": [
    [
     "cd ~/zion-builds",
     "go to my folder"
    ],
    [
     "ls",
     "what’s in here?"
    ],
    [
     "claude  (or codex)",
     "start my agent"
    ],
    [
     "open projects/about-me/index.html",
     "open my page in the browser"
    ]
   ],
   "spec": [
    "A web page all about me, like an astronaut’s mission profile (or a Minecraft-style page, my pick).",
    "My family.",
    "It opens and shows a big title, my 3 favorite things, and a button that changes the colors."
   ],
   "say": "Read AGENTS.md. Then help me make a web page all about me in projects/about-me. Plan first.",
   "proof": "Double-click index.html: the page opens and the button works.",
   "stretch": "A countdown to my birthday, like a rocket launch countdown.",
   "words": [
    [
     "Terminal",
     "a window where you type commands to the computer"
    ],
    [
     "Folder",
     "a box that holds files"
    ],
    [
     "Agent",
     "an AI helper that can use the computer for you, when you say yes"
    ]
   ],
   "watch": [
    "He presses yes without reading. Make reading out loud the rule from day one.",
    "Long agent replies. Ask the agent for 3 short sentences."
   ],
   "days": [
    "Dad setup (20 min), then 3 Terminal moves: cd, ls, and starting the agent.",
    "Spec and plan: he says the 3 lines, the agent plans, he says go.",
    "Build and prove: open the page, click the button.",
    "Show and Tell + his first logbook entry."
   ]
  },
  {
   "w": 1,
   "title": "Say It Clearly",
   "project": "Asteroid Math v1",
   "folder": "projects/asteroid-math",
   "learn": "A clear spec gets you what you want. A fuzzy one gets you a guess.",
   "hood": "The agent can’t read his mind. It turns his words into a plan, and wherever the words are vague it guesses. A spec is a contract: what, who, and \"done when.\" The \"done when\" line matters most, because it’s how you both check the work. The score in the game is a variable: a named box that holds a number and changes. Asteroid Math is the term’s main game: it grows every few weeks (levels, tests, save points, a skill, then the internet).",
   "commands": [
    [
     "claude",
     "start the agent in ~/zion-builds"
    ],
    [
     "open projects/asteroid-math/index.html",
     "play the game"
    ]
   ],
   "spec": [
    "A space game: 10 addition problems come at my ship like asteroids, one at a time, with a timer. A right answer blasts the asteroid.",
    "Me and kids like me.",
    "I can play 10 problems and it shows my score and my time."
   ],
   "say": "New project: projects/asteroid-math. My spec is: ... Plan it first, then build step 1 only.",
   "proof": "You play it, get one wrong on purpose, and the score is still right (that asteroid doesn’t blow up).",
   "stretch": "A \"spell hint\" button that shows the left-to-right steps, like a targeting computer.",
   "words": [
    [
     "Spec",
     "a short description of what you want and how you’ll know it works"
    ],
    [
     "Variable",
     "a named box that holds a value, like a score"
    ],
    [
     "Bug",
     "something that doesn’t work the way you wanted"
    ]
   ],
   "watch": [
    "He describes how instead of what (\"use JavaScript\"). Bring him back to what and done when.",
    "The agent builds everything at once. Say: \"Only step 1.\""
   ],
   "days": [
    "Spec day: he writes the 3 lines on paper first, then says them to the agent.",
    "Plan, then build step 1 (one asteroid with one problem).",
    "Build the timer and score. Prove it: play 10 problems.",
    "Your wrong-on-purpose test, then polish. Save it.",
    "Show and Tell: Mom plays Asteroid Math."
   ]
  },
  {
   "w": 2,
   "title": "Plan First",
   "project": "Asteroid Math v2 (planet levels)",
   "folder": "projects/asteroid-math",
   "learn": "Plan mode. Read the plan, change one thing, then approve.",
   "hood": "In plan mode the agent can read and think but can’t change files. It writes a plan and waits. Changing a plan costs nothing; changing code costs time. In Claude Code, Shift+Tab cycles the modes (default, accept edits, plan). Codex has a similar ask-first approach. A function is a named set of steps that does one job, like a command block in Minecraft.",
   "commands": [
    [
     "Shift+Tab",
     "switch Claude Code into plan mode"
    ],
    [
     "Esc",
     "stop the agent if it goes the wrong way"
    ]
   ],
   "spec": [
    "3 planet levels in Asteroid Math: the Moon (adding), Mars (subtracting) and Jupiter (100 minus).",
    "Me.",
    "Each planet works when Dad plays it."
   ],
   "say": "Plan mode. I want 3 planet levels: the Moon is adding, Mars is subtracting, Jupiter is 100 minus. Show me the plan. Don’t build yet.",
   "proof": "Each planet level works when you play it.",
   "rule": "Zion changes at least one thing in the plan before he says go.",
   "words": [
    [
     "Plan mode",
     "the agent thinks and plans but can’t change anything yet"
    ],
    [
     "Function",
     "a named set of steps that does one job, like a command block"
    ],
    [
     "Level",
     "a part of the game with its own rules"
    ]
   ],
   "watch": [
    "He approves the plan without reading it. Ask him to read step 3 out loud and explain it.",
    "Plans with jargon. Tell the agent: \"Plan in kid words, 5 steps max.\""
   ],
   "days": [
    "Spec: the 3 planets. He decides what each planet asks and what it looks like.",
    "Plan mode: read the plan together, he changes one thing, then go.",
    "Build the planets one at a time, proving each.",
    "Fly all 3 planets. Fix anything. Save.",
    "Show and Tell: the plan he changed, and the 3 planets."
   ]
  },
  {
   "w": 3,
   "title": "Prove It",
   "project": "A test for the answer checker (the ship’s computer)",
   "folder": "projects/asteroid-math",
   "learn": "A test is a robot that checks your work every time.",
   "hood": "A test is a tiny program that checks another program: it feeds in known problems (47 + 35) and checks the answer (82). If the code changes later and breaks something, the test fails and tells you. Breaking the checker on purpose proves the test can actually catch bugs. Professional software is held together by tests like this.",
   "commands": [
    [
     "(the one command the agent shows him)",
     "run the tests and read PASS or FAIL"
    ]
   ],
   "spec": [
    "A test for the ship’s answer checker with 10 problems I pick.",
    "Me and Dad.",
    "The test fails when I break the checker and passes when I fix it."
   ],
   "say": "Write a test for the answer checker using these 10 problems: ... Show me the one command that runs it.",
   "then": "Break the checker on purpose so 47 + 35 says 81. Run the test. Watch it fail. Fix it. Watch it pass.",
   "proof": "Zion runs the test himself and reads the result out loud.",
   "words": [
    [
     "Test",
     "a robot that checks your code"
    ],
    [
     "Pass / Fail",
     "the test’s answer: everything right, or something wrong"
    ],
    [
     "Input / Output",
     "what goes into a program, and what comes out"
    ]
   ],
   "watch": [
    "The agent says \"tests pass\" without running them. Ask: \"Show me the output.\"",
    "He picks only easy problems. Ask for one tricky one (with a carry)."
   ],
   "days": [
    "Spec: he picks the 10 test problems (use this week’s Spellbook).",
    "Plan and write the test. Run it: it passes.",
    "Break the checker on purpose. Watch it fail. Fix. Pass.",
    "He runs the tests himself for you. Save.",
    "Show and Tell: break it, watch the test catch it, fix it."
   ]
  },
  {
   "w": 4,
   "title": "Save Points",
   "project": "Save points for Asteroid Math",
   "folder": "projects/asteroid-math",
   "learn": "Commits are save points. History shows every save. You can always go back.",
   "hood": "Git takes a snapshot of every file each time you commit, with a message saying what changed. \"git log\" lists the snapshots. Claude Code’s /rewind (or Esc twice) undoes the agent’s edits from this conversation only; a git commit lasts forever. Two kinds of undo: rewind for \"oops, just now\", git for \"take me back to Tuesday\".",
   "commands": [
    [
     "git log --oneline",
     "show my save points in short words"
    ],
    [
     "/rewind",
     "undo this chat’s edits (Claude Code)"
    ],
    [
     "git status",
     "what changed since my last save?"
    ]
   ],
   "spec": [
    "Save points for Asteroid Math, and an undo that works.",
    "Me.",
    "git log shows 3 saves with my messages, and a bad change is undone 2 ways."
   ],
   "say": "Show me my game’s history in short words. Then make a silly change that turns all the asteroids pink. Now rewind it.",
   "proof": "3 commits with Zion’s own messages, and one bad change undone two ways: /rewind (this chat) and git (forever).",
   "words": [
    [
     "Commit",
     "a save point, like saving a Minecraft world"
    ],
    [
     "History",
     "the list of every save"
    ],
    [
     "Rewind",
     "undo what the agent just did"
    ]
   ],
   "watch": [
    "Commit messages like \"stuff\". Ask: \"What would future you need to know?\"",
    "Fear of breaking things. That’s the point of the week: show that nothing is ever lost."
   ],
   "days": [
    "Look at the history together. He explains each save.",
    "Make a silly change, then /rewind it.",
    "Make another change, commit it, then undo it with git.",
    "Three clean saves with his own messages.",
    "Show and Tell: \"I can always go back.\""
   ]
  },
  {
   "w": 5,
   "title": "Minecraft Blueprint Planner",
   "project": "A build planner that counts blocks and stacks",
   "folder": "projects/blueprint",
   "learn": "Build a real project from nothing, with more than one file.",
   "hood": "Real projects split into files with jobs: index.html (the page), style.css (the looks), grid.js (the logic). The grid is a list of 256 squares (an array, 16 by 16), and counting is a loop: go through all 256 and add up each block type. Stacks are division: Minecraft stacks hold 64, so 256 stone is 256 / 64 = 4 stacks. That’s his division practice inside a real tool. From this week, accept-edits mode inside his folder is OK; commands still ask.",
   "commands": [
    [
     "Shift+Tab",
     "accept-edits mode is OK from Week 5 (commands still ask)"
    ]
   ],
   "spec": [
    "A 16 by 16 grid where I click to place Minecraft blocks (stone, wood, glass, diamond), and it counts each block and how many stacks of 64 I need.",
    "Me, to plan builds before I make them in Minecraft.",
    "A 4 by 4 stone floor shows 16 stone, and filling the whole grid with stone shows 256 stone = 4 stacks."
   ],
   "say": "New project: projects/blueprint. No outside code. Draw the grid and the blocks yourself with colors.",
   "proof": "Place a 4 by 4 stone floor: it says 16 stone. Fill the whole grid: it says 256 stone, 4 stacks.",
   "stretch": "Hard: a \"materials list\" button that prints stacks and leftovers (100 glass = 1 stack and 36).",
   "words": [
    [
     "Array",
     "a row of boxes, like the 256 squares"
    ],
    [
     "Loop",
     "do the same thing for every item"
    ],
    [
     "File",
     "one piece of a project, with one job"
    ]
   ],
   "watch": [
    "The agent reaches for a library from the internet. The rule is no outside code without \"Dad says yes\", and building it is the lesson.",
    "Too much at once. One feature per step: draw the grid, then place blocks, then count, then stacks."
   ],
   "days": [
    "Spec. He draws the screen and the block colors on paper first.",
    "Plan, then draw the grid.",
    "Place and remove blocks, then count. Prove it: 16, then 256.",
    "Stacks of 64, polish and save. Plan a real build he wants to make.",
    "Show and Tell: the plan for a real build, then build it in Minecraft if there’s time."
   ]
  },
  {
   "w": 6,
   "title": "The Instruction Book",
   "project": "His own rules in AGENTS.md and a /new-planet skill",
   "folder": "~/zion-builds",
   "learn": "Agents follow written rules. A skill is a recipe you can reuse.",
   "hood": "AGENTS.md (Codex reads it directly, and CLAUDE.md imports it for Claude Code) is loaded at the start of every session, like a rule book the agent reads before work. A skill is a saved recipe in its own folder (for Claude Code: .claude/skills/new-planet/SKILL.md) that the agent follows when you type /new-planet. Writing rules and skills is how professionals make agents behave the same way every time.",
   "commands": [
    [
     "/new-planet",
     "run his skill (Claude Code)"
    ]
   ],
   "spec": [
    "3 rules of my own in AGENTS.md, and a skill that adds a new planet level to Asteroid Math.",
    "My agent.",
    "A brand new session follows my rules, and /new-planet adds a planet that works."
   ],
   "say": "Help me make a skill called new-planet that adds a new planet level to Asteroid Math when I type /new-planet. Each planet has a name, a color and a kind of problem.",
   "proof": "A brand new session follows his rules, and /new-planet adds a planet (Saturn: doubling?) that works.",
   "examples": [
    "Use my favorite color.",
    "Explain in Minecraft words.",
    "Ask me before you change the title."
   ],
   "words": [
    [
     "Rules",
     "instructions the agent reads every time"
    ],
    [
     "Skill",
     "a saved recipe the agent can follow on command"
    ],
    [
     "Session",
     "one conversation with the agent"
    ]
   ],
   "watch": [
    "Rules that are wishes (\"be good\"). Good rules are checkable (\"use 24px text\").",
    "Testing in the same session. The real test is a brand new session."
   ],
   "days": [
    "He writes his 3 rules under \"My rules\" in AGENTS.md (you type if he dictates).",
    "New session: does the agent follow them? Prove each rule.",
    "Make the /new-planet skill together.",
    "Fresh session: run /new-planet and fly the new planet. Save.",
    "Show and Tell: a fresh session, then /new-planet live."
   ]
  },
  {
   "w": 7,
   "title": "Agent Bake-Off",
   "project": "Hidden Planet, built twice",
   "folder": "projects/bakeoff-claude and projects/bakeoff-codex",
   "learn": "Test tools fairly. Same job, same words, then compare.",
   "hood": "Claude Code (Anthropic) and Codex (OpenAI) are different agents running different models. A fair test changes only one thing (the agent) and keeps everything else the same: the same spec pasted word for word, the same scorecard. That’s the scientific method, and it’s exactly how you’d pick tools for a business.",
   "commands": [
    [
     "claude",
     "in projects/bakeoff-claude"
    ],
    [
     "codex",
     "in projects/bakeoff-codex"
    ]
   ],
   "spec": [
    "A Hidden Planet game: the computer hides a planet at a secret number from 1 to 100, and I guess with hot and cold hints.",
    "Kids.",
    "Both games work, and my scorecard picks a winner with 2 reasons."
   ],
   "say": "(Paste the same spec, word for word, into each agent.)",
   "proof": "Both games work, the scorecard is filled in (Printables page 5), and there’s a winner with 2 reasons.",
   "scorecard": [
    "Followed my spec",
    "Planned first",
    "Proved it works",
    "Fun to play",
    "Speed"
   ],
   "words": [
    [
     "Fair test",
     "change only one thing, keep the rest the same"
    ],
    [
     "Scorecard",
     "the same questions for both, scored 1 to 5"
    ],
    [
     "Model",
     "the AI brain inside an agent"
    ]
   ],
   "watch": [
    "Changing the spec for one agent. Paste it exactly.",
    "Picking a winner by feel. Make him point to the scorecard."
   ],
   "days": [
    "Write one spec. Paste it into Claude Code.",
    "Paste the same spec into Codex.",
    "Play both. Fill in the scorecard.",
    "Pick the winner with 2 reasons. Save both.",
    "Show and Tell: the winner and 2 reasons."
   ]
  },
  {
   "w": 8,
   "title": "Minecraft From the Driver’s Seat",
   "project": "Change one thing in the Minecraft mod builder",
   "folder": "~/Documents/Minecraft/zion-minecraft-agents",
   "learn": "Working inside a big, real codebase that someone else built.",
   "hood": "A big codebase is like a city: nobody reads every building, you ask for a map. A branch is a copy of the project to experiment on while the main version stays safe. Safety for this repo: its .claude/settings.json is set to bypass permissions with every shell command allowed, so start Claude with \"claude --permission-mode default\" (or Shift+Tab before he types), work on a branch, and take a backup before any change. The Iron Law: backup first, and the server must be playable when you finish.",
   "dadDoes": [
    "cd ~/Documents/Minecraft/zion-minecraft-agents",
    "git switch -c zion-week8",
    "Back up the world and server first.",
    "claude --permission-mode default"
   ],
   "commands": [
    [
     "git switch -c zion-week8",
     "a safe copy to experiment on (Dad runs it)"
    ],
    [
     "claude --permission-mode default",
     "start Claude in ask-first mode (Dad runs it)"
    ]
   ],
   "spec": [
    "Change one thing about a mod.",
    "Me, in my Minecraft world.",
    "The change shows up in the game, the backup exists, and the server restarts clean."
   ],
   "say": "Explain how my mod builder works in 5 short sentences. Which file makes the rainbow motorcycle? Then: change one thing about it. Follow the Iron Law: backup first, and the server has to be playable when we finish.",
   "proof": "The change shows up in the game, the backup exists, and the server restarts clean.",
   "words": [
    [
     "Codebase",
     "all the code of a big project"
    ],
    [
     "Branch",
     "a safe copy to try things on"
    ],
    [
     "Backup",
     "a copy you can go back to if anything breaks"
    ]
   ],
   "watch": [
    "Bypass mode sneaking in from the repo settings. Check the mode before he types.",
    "Changing many things. One change, tested in the game."
   ],
   "days": [
    "Tour: the agent explains the repo in 5 sentences. He picks one thing to change.",
    "Backup, then plan the change.",
    "Make the change, then test it in the game.",
    "Restart the server clean. Commit on the branch.",
    "Show and Tell in Minecraft."
   ]
  },
  {
   "w": 9,
   "title": "Helpers",
   "project": "Idea lab: 3 helpers research, he builds the best idea",
   "folder": "projects/idea-lab",
   "learn": "A lead builder hands jobs to helpers and checks what comes back.",
   "hood": "A subagent is a helper agent the main agent starts for a side job. It works with its own fresh memory and reports back a short summary, so the main agent stays focused. Several can work at the same time. The lead (Zion) still decides: he reads the 3 reports and picks one with a reason. Same as a manager with a team.",
   "spec": [
    "3 helpers each design a space or Minecraft mini-game; I pick one and we build it.",
    "Me.",
    "3 idea summaries, my pick with a reason, and the chosen game works."
   ],
   "say": "Use 3 helpers at the same time. Each one designs a different space or Minecraft mini-game and reports back in 3 sentences. Then I’ll pick one and we’ll build it in projects/idea-lab.",
   "proof": "3 idea summaries, Zion’s pick with a reason, and the chosen game works.",
   "words": [
    [
     "Subagent",
     "a helper agent with one job"
    ],
    [
     "Summary",
     "the short version of what the helper found"
    ],
    [
     "Parallel",
     "at the same time"
    ]
   ],
   "watch": [
    "He picks the first idea without reading the others. Ask him to rank all 3."
   ],
   "days": [
    "Send out the 3 helpers. Read the reports together.",
    "He picks one and explains why. Plan it.",
    "Build and prove.",
    "Polish and save.",
    "Show and Tell: the idea race and the winner."
   ]
  },
  {
   "w": 10,
   "title": "Ship It",
   "project": "Asteroid Math on the internet",
   "folder": "projects/asteroid-math",
   "learn": "Deploying means putting your project on the internet so anyone with the link can use it.",
   "hood": "Right now the game lives only on his Mac. Deploying copies the files to a computer on the internet (a server) that hands them to anyone who opens the link. GitHub Pages does this for free for plain HTML projects like his. You handle every login; he watches what happens and explains where the files live now. Public means public: no names, photos or personal info in the game. He already built two servers in the Hardware Labs, so ask him: which of our servers could also serve it?",
   "dadDoes": [
    "Handle every login (GitHub or Vercel).",
    "Check the game has no personal info before it goes public."
   ],
   "spec": [
    "Asteroid Math on the internet.",
    "Anyone with the link (Mom first).",
    "The link opens on Mom’s phone and the game works."
   ],
   "say": "Help us put Asteroid Math online with GitHub Pages. Dad will do the logins. Explain each step in one sentence.",
   "proof": "The link opens on Mom’s phone, and Zion can explain where the files live now.",
   "words": [
    [
     "Deploy",
     "put your project on the internet"
    ],
    [
     "Server",
     "a computer that hands out web pages"
    ],
    [
     "URL",
     "the address of a page"
    ]
   ],
   "watch": [
    "Secrets in the code. Ask the agent to check for anything private before publishing."
   ],
   "days": [
    "Get the game ready: check it works and has nothing personal in it.",
    "Deploy together (you log in).",
    "Test the link on another device. Fix anything.",
    "Redeploy any fixes. Save.",
    "Show and Tell: Mom plays it on her phone."
   ],
   "stretch": "Dad and the builder put a copy on Starbase too, so it opens on any family device on our private network."
  },
  {
   "w": 11,
   "title": "Build Your Own Agent",
   "project": "Mission Control Coach",
   "folder": "projects/mission-control",
   "learn": "An agent = a job + rules + checks.",
   "hood": "An agent is a model plus instructions. When you start Claude Code or Codex inside projects/mission-control, it reads that folder’s own AGENTS.md, so it becomes the coach. Job: what it does. Rules: how it behaves (one question at a time, never give the answer first). Checks: how it avoids mistakes (re-check every answer before saying right or wrong). He’s writing a prompt like a professional.",
   "spec": [
    "A Mission Control coach agent that quizzes me for 5 minutes on this week’s spell. Every right answer fuels the rocket; 10 right is liftoff.",
    "Me.",
    "I start an agent in that folder and it runs a real 5-minute session."
   ],
   "say": "Help me make a coach in projects/mission-control. Job: quiz me on this week’s spell for 5 minutes, like Mission Control fueling a rocket. Rules: one question at a time, never give the answer first, keep score. Checks: re-check every answer before saying right or wrong, and end with a session log.",
   "proof": "Start an agent in that folder, and it runs a real 5-minute session for him.",
   "words": [
    [
     "Prompt",
     "the instructions you give an AI"
    ],
    [
     "Rule",
     "how the agent must behave"
    ],
    [
     "Check",
     "how the agent catches its own mistakes"
    ]
   ],
   "watch": [
    "The coach gives away answers. That’s a rule to fix in its AGENTS.md: a great debugging lesson."
   ],
   "days": [
    "Design the coach: job, rules, checks (on paper first).",
    "Write its AGENTS.md together.",
    "Test session: you play the student and make mistakes on purpose.",
    "Fix any rule it broke. Save.",
    "Show and Tell: a live 5-minute coaching session."
   ]
  },
  {
   "w": 12,
   "title": "Loops + Demo Day",
   "project": "Daily Mission Maker",
   "folder": "projects/mission-maker",
   "learn": "Loops: a trigger starts it, an action does the work, a check proves it, a stop ends it.",
   "hood": "A loop is how agents run on their own: a trigger (Zion runs one command each evening), an action (write tomorrow’s mission briefing: 10 problems and an answer key), a check (a second, separate program recomputes every answer and says PASS or FAIL), and a stop (save only when every answer passes). The check has to be separate from the maker, or it’s just grading its own homework. This term’s Spellbook was checked exactly this way, and it’s the same pattern Dad’s business agents run on.",
   "spec": [
    "A program that writes tomorrow’s mission briefing: 10 mental math problems for my spell, plus an answer key.",
    "Me and Dad.",
    "A second program re-checks every answer, and it works 2 days in a row."
   ],
   "say": "New project: projects/mission-maker. Make tomorrow’s mission briefing: 10 problems for my current spell with an answer key. Then write a separate checker that recomputes every answer and says PASS or FAIL. Only save when everything passes.",
   "proof": "It runs 2 days in a row and every answer is verified.",
   "demo": [
    "Asteroid Math (on the internet)",
    "The Minecraft Blueprint Planner",
    "The Daily Mission Maker",
    "The Minecraft change",
    "The fleet map: Starbase and Cargo Bay",
    "Explain the Builder’s Loop",
    "Answer 3 questions from the audience"
   ],
   "words": [
    [
     "Loop",
     "trigger, action, check, stop"
    ],
    [
     "Script",
     "a small program you run with one command"
    ],
    [
     "Verify",
     "prove it’s right with a separate check"
    ]
   ],
   "watch": [
    "The checker shares code with the maker. It must compute answers its own way."
   ],
   "days": [
    "Spec and plan the maker.",
    "Build the maker. Build the separate checker.",
    "Run it for tomorrow. Check PASS.",
    "Run it again for day 2. Check PASS. Practice the demo.",
    "Demo Day: all his projects, the Builder’s Loop, and 3 audience questions."
   ],
   "stretch": "After Dad says yes, the builder runs it on Starbase every evening by itself: a real server loop."
  }
 ],
 "busy": [
  "Busy day (20 minutes): skip the plan talk, do one build step, prove it, save it, one logbook line. It still counts.",
  "Hardware Lab this week? It takes one day. Thursday polish moves into Wednesday, and Friday still happens."
 ]
};
