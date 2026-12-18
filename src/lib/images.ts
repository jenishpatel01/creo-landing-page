/*
 * Every photo on the page, in one place, so a template buyer can swap them in a single file.
 * Demo images are hot-linked from Unsplash (https://unsplash.com/license): free for commercial use,
 * no attribution required. They are not bundled with the template. See IMAGE-CREDITS.md.
 * No photo here shows a company logo, a product brand or someone else's artwork.
 */

export type Photo = { src: string; alt: string };

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;
const p = (id: string, alt: string): Photo => ({ src: u(id), alt });

export const IMG = {
  violetWave: p("1620641788421-7a1c342ea42e", "Abstract violet wave with a hot-pink glow"),
  darkGlow: p("1614851099511-773084f6911d", "Deep navy gradient glowing red at the edge"),
  sketches: p("1635070041078-e363dbe005cb", "White chalk diagrams and sketches on a black board"),
  ribbon3d: p("1617791160505-6f00504e3519", "3D render of a twisting violet and blue ribbon"),
  neonGradient: p("1604076913837-52ab5629fba9", "Bright pink, violet and white light gradient"),
  particles: p("1563089145-599997674d42", "Pink and violet light with glittering particles"),
  circuit: p("1550751827-4bd374c3f58b", "Glowing circuit board in the dark"),
  castle: p("1518709268805-4e9042af9f23", "Misty stone castle gate"),
  nebula: p("1462331940025-496dfbfc7564", "Bubble nebula in deep space"),
  code: p("1515879218367-8466d910aaa4", "Colourful code on a dark screen"),
  arcade: p("1511512578047-dfb367046420", "Arcade room lit by neon screens"),
  studio: p("1598488035139-bdbb2231ce04", "Music studio with guitars and a mixing desk in warm light"),
  micNeon: p("1516280440614-37939bbacd81", "Microphone on a stand in a dark room"),
  dj: p("1470225620780-dba8ba36b745", "DJ's hand on decks under violet light"),
  performer: p("1493225457124-a3eb161ffa5f", "Performer with a raised hand in stage smoke"),
  concert: p("1514525253161-7a46d19cd819", "Concert crowd under colourful stage lights"),
  clapper: p("1485846234645-a62644f84728", "A clapperboard held up in the desert"),
  projector: p("1478720568477-152d9b164e26", "Film projector beaming light through smoke"),
  cinemaSeats: p("1489599849927-2ee91cede3ba", "Rows of red cinema seats in the dark"),
  filmReels: p("1440404653325-ab127d49abc1", "Vintage film reels and projectors"),
  audience: p("1517604931442-7e0c8ed2963c", "Audience in a packed cinema"),
  inkCloud: p("1541701494587-cb58502866ab", "Clouds of blue and orange ink swirling in water"),
  neonCorridor: p("1500462918059-b1a0cb512f1d", "Corridor glowing pink and red"),
  aurora: p("1507908708918-778587c9e563", "Teal aurora streaks across a starry sky"),
  fluid3d: p("1636955779321-819753cd1741", "3D render of glossy flowing colour shapes"),
  aiType: p("1677442136019-21780ecad995", "3D render of the letters AI on a wired floor"),
  tealRibbon: p("1618172193622-ae2d025f4032", "3D teal and green twisted ribbon"),
  starPeaks: p("1519681393784-d120267933ba", "Milky Way over snowy mountain peaks"),
  galaxy: p("1502134249126-9f3755a50d78", "Galaxy core glowing among stars"),
  auroraSnow: p("1531366936337-7c912a4589a7", "Violet and green aurora over a snowfield"),
  tokyoDusk: p("1536098561742-ca998e48cbcc", "Tokyo Tower at dusk with reflections on a wet street"),
  neonStreet: p("1519608487953-e999c86e7455", "Empty city street glowing violet and blue at night"),
  starLake: p("1534447677768-be436bb09401", "Sailboat on a lake reflecting a starry sky"),
  orbit: p("1446776811953-b23d57bd21aa", "Earth seen from orbit beside a spacecraft"),
  inkMarble: p("1574169208507-84376144848b", "Pink and teal ink marbling like a stormy sea"),
  fluidStripes: p("1604871000636-074fa5117945", "Fluid art in blue, coral and black stripes"),
  liquidMagenta: p("1549490349-8643362247b5", "Swirls of magenta and violet liquid paint"),
  // people (sample creators: the names and stories next to these photos are invented)
  portraitMaya: p("1531123897727-8f129e1688ce", "Portrait of a woman in a white shirt"),
  portraitTheo: p("1500648767791-00dcc994a43e", "Portrait of a smiling man in a grey sweater"),
  portraitAiko: p("1534528741775-53994a69daeb", "Portrait of a woman lit in blue"),
  portraitSol: p("1438761681033-6461ffad8d80", "Portrait of a woman by a lake"),
  // food
  bowl: p("1512621776951-a57141f2eefd", "A colourful vegetable bowl"),
  spread: p("1504674900247-0877df9cc836", "Plates of food on a wooden table"),
  brunch: p("1490645935967-10de6ba17061", "Brunch bowl with eggs and avocado"),
} satisfies Record<string, Photo>;

export type ImgKey = keyof typeof IMG;
