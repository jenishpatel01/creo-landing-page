/* All page copy lives here so sections stay presentational. */

export const NAV_LINKS = [
  { id: "product", label: "Product" },
  { id: "features", label: "Features" },
  { id: "workflow", label: "Workflow" },
  { id: "creators", label: "Creators" },
  { id: "pricing", label: "Pricing" },
] as const;

export type SectionId = (typeof NAV_LINKS)[number]["id"];

/* Scroll-typing section copy (placeholder: edit freely). */
export const TYPING = {
  label: "02:14 AM · the voice in every creator's head",
  lines: [
    "I don't have a team yet.",
    "I don't have the perfect idea.",
    "I don't have enough time.",
    "I don't have it figured out.",
  ],
  okay: "That's okay.",
  headline: "SHIP ANYWAY.",
} as const;

export const PLATFORMS = [
  { name: "Instagram", short: "IG", color: "var(--coral)" },
  { name: "YouTube", short: "YT", color: "var(--coral-deep)" },
  { name: "TikTok", short: "TT", color: "var(--charcoal)" },
  { name: "LinkedIn", short: "IN", color: "var(--lavender-deep)" },
  { name: "Newsletter", short: "NL", color: "var(--mint-deep)" },
] as const;

export const MARQUEE_WORDS = ["Create", "Plan", "Publish", "Connect", "Analyze", "Grow"] as const;

export const WORKFLOW_STEPS = [
  {
    n: "01",
    title: "Organize",
    body: "Bring your creative ideas, assets and content plans together.",
    accent: "butter",
  },
  {
    n: "02",
    title: "Create & publish",
    body: "Prepare your content and manage your publishing workflow.",
    accent: "coral",
  },
  {
    n: "03",
    title: "Learn & grow",
    body: "Understand performance and improve your creative strategy.",
    accent: "mint",
  },
] as const;

/* Sample creators: invented identities used to illustrate the product. */
export const SAMPLE_CREATORS = [
  {
    name: "Maya Okoro",
    handle: "@maya.draws",
    avatar: "portraitMaya",
    works: ["liquidMagenta", "fluidStripes", "fluid3d"],
    niche: "Illustrator",
    color: "var(--coral)",
    soft: "var(--coral-soft)",
    platforms: ["IG", "TT"],
    before: "Ideas in three notes apps",
    after: "One idea board, tagged by series",
    quote:
      "My sketches, client briefs and posting plan finally live next to each other. I stopped losing ideas between apps.",
  },
  {
    name: "Theo Lindqvist",
    handle: "@theo.tests",
    avatar: "portraitTheo",
    works: ["circuit", "code", "aiType"],
    niche: "Tech reviewer",
    color: "var(--lavender)",
    soft: "var(--lavender-soft)",
    platforms: ["YT", "NL"],
    before: "Sponsor deadlines in email threads",
    after: "Every deliverable on one timeline",
    quote:
      "Brand deals used to be a spreadsheet I was scared to open. Now each partner has a page with dates, drafts and notes.",
  },
  {
    name: "Aiko Mendes",
    handle: "@aiko.cooks",
    avatar: "portraitAiko",
    works: ["bowl", "spread", "brunch"],
    niche: "Food creator",
    color: "var(--mint)",
    soft: "var(--mint-soft)",
    platforms: ["IG", "YT", "TT"],
    before: "Guessing which recipes worked",
    after: "A weekly look at what people saved",
    quote:
      "Seeing saves and watch time side by side changed what I film. I plan around what people actually come back to.",
  },
] as const;

export const PRICING = [
  {
    id: "free",
    name: "Free",
    tagline: "For creators getting organized.",
    monthly: 0,
    yearly: 0,
    cta: "Start for free",
    features: [
      "1 creator workspace",
      "Content calendar",
      "2 connected platforms",
      "Creative library up to 2 GB",
      "30 days of performance history",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For creators managing a growing presence.",
    monthly: 14,
    yearly: 11,
    cta: "Choose Pro",
    features: [
      "Everything in Free",
      "Unlimited connected platforms",
      "Brand collaboration tracker",
      "AI content assistant",
      "Creative library up to 100 GB",
      "Full performance history",
      "Public creator profile",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    tagline: "For teams and professional creative operations.",
    monthly: 39,
    yearly: 32,
    cta: "Choose Studio",
    features: [
      "Everything in Pro",
      "Up to 10 team seats",
      "Approval flows and roles",
      "Shared brand kits",
      "Client-ready reports",
      "Priority support",
    ],
  },
] as const;

export type PlanId = (typeof PRICING)[number]["id"];

export const FAQ = [
  {
    q: "What is CREO?",
    a: "CREO is a workspace for content creators. It brings your ideas, drafts, publishing calendar, creative files, brand partnerships and performance numbers into one place, so you spend less time switching between tools and more time making things.",
  },
  {
    q: "Who is CREO designed for?",
    a: "Independent creators, freelancers and small creative teams who publish regularly across more than one channel: illustrators, video makers, writers, podcasters, educators and anyone building an audience around their work.",
  },
  {
    q: "Can I manage multiple social platforms?",
    a: "Yes. CREO is designed around a single calendar where each post is tagged with the platforms it is going to. You plan once, adapt captions and formats per channel, and see everything that is scheduled in one view.",
  },
  {
    q: "Does CREO include content analytics?",
    a: "Yes. The analytics view brings reach, engagement, saves and watch time from your connected channels into one dashboard, and highlights which posts and formats are performing so you can plan what to make next.",
  },
  {
    q: "Can I manage brand collaborations?",
    a: "Yes. Each partnership gets its own space with the brief, deliverables, deadlines, drafts and notes. Status markers show what is in progress, waiting for review or live.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. The Free plan includes a creator workspace, the content calendar, two connected platforms and a starter creative library. You can move to Pro or Studio when you need more.",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "#product" },
      { label: "Features", href: "#features" },
      { label: "Workflow", href: "#workflow" },
      { label: "Use cases", href: "#use-cases" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Creator stories", href: "#creators" },
      { label: "Roadmap", href: "#roadmap" },
      { label: "Creator guides", soon: true },
      { label: "Help centre", soon: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", soon: true },
      { label: "Careers", soon: true },
      { label: "Press kit", soon: true },
    ],
  },
] as const;

/* ----- From seven tabs to one ----- */
export const TOOL_SPRAWL = [
  { before: "Notes app", after: "Idea board", icon: "file" },
  { before: "Planning spreadsheet", after: "Content planner", icon: "grid" },
  { before: "Cloud folders", after: "Creative library", icon: "folder" },
  { before: "Calendar app", after: "Publishing calendar", icon: "calendar" },
  { before: "DM threads", after: "Brand collabs", icon: "message" },
  { before: "Email briefs", after: "Briefs & deadlines", icon: "bell" },
  { before: "Analytics tabs", after: "Performance", icon: "chart" },
] as const;

/* ----- A day in CREO (a sample day, written to illustrate the product) ----- */
export const DAY_IN_CREO = [
  { time: "08:40", step: "Capture", img: "starPeaks", title: "An idea on the morning walk", body: "A quick note goes straight to the idea board, tagged with the series it belongs to.", chip: "Saved to Idea board", icon: "sparkle" },
  { time: "10:15", step: "Plan", img: "sketches", title: "Slot it into the week", body: "Drag the idea onto Thursday. Captions for each platform start as drafts.", chip: "Thu · Reel + newsletter", icon: "calendar" },
  { time: "12:30", step: "Create", img: "inkCloud", title: "Everything within reach", body: "Brushes, references and last month's palette are already in the creative library.", chip: "14 assets linked", icon: "folder" },
  { time: "15:00", step: "Collaborate", img: "arcade", title: "A brand brief arrives", body: "Deliverables, dates and usage notes land in one tracker instead of a long email thread.", chip: "Brief · due Friday", icon: "handshake" },
  { time: "18:00", step: "Publish", img: "concert", title: "Ship it", body: "Final files and captions are scheduled from one place, for the platforms you choose.", chip: "Scheduled · 3 platforms", icon: "play" },
  { time: "21:30", step: "Review", img: "nebula", title: "See what landed", body: "A calm summary of what resonated, so tomorrow's plan starts from what worked.", chip: "Weekly view updated", icon: "chart" },
] as const;

/* ----- Use cases ----- */
export const USE_CASES = [
  { icon: "film", title: "Video creators", img: "projector", line: "Series, scripts and footage, planned together.", uses: ["Episode planner with script drafts", "Thumbnails and B-roll in the library", "Upload schedule across channels"] },
  { icon: "image", title: "Illustrators & designers", img: "fluid3d", line: "Sketches, client work and posting plans on one board.", uses: ["Reference boards by project", "Client briefs with deadlines", "Process posts scheduled ahead"] },
  { icon: "file", title: "Writers & newsletters", img: "castle", line: "From a stray thought to a sent issue.", uses: ["An idea backlog that never gets lost", "Drafts linked to send dates", "See which issues readers loved"] },
  { icon: "message", title: "Podcasters", img: "micNeon", line: "Guests, prep and clips without the chaos.", uses: ["Guest pipeline and prep notes", "Clips planned for every platform", "Episode performance in one view"] },
  { icon: "eye", title: "Photographers", img: "tokyoDusk", line: "Shoots, selects and licensing in order.", uses: ["Shoots organized by client and set", "Licensing and usage notes", "Portfolio updates on a schedule"] },
  { icon: "layers", title: "Small studios", img: "studio", line: "One rhythm for the whole team.", uses: ["Shared calendar for everyone", "Approvals before anything ships", "Client-ready reports"] },
] as const;

/* ----- Principles ----- */
export const PRINCIPLES = [
  { title: "You own what you make", body: "Everything you upload or write stays yours. Export it whenever you like, in formats other tools can read." },
  { title: "A workspace, not a feed", body: "No endless scroll and no follower counts staring back at you. CREO is where the work happens, not where it competes." },
  { title: "Private until you share", body: "Drafts, notes and briefs are visible only to you and the people you invite." },
  { title: "Calm by design", body: "No streaks and no guilt notifications. Reminders show up when you ask for them." },
] as const;

/* ----- Roadmap (CREO is in early access; plans can change) ----- */
export const ROADMAP = [
  { stage: "Now", note: "In early access", items: ["Content planner and calendar", "Creative library", "Performance overview", "AI content assistant"] },
  { stage: "Next", note: "In design", items: ["Mobile quick-capture app", "Voice notes to ideas", "Comment threads on drafts"] },
  { stage: "Later", note: "Exploring", items: ["Offline mode", "Public API", "Desktop app"] },
] as const;
