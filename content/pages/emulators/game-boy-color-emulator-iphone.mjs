export default {
  path: "/game-boy-color-emulator-iphone/",
  section: "emulators",
  order: 3,
  schema: "software",
  kicker: "Emulator",
  title: "Game Boy Color emulator for iPhone | Phosphor",
  description: "Phosphor is a free Game Boy Color emulator for iPhone. The cartridge clock keeps time, the Link Cable works over Wi-Fi, and rewind goes back about 30 seconds.",
  h1: "Game Boy Color on iPhone, clock and all",
  card: { title: "Game Boy Color", text: "GBC games on iPhone, with a working clock, Link Cable and Shiny Hunt." },
  lede: [
    "Phosphor is a free Game Boy Color emulator for iPhone and iPad. It plays your own `.gbc` files, and it emulates the parts of the cartridge that aren't the game, too.",
    "That includes the real-time clock, so day turns to night in your game the way it did on the cartridge.",
  ],
  facts: [
    ["Rewind", "About 30 seconds"],
    ["Real-time clock", "Emulated"],
    ["Cheat codes", "GameShark and Game Genie"],
    ["Price", "Free, no ads"],
  ],
  sections: [
    {
      h2: "The clock keeps ticking",
      blocks: [
        "Some Game Boy Color cartridges had a tiny clock inside. Pokémon Gold, Silver and Crystal used it for day and night, and for events that only happen at certain times.",
        "Phosphor emulates that clock, so day and night and time-based events work as they did on the cartridge.",
      ],
    },
    {
      h2: "What this GBC emulator for iOS gives you",
      blocks: [
        { table: {
          head: ["Feature", "On Game Boy Color"],
          rows: [
            ["Rewind", "Hold the button to run back about 30 seconds. [How rewind works](/features/rewind/)"],
            ["Save states", "10 manual slots, a quick save and two rotating automatic saves"],
            ["Fast-forward", "Up to 15×, depending on the game and device"],
            ["Cheat codes", "GameShark and Game Genie codes that you add. [About cheats](/features/cheats/)"],
            ["Link Cable", "Two devices on the same Wi-Fi network. [About the Link Cable](/features/link-cable/)"],
            ["Controllers", "MFi, Xbox, PlayStation and Nintendo Switch controllers, fully remappable"],
          ],
        } },
        "Saves can sync between your devices with [iCloud saves](/features/icloud-saves/), and all 6 display filters work with Game Boy Color games.",
      ],
    },
    {
      h2: "If you're here for Gold, Silver or Crystal",
      blocks: [
        "A lot of people are. These three games get some extra attention.",
        { ul: [
          "**Shiny Hunt.** Phosphor walks the tall grass, surfs or headbutts trees for you, runs from ordinary encounters, and stops when a shiny appears. [More about Shiny Hunt](/features/shiny-hunt/).",
          "**Friend Trade.** Swap Pokémon with a friend's phone on the same Wi-Fi, and skip the walk to the in-game Cable Club. That includes Time Capsule trades with Red, Blue and Yellow, and trade evolutions.",
          "**Trade With Your Own Game.** Send a Pokémon from one of your own games to another on the same iPhone. It's how you finish a trade evolution by yourself.",
          "**Gen1Recomp.** Open your cartridge file in a separate engine that runs the game natively and supports mods. Your in-game save carries both ways, so you can switch without losing progress. [Gen1Recomp for Gold, Silver and Crystal](/gen1recomp/gold-silver-crystal/).",
        ] },
        { note: "Gen1Recomp is on iPhone and iPad. Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp). Phosphor integrates it independently. It isn't an official build and isn't endorsed by its authors. Phosphor includes it with written permission from BOIS CLUB GAMES." },
      ],
    },
    {
      h2: "Start playing in 3 steps",
      blocks: [
        { ol: [
          "Get Phosphor, free, from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286).",
          "Add games from cartridges you own. Tap Add in the library and choose a `.gbc` or `.gb` file, or a `.zip` that contains one. [Here's the full guide to adding games](/guides/add-games/).",
          "Tap the game to play. If you have a `.sav` from the cartridge or another emulator, long-press the game in the library to import it.",
        ] },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        { ul: [
          "Phosphor doesn't include games, and no BIOS file is needed.",
          "Friend Trade works with English and Japanese game releases only.",
          "Link Cable and trading are local: same Wi-Fi network, never over the internet.",
          "Rewind and cheat codes belong to the standard emulator. They aren't available while you play in Gen1Recomp.",
          "There's no built-in cheat database.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Is there a Game Boy Color emulator for iPhone?", a: "Yes. Phosphor is a free App Store app that plays `.gbc` files from cartridges you own, on iOS 17 or later." },
    { q: "Does the real-time clock work in Gold, Silver and Crystal?", a: "Yes. Phosphor emulates the cartridge clock, so day and night and time-based events work." },
    { q: "Can I trade between Gold and Red?", a: "Yes. Friend Trade supports Time Capsule trades between generation 1 and generation 2 games, with a friend on the same Wi-Fi. [Here's how to trade](/guides/trade-pokemon/)." },
    { q: "Can I shiny hunt in Pokémon Crystal?", a: "Yes. Shiny Hunt works with Gold, Silver and Crystal. It has Normal and Turbo modes and stops when a shiny appears." },
    { q: "Will my old save file work?", a: "Standard `.sav` battery saves work across most emulators, so yours should import. Save states from a different emulator won't transfer." },
  ],
  related: ["/game-boy-emulator-iphone/", "/features/shiny-hunt/", "/gen1recomp/gold-silver-crystal/"],
  cta: { heading: "The clock's ticking. Go play.", text: "Phosphor is free on the App Store. No ads, no subscriptions and no account." },
};
