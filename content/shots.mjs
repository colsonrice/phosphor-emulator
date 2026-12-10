/// Screenshots, and which pages show one beside their headline.
///
/// Kept apart from the page files so a new screenshot is one edit here and
/// the alt text for an image is written once. Every image shows original
/// demo art, never a commercial game.

const size = { width: 600, height: 1299 };

export const shots = {
  library: { ...size, src: "/assets/phosphor/screenshot-1.webp", alt: "Phosphor's game library on iPhone, with search, import and a resume button on the game in progress" },
  camera: { ...size, src: "/assets/phosphor/screenshot-2.webp", alt: "The Game Boy Camera running in Phosphor on iPhone, showing a black-and-white dithered photo" },
  game: { ...size, src: "/assets/phosphor/screenshot-3.webp", alt: "A Game Boy Advance game running in Phosphor on iPhone, with on-screen controls and the speed dial set to 3×" },
  skins: { ...size, src: "/assets/phosphor/screenshot-4.webp", alt: "Phosphor's controller skin picker on iPhone, showing a grid of skin designs" },
  trade: { ...size, src: "/assets/phosphor/screenshot-5.webp", alt: "Phosphor's Trade With Your Own Game screen, asking which save to trade with" },
  link: { ...size, src: "/assets/phosphor/screenshot-6.webp", alt: "Phosphor's Link Cable screen on iPhone, with Host Game and Join Game options" },
  dsDual: { ...size, src: "/assets/phosphor/screenshot-ds-dual.webp", alt: "A Nintendo DS game in Phosphor on iPhone, showing both screens stacked above the touch controls" },
  dsSingle: { ...size, src: "/assets/phosphor/screenshot-ds-single.webp", alt: "A Nintendo DS game in Phosphor's single-screen layout, with the second screen as a small preview" },
};

export const pageShots = {
  "/gba-emulator-iphone/": "game",
  "/game-boy-emulator-iphone/": "camera",
  "/game-boy-color-emulator-iphone/": "link",
  "/nintendo-ds-emulator-iphone/": "dsDual",
  "/emulator-for-ipad/": "library",
  "/pokemon-emulator-iphone/": "trade",
  "/features/fast-forward/": "game",
  "/features/controller-skins/": "skins",
  "/features/touch-controls/": "game",
  "/features/link-cable/": "link",
  "/features/pokemon-trading/": "trade",
  "/features/nintendo-ds/": "dsSingle",
  "/features/game-boy-camera/": "camera",
  "/features/library/": "library",
  "/guides/add-games/": "library",
  "/guides/play-ds-games/": "dsDual",
  "/guides/trade-pokemon/": "link",
  "/guides/trade-evolutions-by-yourself/": "trade",
};
