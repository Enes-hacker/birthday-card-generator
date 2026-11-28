// Themes ("environments") and their card designs.
// Image sources:
//  - photo: free Unsplash photos (https://unsplash.com/license), served from the Unsplash CDN
//  - wm:    public-domain 1950s postcards from Wikimedia Commons (Tichnor Brothers / Boston Public Library and others)
//  - img:   original scenes rendered for this app (assets/), no third-party rights

const unsplash = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const commons = (p, w) => {
  const file = p.split("/").pop();
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${p}/${w <= 500 ? 500 : 1280}px-${file}`;
};

export const THEMES = {
  vice: {
    id: "vice",
    label: "GTA VI",
    brand: "BIRTHDAY",
    badge: "VI",
    tagline: "Pink supercars, Ocean Drive neon and palm-tree sunsets. Leonida-grade birthday energy.",
    colors: ["#ff2bd6", "#ff8a3d", "#22e4ff", "#ffe14d", "#b44dff"],
    fx: "vice",
    designs: [
      { id: "supercar", name: "Pink Supercar", photo: "1613107292856-1d17447c76fd" },
      { id: "oceandrive", name: "Ocean Drive", photo: "1779333466753-772495d49426" },
      { id: "cadillac", name: "Pink Cadillac", photo: "1495236698374-12a308600d13" },
      { id: "skyline", name: "Vice Skyline", photo: "1719422244246-93f887d610fc" },
      { id: "flamingo", name: "Neon Flamingo", photo: "1549015242-f5e61ecffd5e" },
      { id: "nights", name: "Neon Nights", photo: "1652112428671-fceb3e666710" },
      { id: "midnight", name: "Midnight Run", photo: "1665892124823-58ebd88ada72" },
      { id: "sunset", name: "Sunset Palms", photo: "1523595857-fe9ee689f76f" },
    ],
  },
  matrix: {
    id: "matrix",
    label: "Matrix",
    brand: "BIRTHDAY.EXE",
    badge: "01",
    tagline: "Green rain, black terminals. Take the pill and decode a birthday that bends reality.",
    colors: ["#00ff66", "#7dffb0", "#00c94f", "#d6ffe6"],
    fx: "matrix",
    designs: [
      { id: "rain", name: "Code Rain", img: "assets/matrix/rain.jpg" },
      { id: "pills", name: "Red or Blue", img: "assets/matrix/pills.jpg" },
      { id: "cake", name: "Digital Cake", img: "assets/matrix/cake.jpg" },
      { id: "tunnel", name: "The Tunnel", img: "assets/matrix/tunnel.jpg" },
      { id: "city", name: "Code City", img: "assets/matrix/city.jpg" },
      { id: "horizon", name: "The Construct", img: "assets/matrix/horizon.jpg" },
    ],
  },
  pana: {
    id: "pana",
    label: "1950s Panavision",
    brand: "BIRTHDAY PICTURES",
    badge: "1955",
    tagline: "Real 1950s chrome postcards, filmed in glorious Super Panavision 70. Drive-ins, diners and Main Street neon.",
    colors: ["#ffcf5a", "#ff5a4e", "#5ee0d0", "#fff3d6", "#ff9ec7"],
    fx: "pana",
    designs: [
      { id: "drivein", name: "Drive-In Diner", wm: "b/b6/Barr%27s_Drive-In_Restaurant_%2891128%29.jpg" },
      { id: "theatre", name: "Picture Show", wm: "e/ec/Harbor_Theatre_at_night%2C_Stone_Harbor%2C_N._J._%288532211706%29.jpg" },
      { id: "mainstreet", name: "Main Street Nights", wm: "b/b0/Main_Street_at_night%2C_Waterville%2C_Maine_%2887285%29.jpg" },
      { id: "fremont", name: "Glitter Gulch", wm: "8/8e/Looking_west_on_Fremont_Street_towards_Union_Pacific_Station_at_night%2C_Las_Vegas%2C_Nevada_%2874677%29.jpg" },
      { id: "collins", name: "Miami Beach '55", wm: "7/79/Miami_Beach_-_Collins_Avenue_at_night.jpg" },
      { id: "motel", name: "Poolside Motel", wm: "4/4f/Miami_Beach_-_Motel_Ankara_04.jpg" },
      { id: "hotshoppe", name: "Car-Hop Stop", wm: "b/b5/The_Hot_Shoppes_drive-in_restaurants_A.jpg" },
      { id: "martinique", name: "Hotel Martinique", wm: "c/ce/Miami_Beach_-_Hotel_Martinique.jpg" },
    ],
  },
  fight: {
    id: "fight",
    label: "Fight Club",
    brand: "BIRTHDAY CLUB",
    badge: "#1",
    tagline: "Rule #1: you DO talk about birthday club. Their name, pressed into a bar of pink soap.",
    colors: ["#f4a7b9", "#d9e07a", "#efe6cf", "#c0392b"],
    fx: "fight",
    designs: [
      { id: "basement", name: "The Basement", photo: "1646184466560-f81b1e495604" },
      { id: "bulb", name: "Bare Bulb", photo: "1632192723887-8c17ac5050ce" },
      { id: "boiler", name: "Boiler Room", photo: "1710964821010-cd96202b09c4" },
      { id: "concrete", name: "Concrete", photo: "1580824469841-49c0f1401393" },
      { id: "street", name: "Wet Street", photo: "1585743878412-0f7fe6b568e9" },
      { id: "house", name: "The Old House", photo: "1577038549366-5ecd0dcb2775" },
    ],
  },
  blocks: {
    id: "blocks",
    label: "Block World",
    brand: "BLOCK PARTY",
    badge: "XP",
    tagline: "A whole world of blocks: grass, torches, diamond caves and a cake you can mine.",
    colors: ["#5fbf3a", "#ffe23d", "#4fe3e0", "#c8865a", "#ffffff"],
    fx: "blocks",
    designs: [
      { id: "plains", name: "Sunny Plains", img: "assets/blocks/plains.jpg" },
      { id: "cake", name: "Cake Block", img: "assets/blocks/cake.jpg" },
      { id: "night", name: "Torch Night", img: "assets/blocks/night.jpg" },
      { id: "cave", name: "Diamond Cave", img: "assets/blocks/cave.jpg" },
      { id: "sunset", name: "Sunset Shore", img: "assets/blocks/sunset.jpg" },
      { id: "snow", name: "Aurora Peaks", img: "assets/blocks/snow.jpg" },
    ],
  },
  bricks: {
    id: "bricks",
    label: "Brick Build",
    brand: "BRICK PARTY",
    badge: "2×4",
    tagline: "Snap, stack, celebrate. A birthday built one plastic brick at a time.",
    colors: ["#d01012", "#f2cd37", "#0055bf", "#237841", "#fe8a18", "#c870a0"],
    fx: "bricks",
    designs: [
      { id: "cake", name: "Brick Cake", img: "assets/bricks/cake.jpg" },
      { id: "rainbow", name: "Rainbow Pile", img: "assets/bricks/rainbow.jpg" },
      { id: "city", name: "Brick City", img: "assets/bricks/city.jpg" },
      { id: "wall", name: "Party Wall", img: "assets/bricks/wall.jpg" },
      { id: "baseplate", name: "Garden Plate", img: "assets/bricks/baseplate.jpg" },
      { id: "scatter", name: "Spilled Bricks", img: "assets/bricks/scatter.jpg" },
    ],
  },
  party: {
    id: "party",
    label: "Neon Party",
    brand: "GLOW PARTY",
    badge: "★",
    tagline: "Classic birthday glow: neon signs, candles, confetti and fireworks.",
    colors: ["#ff3ea5", "#3ef0ff", "#c6ff3e", "#ffe03e", "#a35bff"],
    fx: "party",
    designs: [
      { id: "candles", name: "Candle Glow", photo: "1464349153735-7db50ed83c84" },
      { id: "confetti", name: "Confetti Night", photo: "1492684223066-81342ee5ff30" },
      { id: "script", name: "Neon Script", photo: "1607977166054-ba266c446ba3" },
      { id: "sign", name: "Silver Sign", photo: "1765947379029-3ee784b877a7" },
      { id: "curtain", name: "Glitter Curtain", photo: "1761300725208-e8f92da35f5c" },
      { id: "sky", name: "Fireworks Sky", photo: "1546271876-af6caec5fae5" },
    ],
  },
  cyber: {
    id: "cyber",
    label: "Cyber 2099",
    brand: "B-DAY//2099",
    badge: "2099",
    tagline: "Rain-soaked megacity, holograms and chrome. Your birthday, uplinked.",
    colors: ["#00f0ff", "#ff2a6d", "#f9f871", "#7a5cff"],
    fx: "cyber",
    designs: [
      { id: "district", name: "Rain District", photo: "1601042879364-f3947d3f9c16" },
      { id: "alley", name: "Neon Alley", photo: "1519608487953-e999c86e7455" },
      { id: "megacity", name: "Megacity", photo: "1557515126-1bf9ada5cb93" },
      { id: "drift", name: "Violet Drift", photo: "1629935389411-1bb0ae0d1ffe" },
      { id: "street", name: "Blade Street", photo: "1541702467897-41915a07d3a7" },
      { id: "haze", name: "Synth Haze", photo: "1563089145-599997674d42" },
    ],
  },
};

export const THEME_ORDER = ["vice", "matrix", "pana", "fight", "blocks", "bricks", "party", "cyber"];
export const DEFAULT_THEME = "vice";

export const LIMITS = { name: 32, from: 32, msg: 140 };

export function photoUrl(design, w = 1400) {
  if (design.img) return new URL(w <= 500 ? design.img.replace(/\.jpg$/, "-sm.jpg") : design.img, document.baseURI).href;
  if (design.wm) return commons(design.wm, w);
  return unsplash(design.photo, w);
}

export function getTheme(id) {
  return THEMES[id] || THEMES[DEFAULT_THEME];
}

export function getDesign(theme, id) {
  return theme.designs.find((d) => d.id === id) || theme.designs[0];
}
