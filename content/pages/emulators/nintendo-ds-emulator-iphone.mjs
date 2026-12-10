export default {
  path: "/nintendo-ds-emulator-iphone/",
  section: "emulators",
  order: 4,
  schema: "software",
  kicker: "Emulator",
  title: "Nintendo DS emulator for iPhone and iPad | Phosphor",
  description: "Play your Nintendo DS games on iPhone and iPad with Phosphor. No BIOS or firmware needed, single or dual screen, touch and microphone support. Free, no ads.",
  h1: "Two screens, one iPhone",
  card: { title: "Nintendo DS", text: "DS games on iPhone and iPad, with touch, microphone and no BIOS needed." },
  lede: [
    "Yes, you can play Nintendo DS games on an iPhone or iPad. Phosphor opens your own `.nds` files, and it doesn't ask for a BIOS or firmware file first.",
    "A DS has two screens, a touch panel, a microphone and a hinge. Phosphor has an answer for each one.",
  ],
  facts: [
    ["Plays on", "iPhone and iPad"],
    ["BIOS and firmware", "Not needed"],
    ["Game files", "`.nds`"],
    ["Rewind", "About 15 seconds"],
  ],
  sections: [
    {
      h2: "How a DS fits on your screen",
      blocks: [
        "Games start on one focused screen, which suits a phone. When you need both, switch to dual-screen play from the menu, and swap the screens whenever the action moves. There are layouts for portrait and landscape.",
        { specs: [
          ["Touch screen", "Your finger is the stylus. Tap and drag on the touch screen as you would on the console."],
          ["Microphone", "When a game wants you to blow on the mic, choose Blow into Microphone."],
          ["Lid", "Close the lid when a game expects it."],
          ["Clock", "There's a DS Clock setting, for games that use the console's clock."],
          ["GBA Slot", "Put a GBA game in the slot. That's how Pal Park works."],
        ] },
        "For a tour of the layouts, see the [guide to playing DS games](/guides/play-ds-games/).",
      ],
    },
    {
      h2: "What this Nintendo DS emulator for iPhone includes",
      blocks: [
        { ul: [
          "**[Save states](/features/save-states/)** with 10 manual slots, a quick save and automatic saves.",
          "**[Rewind](/features/rewind/)** of about 15 seconds, depending on the game.",
          "**[Fast-forward](/features/fast-forward/)** from 1× to 3×.",
          "**[Cheat codes](/features/cheats/)** in Action Replay DS format. You add your own.",
          "**[ROM hack patching](/features/rom-patcher/)** in the app. Your original file stays as it was.",
          "**[iCloud saves](/features/icloud-saves/)** between your iPhone and iPad.",
        ] },
        "Coming from another DS emulator? Phosphor reads `.sav` files and `.dsv` saves, so your progress can come with you.",
      ],
    },
    {
      h2: "DS Wireless Link: a second console, same device",
      blocks: [
        "The DS talked to other DS consoles without a cable. Phosphor recreates that by running a second DS game from your library on the same device, as a second console. The two games can then trade or battle.",
        "It's built for playing both sides yourself. It doesn't connect two phones. While you're linked, save states and rewind wait until you disconnect.",
      ],
    },
    {
      h2: "How to start",
      blocks: [
        { ol: [
          "Download Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It's free on iPhone and iPad.",
          "Add your own DS games. Tap Add in the library and choose an `.nds` file from the Files app or iCloud Drive. The [guide to adding games](/guides/add-games/) has the details.",
          "Tap the game. It opens on a single screen, and both screens are one menu choice away.",
        ] },
        { note: "Phosphor doesn't include games. Use files from cartridges you own." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        "DS support has firmer limits than the Game Boy family. Here they are, plainly.",
        { ul: [
          "DS games play on iPhone and iPad only. The Mac and Apple Watch apps don't run them.",
          "There's no online play: no Nintendo Wi-Fi Connection and no DS Download Play.",
          "DSi features aren't supported.",
          "RetroAchievements doesn't cover DS games in Phosphor.",
          "Shiny Hunt works on one DS game: the English version of Pokémon SoulSilver.",
        ] },
        "One more thing, for the curious: DS emulation is built on the open-source SkyEmu core, under the MIT license, with Phosphor's own fixes on top.",
      ],
    },
  ],
  faq: [
    { q: "Do I need DS BIOS or firmware files?", a: "No. Phosphor has its own built-in replacement for the DS BIOS, so you only add the game." },
    { q: "Is there a DS emulator for iPad?", a: "Yes. The same free app plays DS games on iPad with iPadOS 17 or later. [See Phosphor on iPad](/emulator-for-ipad/)." },
    { q: "Can I see both DS screens at once?", a: "Yes. Games start on a single focused screen, and you can switch to both screens from the menu in portrait or landscape." },
    { q: "Can I trade Pokémon between two DS games?", a: "Yes, on one device. DS Wireless Link runs a second game from your library as a second console so the two can trade or battle. It doesn't link two phones." },
    { q: "Can I play DS games on a Mac?", a: "Not in Phosphor. DS games run in the iPhone and iPad app. On a Mac, Phosphor sticks to Game Boy, Game Boy Color and GBA." },
  ],
  related: ["/features/nintendo-ds/", "/guides/play-ds-games/", "/iphone-duo-emulator/"],
  cta: { heading: "Both screens are waiting.", text: "Phosphor is free on the App Store for iPhone and iPad. No ads, no account, no BIOS to find." },
};
