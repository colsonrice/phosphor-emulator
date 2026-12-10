export default {
  path: "/emulator-for-mac/",
  section: "emulators",
  order: 6,
  schema: "software",
  kicker: "Emulator",
  title: "GBA and Game Boy emulator for Mac | Phosphor",
  description: "Phosphor is a free, native GBA and Game Boy emulator for Mac. Rewind, save states and iCloud saves, plus Mac-only extras like run-ahead and GIF clips.",
  h1: "A Game Boy emulator that feels at home on a Mac",
  card: { title: "Mac", text: "A native Mac app for Game Boy, Game Boy Color and GBA games." },
  lede: [
    "Phosphor for Mac is a real native Mac app, not an iPad app in a window. It plays Game Boy, Game Boy Color and Game Boy Advance games on macOS 14 or later, and it's free.",
    "It also has a set of tools the iPhone app doesn't. The Mac is where Phosphor lets you tinker.",
  ],
  facts: [
    ["Systems", "Game Boy, Game Boy Color and GBA"],
    ["Requires", "macOS 14 or later"],
    ["App type", "Native Mac app"],
    ["Price", "Free, no ads"],
  ],
  sections: [
    {
      h2: "What only the Mac app has",
      blocks: [
        "Some features make more sense with a keyboard and a big display, so they live here.",
        { specs: [
          ["Run-ahead", "Cuts input lag, so the game responds sooner after you press a button."],
          ["Record Clip", "Records a GIF clip of your game."],
          ["Game Boy palettes", "Pocket Gray, DMG Green, Phosphor, Amber and Ice."],
          ["Picture options", "Color correction, frame blending and screen bezels."],
          ["Memory search", "Tools for searching a running game's memory."],
          ["Automatic box art", "The library can fetch box art for your games."],
          ["Desk comforts", "Global hotkeys, an input display, and a choice of audio output device and volume."],
        ] },
      ],
    },
    {
      h2: "What carries over from iPhone",
      blocks: [
        "What you'd want from a GBA emulator for Mac is here too.",
        { ul: [
          "**[Rewind](/features/rewind/)** and **[save states](/features/save-states/)**, with 10 manual slots and automatic saves.",
          "**[Fast-forward](/features/fast-forward/)** at 2, 3, 4, 5, 8, 10 and 15×.",
          "**[Controllers](/features/controllers/)** and the Mac's own key bindings.",
          "**[Cheat codes](/features/cheats/)** and optional **RetroAchievements**.",
          "**Link Cable and Pokémon trading** with another device on the same Wi-Fi network.",
          "**Shiny Hunt** and **ROM hack patching**, through Apply Patch.",
        ] },
        "Turn on Sync Saves to iCloud and your saves follow you between the Mac and your iPhone. Start a game on the train and carry on at your desk. [How iCloud saves work](/features/icloud-saves/).",
      ],
    },
    {
      h2: "How to start on a Mac",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). One download covers Mac, iPhone, iPad and Apple Watch.",
          "Add your own `.gb`, `.gbc` or `.gba` files to the library. If the adding part is new to you, start with the [guide to adding games](/guides/add-games/).",
          "Open a game and play with the keyboard, or connect a controller.",
        ] },
        "There's a longer walkthrough in [playing on Mac](/guides/play-on-mac/).",
        { note: "Phosphor doesn't include games. Bring your own legally obtained game files, from cartridges you own." },
      ],
    },
    {
      h2: "Good to know: what isn't on Mac",
      blocks: [
        "The Mac app plays the Game Boy family. These parts of the iPhone and iPad app aren't here.",
        { ul: [
          "**Nintendo DS.** DS games play on iPhone and iPad only.",
          "**Gen1Recomp.** The engine that runs supported Pokémon games natively is on iPhone and iPad only.",
          "**Discover mods.** The in-app mod browser isn't on Mac either.",
          "**Auto-play.** Letting the app play for you is an iPhone and iPad feature.",
        ] },
        "If you want any of those, the same free download runs on your iPhone or iPad, and your saves can sync across.",
        "As on every device, game files don't sync through iCloud. Add your games on the Mac as well.",
      ],
    },
  ],
  faq: [
    { q: "Is there a GBA emulator for Mac on the App Store?", a: "Yes. Phosphor is a free, native Mac app on the App Store for macOS 14 or later. It plays Game Boy Advance, Game Boy and Game Boy Color games." },
    { q: "Is the Mac version an iPad app?", a: "No. It's a native Mac app with its own key bindings, global hotkeys and Mac-only features such as run-ahead and GIF clip recording." },
    { q: "Can I play Nintendo DS games on Mac with Phosphor?", a: "No. DS support is on iPhone and iPad only. The Mac app plays Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Do I need a BIOS file on Mac?", a: "No. The Mac app doesn't need a BIOS file for any system it plays. Add a game and it starts." },
    { q: "Do I have to pay again for the Mac app?", a: "No. Phosphor is free, and one download covers iPhone, iPad, Mac and Apple Watch." },
  ],
  related: ["/guides/play-on-mac/", "/features/icloud-saves/", "/gba-emulator-iphone/"],
  cta: { heading: "Make room in the Dock.", text: "Phosphor is free on the App Store for Mac. No ads, no account, no tracking." },
};
