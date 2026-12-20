// The project selection list. Order in the array = display order (featured entries go first).
// Media files live in public/projects/<id>/ and are checked at build time.

// ---------- shared ----------
export type Media =
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "video"; src: string; poster?: string; caption?: string }   // self-hosted mp4/webm
  | { type: "youtube"; id: string; caption?: string };                  // YouTube video id

export type Link = { label: string; url: string };                      // e.g. "Play Store", "Paper", "Demo"

type Common = {
  id: string;                 // url/command slug, e.g. "alarm-app" → `cat alarm-app`
  featured?: boolean;         // highlighted + shown first
  tags?: string[];            // tech stack chips
  highlights?: string[];      // bullet points for the detail view
  links?: Link[];             // extra links (demo, store, paper, video...)
  media?: Media[];            // first image = card thumbnail
  date?: string;              // "2026" or "2025-06"
  status?: "active" | "completed" | "archived" | "wip";
  course?: string;            // university project: "Course, University" → 🎓 badge, e.g. "Distributed Systems, NTUA"
};

// Accounts whose public repos can be listed (a teammate's account can host a shared university project).
export const REPO_OWNERS = ["Se7enBit", "ntua-el20014", "ntua-el20114"] as const;

// ---------- 1) public GitHub repo: fetched at build time ----------
export type GitHubProject = Common & {
  source: "github";
  repo: `${(typeof REPO_OWNERS)[number]}/${string}`;
  title?: string;             // override GitHub name
  description?: string;       // override GitHub description
  hideStats?: boolean;        // hide stars / language
};

// ---------- 2) private / non-GitHub: everything written here ----------
export type ManualProject = Common & {
  source: "manual";
  title: string;              // required
  description: string;        // required (1–2 sentences for the card)
  longDescription?: string;   // optional, for the detail view (plain text or simple markdown)
  role?: string;              // e.g. "Diploma thesis", "Solo developer"
  private?: boolean;          // default true → shows 🔒 badge, no repo link
};

export type ProjectEntry = GitHubProject | ManualProject;

export const projects: ProjectEntry[] = [
  // ---------- personal ----------
  {
    source: "github",
    id: "flamingo",
    repo: "Se7enBit/flamingo",
    title: "Flamingo",
    description: "Android list app you can walk through hands-free: items are read aloud and checked off with earbud buttons or offline voice commands.",
    tags: ["Kotlin", "Jetpack Compose", "Android", "Room", "Media3", "Vosk"],
    highlights: [
      "Hands-free mode runs as a media session, so earbud taps mark, skip or go back while the phone stays in your pocket.",
      "Voice commands are recognised on the phone with Vosk. The app has no internet permission.",
      "Share links carry the whole list in the URL fragment, with a fallback page hosted on this site.",
    ],
    status: "active",
    date: "2026",
  },
  {
    source: "github",
    id: "antiskino",
    repo: "Se7enBit/antiskino",
    title: "Antiskino",
    description: "Camping-pitch booking for Greece: campers book in under a minute, and campings manage pitches, prices and arrivals from a partner dashboard. One Expo codebase for iOS, Android and web.",
    tags: ["TypeScript", "React Native", "Expo", "Supabase", "PostgreSQL"],
    highlights: [
      "Nightly availability per pitch type, itemized seasonal prices, and instant or request-to-book confirmation.",
      "Postgres with row-level security, edge functions for search, quotes and bookings, and live updates for reception.",
      "CI runs Jest, Deno, pgTAP and Playwright tests on every push.",
    ],
    links: [{ label: "web preview", url: "https://se7enbit.github.io/antiskino/" }],
    status: "wip",
    date: "2026",
  },
  {
    source: "github",
    id: "dev-time-tracker",
    repo: "ntua-el20014/dev-time-tracker",
    title: "Dev Time Tracker",
    description: "Desktop time tracker for developers who bill their time, including time spent supervising AI coding agents, with invoicing and Supabase sync.",
    tags: ["TypeScript", "Electron", "Supabase", "PostgreSQL"],
    highlights: [
      "Detects the project from the focused editor or terminal, and splits time into active, supervising an agent, and away.",
      "Reads Claude Code and Codex session logs for agent time, tokens and cost, and records the lines of code changed in each session.",
      "Billing per project and currency, PDF invoices, and organizations with roles.",
    ],
    status: "active",
    date: "2025–26",
  },
  {
    source: "github",
    id: "wedate",
    repo: "Se7enBit/wedate",
    title: "WeDate",
    description: "Date-ideas web app: browse a curated library, get picks that fit right now, or generate new ideas with Gemini.",
    tags: ["TypeScript", "React", "Vite", "Tailwind CSS", "PWA"],
    highlights: [
      "\"Now\" ranks ideas by time of day, live weather, mood, budget and duration, shown as a swipe deck.",
      "You bring your own Gemini key, which stays on the device and is only sent to Google.",
      "Installable and works offline. All data stays on the phone, with backup and restore.",
    ],
    links: [{ label: "live", url: "https://se7enbit.github.io/wedate/" }],
    status: "active",
    date: "2026",
  },
  {
    source: "github",
    id: "stormbrainer",
    repo: "Se7enBit/stormbrainer",
    title: "Stormbrainer",
    description: "One big button that gets a group talking: tap Spark for a debate, hot take, memory or what-if card to read aloud. Works offline, or with Gemini through your own key.",
    tags: ["TypeScript", "React Native", "Expo", "Zustand", "Gemini API"],
    highlights: [
      "Three modes: Sparks for conversation, Brainstorm for ideas on a topic, and Oracle for yes/no answers and fortunes.",
      "152 hand-written offline cards, used automatically when there's no key, no network or no quota left.",
      "Gemini returns 5 cards per request into a queue, so most taps are instant, and nothing repeats until the pool runs out.",
    ],
    links: [{ label: "web preview", url: "https://se7enbit.github.io/stormbrainer/" }],
    status: "active",
    date: "2026",
  },
  {
    source: "github",
    id: "slap-me",
    repo: "Se7enBit/slap-me-app",
    title: "Slap Me",
    description: "Android focus app: during focus time it tracks how long you've been on your phone, and past your limit it slaps you, with a comic slap on screen, a sound, and a return to the home screen.",
    tags: ["Kotlin", "Jetpack Compose", "Android", "Room"],
    highlights: [
      "Runs during focus sessions, on weekly schedules, or always. It can count all apps, only distracting ones, or everything except allowed ones.",
      "Escalating limits: each slap shortens the next limit, and a slap at the last one starts a timed lockout.",
      "Calls, navigation and the camera never count. Weekly stats show time used, slaps and longest focus.",
    ],
    status: "wip",
    date: "2026",
  },
  {
    source: "github",
    id: "alarmin",
    repo: "ntua-el20014/alarmin",
    title: "Alarmin",
    description: "Android app that bundles alarms, a calendar, a timer, and a stopwatch.",
    tags: ["Dart", "Flutter", "Android", "Drift"],
    highlights: [
      "Wake-up missions: solve a maths problem or shake the phone to stop the alarm.",
      "Follow-up reminder rings are scheduled together with the alarm, so stopping the first ring by accident doesn't cancel them.",
    ],
    status: "wip",
    date: "2026",
  },
  {
    source: "github",
    id: "taxall",
    repo: "ntua-el20014/site-taxall",
    title: "TaxAll",
    description: "Static website for an accounting office, built as a React single-page app with Vite.",
    tags: ["React", "Vite", "JavaScript", "CSS"],
    highlights: [
      "Every push to main is built and deployed to the office's web hosting by GitHub Actions.",
    ],
    status: "completed",
    date: "2026",
  },

  // ---------- university ----------
  {
    source: "github",
    id: "chordify",
    repo: "ntua-el20014/Distributed-Systems",
    title: "Chordify",
    description: "Peer-to-peer song-sharing network built on the Chord DHT, with replication and linearizable or eventual consistency.",
    tags: ["Python", "Distributed Systems", "DHT", "Sockets"],
    highlights: [
      "Nodes join and leave a SHA-1 Chord ring, and lookups are routed through successors.",
      "Replication to k nodes, using chain replication (linearizable) or eventual consistency.",
      "CLI client, deployment scripts for a VM cluster, and a live visualizer.",
    ],
    media: [
      { type: "image", src: "/projects/chordify/architecture.png", alt: "Diagram of a Chord ring: nodes and song keys placed on a circular identifier space" },
      { type: "video", src: "/projects/chordify/visualizer.mp4", caption: "The visualizer showing nodes, stored items and replicas live" },
    ],
    course: "Distributed Systems, NTUA",
    status: "completed",
    date: "2025",
  },
  {
    source: "github",
    id: "la-crime-spark",
    repo: "ntua-el20114/Advanced-Databases",
    title: "LA Crime Data on Spark",
    description: "Apache Spark queries over Los Angeles crime, census and income data, comparing APIs, file formats, join strategies and cluster sizes.",
    tags: ["Python", "Apache Spark", "Apache Sedona", "AWS"],
    highlights: [
      "The same queries in the DataFrame, SQL and RDD APIs, on CSV and Parquet, with timings.",
      "Geospatial joins with Apache Sedona, plus broadcast and sort-merge joins compared using join hints.",
      "Scaling runs across executor counts, cores and memory on the course's AWS cluster.",
    ],
    course: "Advanced Topics in Databases, NTUA",
    status: "completed",
    date: "2025",
  },
  {
    source: "manual",
    id: "solvemyproblem",
    title: "SolveMyProblem",
    description: "Web service that solves operations-research problems (vehicle routing, network flow, scheduling) with Google OR-Tools. Users submit problems, follow their progress, and see results and statistics.",
    tags: ["Node.js", "Express", "Apache Kafka", "MySQL", "React", "Python", "OR-Tools", "Docker"],
    highlights: [
      "Separate microservices for input, solving, results, the problem list and analytics, coordinated through Kafka.",
      "Problems are submitted as JSON or through forms, and solutions download as JSON.",
      "Runs with Docker Compose, and was stress-tested with JMeter.",
    ],
    course: "Software as a Service, NTUA",
    status: "completed",
    date: "2024",
  },
  {
    source: "manual",
    id: "ntuaflix",
    title: "Ntuaflix",
    description: "Movie platform with a REST API, a web app and a CLI client: browse movies and actors, like or dislike them, get recommendations, and chat with a movie chatbot.",
    tags: ["Python", "Flask", "MySQL", "PyTorch", "NLTK", "Prolog"],
    highlights: [
      "Flask REST API over a MySQL movie database, used by both the web front end and the CLI.",
      "Chatbot built with PyTorch and NLTK that classifies what you ask, plus two recommenders: one by content similarity, one in Prolog.",
    ],
    links: [{ label: "demo video", url: "https://www.youtube.com/watch?v=YuB34KlZ1Mo" }],
    media: [{ type: "youtube", id: "YuB34KlZ1Mo", caption: "Demo" }],
    course: "Software Engineering, NTUA",
    status: "completed",
    date: "2024",
  },
  {
    source: "github",
    id: "anamnesis",
    repo: "ntua-el20014/HCI-Project",
    title: "Anamnesis",
    description: "Flutter app for saving memories (trips, places, events) on a map, with photos and a voice-recorded journal.",
    tags: ["Dart", "Flutter", "BLoC", "flutter_map"],
    highlights: [
      "A map of memories with photo pins, albums and people, plus upcoming trips and events to review afterwards.",
    ],
    course: "Human-Computer Interaction, NTUA",
    status: "completed",
    date: "2023–24",
  },
  {
    source: "github",
    id: "school-library",
    repo: "Se7enBit/DatabasesProject",
    title: "School Library",
    description: "Full-stack library network for schools: students and teachers rent, reserve, rate and review books, and school admins approve loans and manage users.",
    tags: ["Python", "Flask", "MySQL", "JavaScript"],
    highlights: [
      "MySQL schema with triggers that enforce the rules: one admin per school, valid loan states, automatic dates and late-return flags.",
      "A scheduled job marks overdue loans, cancels expired reservations and moves the waiting list along.",
      "A general admin adds schools and school admins, and can back up and restore the database.",
      "Book data scraped from a bookstore website; copies, loans and ratings generated in Jupyter notebooks.",
    ],
    media: [
      { type: "image", src: "/projects/school-library/catalog.png", alt: "Book catalog page listing available titles" },
      { type: "image", src: "/projects/school-library/book-page.png", alt: "A book's page with rent and reserve buttons, details, ratings and comments" },
      { type: "image", src: "/projects/school-library/admin.png", alt: "School admin dashboard for approving comments, rentals and reservations" },
    ],
    course: "Databases, NTUA",
    status: "completed",
    date: "2023",
  },

  // ---- Templates: copy one above, fill it in, and uncomment. ----
  // Media files go in public/projects/<id>/ (a missing file fails the build).
  //
  // {
  //   source: "github",
  //   id: "my-repo",                       // `cat my-repo` in the terminal
  //   repo: "Se7enBit/my-repo",
  //   featured: true,                      // optional: highlighted + shown first
  //   title: "My Repo",                    // optional: overrides the GitHub name
  //   description: "One line.",            // optional: overrides the GitHub description
  //   tags: ["TypeScript"],
  //   media: [
  //     { type: "image", src: "/projects/my-repo/cover.png", alt: "What the screenshot shows" },
  //     { type: "video", src: "/projects/my-repo/demo.mp4", poster: "/projects/my-repo/poster.png" },
  //     { type: "youtube", id: "VIDEO_ID", caption: "Demo" },
  //   ],
  // },
  // {
  //   source: "manual",                    // private / not on GitHub: nothing is fetched
  //   id: "my-private-project",
  //   title: "My Private Project",
  //   description: "One line for the card.",
  //   longDescription: "Longer text for the detail view.",
  //   role: "Solo developer",
  //   tags: ["C"],
  //   highlights: ["What you did or achieved"],
  //   links: [{ label: "Demo video", url: "https://youtu.be/VIDEO_ID" }],
  //   status: "completed",                 // active | completed | archived | wip
  //   date: "2026",
  //   course: "Databases, NTUA",           // optional: marks a university project (🎓)
  // },
];
