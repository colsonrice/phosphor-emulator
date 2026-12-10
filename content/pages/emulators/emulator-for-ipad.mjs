export default {
  path: "/emulator-for-ipad/",
  section: "emulators",
  order: 5,
  schema: "software",
  kicker: "Emulator",
  title: "GBA, Game Boy and DS emulator for iPad | Phosphor",
  description: "Phosphor is a free emulator for iPad that plays Game Boy, Game Boy Color, GBA and Nintendo DS games, with Split View, Stage Manager and up to 120 Hz.",
  h1: "Your iPad makes a very large Game Boy",
  card: { title: "iPad", text: "Four systems on the big screen, with Split View and controller support." },
  lede: [
    "Phosphor is a free GBA, Game Boy and DS emulator for iPad. It's the same app as on iPhone, with all four systems, on a screen several times the size of the original.",
    "Prop the iPad up, pair a controller, and it starts to feel less like a handheld and more like a small console.",
  ],
  facts: [
    ["Systems", "Game Boy, Game Boy Color, GBA and DS"],
    ["Display", "Up to 120 Hz on ProMotion"],
    ["Multitasking", "Split View and Stage Manager"],
    ["Requires", "iPadOS 17 or later"],
  ],
  sections: [
    {
      h2: "What the bigger screen is good for",
      blocks: [
        "Pixel art holds up well at size. On an iPad you can see what each of the 6 [display filters](/features/display-filters/) is doing, from Pixel Perfect to the curved, glowing CRT. They preview live over your game, so you can pick by eye.",
        { ul: [
          "**ProMotion.** On iPads with a ProMotion display, Phosphor runs at up to 120 Hz.",
          "**Split View and Stage Manager.** Keep a guide, a map or your notes open beside the game.",
          "**Landscape full screen.** The picture fills the height of the screen and the controls float over it. Controls Opacity runs from 0 to 100%, so you decide how visible they are.",
          "**Two DS screens with room to spare.** Dual-screen DS layouts have much more space on a tablet.",
        ] },
      ],
    },
    {
      h2: "Put the iPad down, pick up a controller",
      blocks: [
        "Holding a tablet by its edges gets tiring. Phosphor works with MFi, Xbox, PlayStation and Nintendo Switch controllers once they're paired over Bluetooth, and every button can be remapped. The on-screen buttons can hide while you use one.",
        "Got a hardware keyboard attached? That works as well, and the keys are remappable.",
        "If you'd rather stay on the glass, you can change the button layout, button size and shoulder button size. See [controllers](/features/controllers/) and [touch controls](/features/touch-controls/) for the options.",
      ],
    },
    {
      h2: "One emulator for iPad, four systems",
      blocks: [
        { table: {
          head: ["System", "Files", "Worth knowing"],
          rows: [
            ["Game Boy", "`.gb`", "About 30 seconds of rewind. [Game Boy on Phosphor](/game-boy-emulator-iphone/)"],
            ["Game Boy Color", "`.gbc`", "Cartridge clocks are emulated. [Game Boy Color on Phosphor](/game-boy-color-emulator-iphone/)"],
            ["Game Boy Advance", "`.gba`", "No BIOS file needed. [GBA on Phosphor](/gba-emulator-iphone/)"],
            ["Nintendo DS", "`.nds`", "Single or dual screen, touch and microphone. [DS on Phosphor](/nintendo-ds-emulator-iphone/)"],
          ],
        } },
        "Rewind, save states, fast-forward, cheat codes and ROM hack patching work on all four. Gen1Recomp and its mods are on iPad too.",
      ],
    },
    {
      h2: "How to start",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). If you already have it on your iPhone, it's the same free download.",
          "Add your own games. Tap Add in the library and choose files from the Files app or iCloud Drive. For a whole collection, use Bulk Import Game Files or ZIPs, or Import Game Folder. [The guide to adding games](/guides/add-games/) walks through each way.",
          "Tap a game to play. Use search, platform filters and Favorites to keep a big library tidy.",
        ] },
        { note: "Phosphor doesn't include games. Bring your own legally obtained game files." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        { ul: [
          "Your saves can sync between iPad, iPhone and Mac with [iCloud saves](/features/icloud-saves/). Game files don't sync, so add your games on each device.",
          "There's no automatic box art on iPad. Use Change Artwork to pick a picture of your own for any game.",
          "Game Boy palettes, color correction and screen bezels are Mac-only extras.",
          "Screenshots save to Photos. There's no video recording on iPad.",
          "Nothing plays over the internet. Link Cable and trading work on your local Wi-Fi network.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Is there a GBA emulator for iPad?", a: "Yes. Phosphor plays Game Boy Advance games on iPad with rewind, save states and controller support, and it's free on the App Store." },
    { q: "Can I play DS games on an iPad?", a: "Yes. Phosphor opens `.nds` files on iPad with single-screen or dual-screen layouts, and no BIOS or firmware is needed." },
    { q: "Does Phosphor work in Split View?", a: "Yes. It supports both Split View and Stage Manager, so the game can share the screen with another app." },
    { q: "Can I use a keyboard to play on iPad?", a: "Yes. Hardware keyboards work, and you can remap the keys. Game controllers work too." },
    { q: "Do my iPhone saves show up on my iPad?", a: "They can. Turn on Sync Saves to iCloud on both devices, signed in to the same Apple Account, and add your game files to each." },
  ],
  related: ["/features/controllers/", "/nintendo-ds-emulator-iphone/", "/emulator-for-mac/"],
  cta: { heading: "Go big, then go play.", text: "Phosphor is free on the App Store for iPad. No ads, no account and no in-app purchases." },
};
