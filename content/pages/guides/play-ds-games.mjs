export default {
  path: "/guides/play-ds-games/",
  section: "guides",
  order: 12,
  schema: "article",
  kicker: "Guide",
  title: "How to play DS games on iPhone and iPad | Phosphor",
  description: "Play Nintendo DS games on iPhone or iPad with Phosphor: import a .nds file, choose one screen or two, and use touch, the microphone and the lid. No BIOS.",
  h1: "How to play DS games on iPhone and iPad",
  card: { title: "Play DS games", text: "Import a .nds file and play with one screen or two." },
  lede: [
    "By the end of this guide you'll have a Nintendo DS game running on your iPhone or iPad, with both screens, touch, the microphone and your saves all working.",
    "You need Phosphor, which is free, and your own `.nds` game file. You don't need a BIOS or firmware file.",
  ],
  facts: [
    ["Game files", ".nds"],
    ["BIOS", "Not needed"],
    ["Devices", "iPhone and iPad"],
    ["Fast-forward", "Up to 3×"],
  ],
  sections: [
    {
      h2: "Add a DS game",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It needs iOS 17 or iPadOS 17 or later.",
          "Put your `.nds` file somewhere your device can reach it: the Files app, iCloud Drive or AirDrop.",
          "In Phosphor's library, tap **Add** and choose the file. Or open the file from Files, AirDrop or Mail, and it opens in Phosphor.",
          "Tap the game to play. There's no BIOS to find and nothing else to set up.",
        ] },
        "A `.zip` with the game inside works too. For more ways to import, see [how to add games](/guides/add-games/).",
        { note: "Phosphor doesn't include games. Use files from cartridges you own. Here's [how to back up your cartridges](/guides/back-up-your-cartridges/)." },
      ],
    },
    {
      h2: "Choose one screen or two",
      blocks: [
        "A DS has two screens and your phone has one. Phosphor lets you decide how to see them.",
        { ol: [
          "Start the game. It opens on a focused single screen.",
          "To see both screens at once, open the menu and switch to both screens.",
          "Swap screens when the action moves to the other one.",
          "Turn your device to play in portrait or landscape. There are layouts for both.",
        ] },
        "The touch screen works the way you'd expect: touch it with your finger where you'd have used the stylus.",
        "On an iPhone Duo, the DS gets one screen on each side of the fold, with the controls beside the touch screen. More on the [iPhone Duo page](/iphone-duo-emulator/).",
      ],
    },
    {
      h2: "Use the microphone, the lid and the clock",
      blocks: [
        "Some DS games use more than buttons. Phosphor covers those parts of the console too.",
        { specs: [
          ["Microphone", "When a game asks you to blow, use **Blow into Microphone**."],
          ["Lid", "Some games want you to close the DS. Phosphor can close the lid. On an iPhone Duo, closing the phone does it."],
          ["Clock", "There's a **DS Clock** setting for games that care what time it is."],
          ["GBA Slot", "Put a GBA game in the slot. That's how Pal Park works."],
        ] },
      ],
    },
    {
      h2: "Save, rewind and use cheats",
      blocks: [
        "Save in the game, the way you would on the console. Phosphor adds a few tools on top.",
        { ul: [
          "**Save states.** Freeze the game at any moment and come back later. [More about save states](/features/save-states/).",
          "**Rewind.** Hold the rewind button under the screen to go back about 15 seconds, depending on the game.",
          "**Fast-forward.** DS games run from 1× to 3×.",
          "**Cheats.** Add your own Action Replay DS codes from the in-game menu. There's no built-in cheat database.",
          "**iCloud saves.** Your DS saves can sync between your iPhone and iPad.",
        ] },
        "Coming from another emulator? Your `.sav` files work here, and so do `.dsv` saves from DeSmuME and DraStic. See [how to move your saves](/guides/move-saves-from-another-emulator/).",
      ],
    },
    {
      h2: "What isn't supported",
      blocks: [
        "Better to know now than an hour in.",
        { ul: [
          "No online play, no Nintendo Wi-Fi Connection and no DS Download Play.",
          "No DSi features.",
          "No RetroAchievements for DS games.",
          "No DS on Mac or Apple Watch. DS is on iPhone and iPad only.",
        ] },
        "Two phones can't link DS games with each other. What Phosphor has instead is DS Wireless Link: a second DS game from your library runs on the same device as a second console, so the two games can trade or battle. Save states and rewind are off while you're linked.",
      ],
    },
  ],
  faq: [
    { q: "Do I need a DS BIOS or firmware file?", a: "No. Phosphor has its own built-in replacement, so you only need your game file." },
    { q: "Can I play DS games on a Mac or Apple Watch?", a: "No. DS games play on iPhone and iPad. The Mac and Apple Watch apps play Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Can I trade Pokémon between two DS games?", a: "Yes, on one device. DS Wireless Link runs a second DS game from your library alongside the first, so the two can trade or battle." },
    { q: "Can I use cheats in DS games?", a: "Yes. Open Cheats from the in-game menu and add your own Action Replay DS codes. There's no built-in cheat database." },
    { q: "Can I see both DS screens at once?", a: "Yes. A game opens on a single focused screen. Switch to both screens from the menu, and swap them when you need to." },
  ],
  related: ["/nintendo-ds-emulator-iphone/", "/features/nintendo-ds/", "/guides/add-games/"],
  cta: { heading: "Two screens, one pocket.", text: "Phosphor is free on the App Store for iPhone and iPad. Bring your own games." },
};
