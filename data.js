// Portfolio text content: projects and skills. Projects appear in this order.
//   category: "game" shows under Games, "project" under Client & Enterprise Projects.
//
// Media, links and download counts live next to each game's files, not here:
//   assets/<folder>/links.json  Google Play, App Store, YouTube and website links
//   assets/<folder>/*.png|jpg   screenshots (name one "cover.*" to pick the card image)
// After changing anything in assets/, run .\update-assets.ps1 to refresh store
// screenshots and download counts and rebuild assets/manifest.js, which the site reads.

const PROJECTS = [
  {
    title: "Prime Defender",
    category: "game",
    subtitle: "3D tower defense, latest release",
    meta: "Android · Unity 6 · Sole Unity Developer",
    summary:
      "A tactical 3D base-defense game: place troop posts, power modules and multipliers on a grid, link them to the Core's energy network, and hold off waves attacking from every side.",
    highlights: [
      "Grid placement system where structures connect through the Core's network and buff linked neighbours",
      "Real-time troop AI (NavMesh) that leaves posts to intercept enemies approaching from multiple directions",
      "Coin economy where multiplier modules, power-ups and when to start each wave are the main decisions",
      "Settlement meta-loop: troop upgrades, boosters and age progression between battles",
      "Monetization and live-ops: AdMob, Unity IAP, GameAnalytics, Addressables and localization",
    ],
    tech: ["Unity 6", "URP", "NavMesh AI", "Addressables", "AdMob", "IAP"],
    assets: "prime-defender",
  },
  {
    title: "Mr. Shatter: Let It Out",
    category: "game",
    subtitle: "Physics destruction game, recent release",
    meta: "iOS · Sole Unity Developer",
    summary:
      "A destruction game where you help Mr. Shatter vent after the worst day of his life by smashing furniture, walls and equipment in one location after another.",
    highlights: [
      "Tool-based destruction where objects break apart differently depending on the tool used",
      "Level-by-level progression through new environments, each with its own breakable props",
      "A short story that moves the player from one location to the next",
    ],
    tech: ["Physics", "Destruction", "iOS"],
    assets: "mr-shatter",
  },
  {
    title: "Relaxing ASMR Carpet Cleaning",
    category: "game",
    subtitle: "Cleaning simulator, my most downloaded game",
    meta: "Android · Sole Unity Developer",
    summary:
      "Customers bring in dusty carpets and rugs, and the player cleans them step by step with professional equipment.",
    highlights: [
      "Tool-driven cleaning loop: vacuum, pressure washer, power cleaner, washer and dryer",
      "Dirt comes off gradually, so every rug shows a clear before and after",
      "Customer orders keep new rugs coming in",
      "ASMR audio and smooth tool motion",
    ],
    tech: ["3D", "Simulation", "ASMR Feedback", "Android"],
    assets: "carpet-cleaning",
  },
  {
    title: "Force Master Magic Finger 3D",
    category: "game",
    subtitle: "Elemental shooter (Magic Hands)",
    meta: "Android · Sole Unity Developer",
    summary:
      "A shooter with five elemental powers and physics-based combat.",
    highlights: [
      "Waypoint-based cinematic camera system",
      "Five elements (earth, water, fire, air, lightning) with distinct VFX, SFX and mechanics",
      "Full ragdoll physics for enemy reactions",
    ],
    tech: ["VFX", "Ragdoll Physics", "Cinemachine"],
    assets: "magic-hands",
  },
  {
    title: "Pocket Hunt",
    category: "project",
    subtitle: "Projector hunting simulator for driven wild-boar hunts",
    meta: "Client project · iOS (TestFlight) & Android · Unity 6 · Unity Developer · In development",
    summary:
      "A phone, a projector and a laser training rifle become a shooting range: the phone projects the forest onto a wall, its camera detects where the rifle hits, and every shot is solved physically and explained afterwards. The client cares most about training value, so a hit counts only if the bullet physically reached the boar.",
    highlights: [
      "Laser-dot camera tracking: projected ArUco markers calibrate the wall through a homography, with dot detection on a worker thread timestamped at frame capture",
      "Moving-target ballistics in SI units: shots resolve against the boar's forecast pose at impact, with tree and terrain occlusion and frame-rate-independent timing",
      "Client-approved herd movement: seeded single-file herds with procedural gait motion (spine flex, head nod, lean) and same-frame escape planning",
      "Per-region hit reactions, final across male, female and young boar models, feeding a shot analysis of impact pose, aim vs impact point and angular speeds",
      "Guided app built to the client's design: portrait setup and review, landscape sessions, a 3-step projector wizard, session analytics, English and German",
      "~28,300 lines of runtime C# in 182 scripts, ~290 requirements traced to evidence, versioned TestFlight releases",
    ],
    tech: ["Unity 6", "URP", "Ballistics", "Computer Vision", "NavMesh AI", "Animation Rigging", "uGUI / TMP", "Localization", "Sherpa-ONNX"],
    assets: "pocket-hunt",
  },
  {
    title: "Atlas",
    category: "project",
    subtitle: "AI-powered warehouse optimization and execution system",
    meta: "Client: Intellinum · WebGL · Unity Developer, alongside a separate backend & API team",
    summary:
      "An enterprise platform that simulates a warehouse so companies can find bottlenecks, train staff and track task execution.",
    highlights: [
      "WebGL drag-and-drop 2D warehouse editor wired to live warehouse data via REST APIs",
      "Full 3D training simulation with NavMesh-based AI agent task automation",
      "Custom FirebaseWebGL integration for cloud storage and real-time collaboration (Firebase has no official WebGL support)",
      "3D UI for managing tasks and tracking their execution in real time",
    ],
    tech: ["WebGL", "NavMesh AI", "Firebase", "REST APIs"],
    assets: "atlas",
  },
  {
    title: "HydroState: Build Water System",
    category: "game",
    subtitle: "City water simulation",
    meta: "iOS & Android · Sole Unity Developer",
    summary:
      "Manage water sources (lake, glacier, river), unlock pumping stations and build pipe networks to supply homes and civic buildings.",
    highlights: [
      "Drag-and-drop pipe connection system with dynamic flow simulation across source types",
      "Unlock and progression system for pumps, colonies, schools, banks and other civic infrastructure",
      "Tuned to run well on both iOS and Android",
    ],
    tech: ["3D", "Simulation", "Mobile Optimization"],
    assets: "hydrostate",
  },
  {
    title: "Idle Cargo Rush: Delivery Game",
    category: "game",
    subtitle: "Logistics simulation",
    meta: "Android · Sole Unity Developer",
    summary:
      "Logistics sim with AI-driven warehouse automation and both player-controlled and autonomous vehicles.",
    highlights: [
      "NavMesh AI employees that execute tasks and fulfil orders automatically",
      "Truck and bike vehicle systems, rack storage and counter-based orders",
      "Mixed gameplay: fully player-driven or fully automated operations",
    ],
    tech: ["NavMesh AI", "Vehicles", "Idle", "Android"],
    assets: "cargo-delivery",
  },
  {
    title: "Basketball Battle Arena 3D",
    category: "game",
    subtitle: "1v1 arcade basketball",
    meta: "Android · Sole Unity Developer",
    summary:
      "One-on-one street basketball against AI opponents, with a leaderboard for high scores.",
    highlights: [
      "Physics-based shooting where accuracy and timing decide each basket",
      "AI opponents competing for the same ball in fast 1v1 matches",
      "Score-driven progression with a leaderboard",
    ],
    tech: ["Physics", "AI Opponents", "Leaderboards"],
    assets: "basketball-arena",
  },
  {
    title: "The Mineral Collector",
    category: "game",
    subtitle: "Story-driven 2D adventure",
    meta: "iOS & Android · Sole Unity Developer · Complete, awaiting client publish",
    summary:
      "Explore 15 procedurally generated mines across 3 countries, collect 60+ minerals, battle elemental guardians and stop Dr. Fang.",
    highlights: [
      "Extensively customized More Mountains Top-Down Engine for mine exploration",
      "Procedural mine generation, crystal discovery and \"Aha Moment\" collectible popups",
      "Multi-phase elemental boss battles with tool-based strategy",
      "Hub area: refinery, co-op store, crystal catalogue with leaderboards",
      "Monetization with IAP and rewarded ads (Unity Ads / AdMob)",
    ],
    tech: ["2D", "Procedural Gen", "Top-Down Engine", "IAP", "Ads"],
    assets: "mineral-collector",
  },
  {
    title: "Spice Sort: ASMR Color Sorting",
    category: "game",
    subtitle: "Color sort puzzle",
    meta: "Android · Sole Unity Developer",
    summary:
      "A sort puzzle where layered spices pour between jars like liquid, and each level needs more careful planning.",
    highlights: [
      "Layered pour-and-sort mechanic with jar capacity and colour-matching rules",
      "Hand-built level progression that ramps up planning difficulty",
      "Calm ASMR presentation with smooth pouring feedback, playable offline",
    ],
    tech: ["Puzzle", "Level Design", "ASMR Feedback"],
    assets: "spice-sort",
  },
  {
    title: "Survival Run Adventure Race 3D",
    category: "game",
    subtitle: "3D endless runner",
    meta: "Android · Sole Unity Developer",
    summary:
      "A chase runner: escape the inspector by dodging trains, buses and barrels, using boosters to reach the finish line.",
    highlights: [
      "Lane-based runner movement with jumps, slides and obstacle avoidance",
      "Chaser AI that closes in when the player stumbles",
      "Boosters and unlockables: skateboards, jump boots, jetpacks and character skins",
    ],
    tech: ["Runner", "Chaser AI", "Unlockables"],
    assets: "survival-run",
  },
];

const SKILLS = {
  Core: ["Unity 2D & 3D", "C#", "WebGL Development & Optimization"],
  "Rendering & Graphics": ["URP", "Shader Graph", "Post-Processing", "Particle Systems / VFX Graph"],
  "AI & Simulation": ["NavMesh Agents", "AI Task Automation", "Physics Simulation", "Ragdoll Physics", "State Machines"],
  "Gameplay Systems": ["Procedural Generation", "Object Pooling", "ScriptableObjects", "Save/Load", "Top-Down Engine"],
  "Networking & Backend": ["Firebase Realtime DB", "Firebase REST (WebGL)", "Photon PUN / Fusion", "REST APIs"],
  "Mobile & Monetization": ["iOS & Android", "Unity Ads / AdMob", "In-App Purchases", "Mobile Profiling & Batching"],
  "Tools & Pipeline": ["Addressables / Asset Bundles", "Cinemachine", "DOTween / LeanTween", "Unity Analytics", "Git"],
};
