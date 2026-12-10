export default {
  path: "/pokemon-emulator-iphone/",
  section: "emulators",
  order: 9,
  schema: "software",
  kicker: "Emulator",
  title: "Pokémon emulator for iPhone: play your games | Phosphor",
  description: "Play the Pokémon cartridges you own on iPhone with Phosphor, a free emulator with trading, Shiny Hunt, a working clock and mods. No games are included.",
  h1: "Your Pokémon cartridges, on your iPhone",
  card: { title: "Pokémon games", text: "Play the Pokémon cartridges you own, with trading, Shiny Hunt and mods." },
  lede: [
    "If you own the cartridges, Phosphor plays them. It's a free emulator for iPhone that runs Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games from your own game files.",
    "Phosphor doesn't include any Pokémon game, or any game at all. What it adds is everything around yours: trading without a second console, Shiny Hunt, a working clock and mods.",
  ],
  facts: [
    ["Generations 1 and 2", "Game Boy and Game Boy Color"],
    ["Generation 3", "Game Boy Advance"],
    ["DS era", "`.nds` on iPhone and iPad"],
    ["Games included", "None. Bring your own."],
  ],
  sections: [
    {
      h2: "Which games play where",
      blocks: [
        { table: {
          head: ["Your games", "System", "Plays on"],
          rows: [
            ["Red, Blue and Yellow", "Game Boy", "iPhone, iPad, Mac and Apple Watch"],
            ["Gold, Silver and Crystal", "Game Boy Color", "iPhone, iPad, Mac and Apple Watch"],
            ["Ruby, Sapphire, Emerald, FireRed and LeafGreen", "Game Boy Advance", "iPhone, iPad, Mac and Apple Watch"],
            ["Nintendo DS games, such as SoulSilver", "Nintendo DS", "iPhone and iPad"],
          ],
        } },
        "No BIOS file is needed for any of them. On iPhone, every system has rewind and [save states](/features/save-states/). The cartridge clock is emulated, so day and night and time-based events work in Gold, Silver and Crystal. Clock events in Ruby, Sapphire and Emerald should behave the same way.",
      ],
    },
    {
      h2: "Trading, with a friend or by yourself",
      blocks: [
        "Trading used to need a second console. Phosphor gives you 4 ways to do it.",
        { specs: [
          ["Friend Trade", "Trade with a friend's phone on the same Wi-Fi, without walking to the Cable Club. It covers all 11 Game Boy and GBA games above, Time Capsule trades between generations 1 and 2, and trade evolutions. An undo is available for 24 hours. [More about Pokémon trading](/features/pokemon-trading/)."],
          ["Trade With Your Own Game", "Move a Pokémon between two of your own games on one iPhone. Finish trade evolutions and move version exclusives with no second phone. [Here's how](/guides/trade-evolutions-by-yourself/)."],
          ["Link Cable", "Connect two devices on the same Wi-Fi and use the in-game Cable Club. [About the Link Cable](/features/link-cable/)."],
          ["DS Wireless Link", "Run a second DS game from your library on the same device, so the two can trade or battle."],
        ] },
      ],
    },
    {
      h2: "Shiny Hunt, Gen1Recomp and ROM hacks",
      blocks: [
        "**[Shiny Hunt](/features/shiny-hunt/)** does the repetitive part for you. It looks for encounters in tall grass, on the water or at headbutt trees, runs from the ordinary ones, and stops when a shiny appears. It works in Gold, Silver, Crystal and the GBA games.",
        "**[Gen1Recomp](/gen1recomp/)** is a separate engine built into Phosphor on iPhone and iPad. It runs 11 supported games natively from your own cartridge file, which is what makes [mods](/features/mods/) possible, including voxel mods that redraw the world in 3D. FireRed, LeafGreen, Ruby, Sapphire and Emerald are experimental there.",
        { note: "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp). Phosphor integrates it independently. It isn't an official build and isn't endorsed by its authors. Phosphor includes it with written permission from BOIS CLUB GAMES." },
        "**[ROM hack patching](/features/rom-patcher/)** applies IPS, UPS, BPS and xdelta patches in the app. A patch only holds the changes, so you need your own copy of the exact game the hack was made for.",
      ],
    },
    {
      h2: "How to play Pokémon on iPhone",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It's free.",
          "Add game files from cartridges you own. Tap Add in the library and choose the file from the Files app or iCloud Drive. The [guide to adding games](/guides/add-games/) covers it step by step.",
          "Tap the game to play. To continue an old adventure, long-press the game in the library and import your `.sav` file.",
        ] },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        { ul: [
          "Phosphor is an independent app. It isn't affiliated with Nintendo or with the owners of Pokémon, and it doesn't provide games.",
          "Trading is local, on the same Wi-Fi network or the same device. There's no online trading.",
          "Friend Trade needs English or Japanese releases of the games.",
          "Shiny Hunt doesn't cover Red, Blue or Yellow, which have no shinies. On DS it works with one game: the English version of SoulSilver.",
          "In Gen1Recomp, the five generation 3 games keep a separate save for now. The other six share their save with the emulator both ways.",
          "DS games have no online features, no Download Play and no DSi features.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Can I play Pokémon on my iPhone?", a: "Yes, if you have game files from cartridges you own. Phosphor plays Game Boy, Game Boy Color, GBA and DS games." },
    { q: "Does Phosphor come with Pokémon games?", a: "No. Phosphor doesn't include any games. You bring your own legally obtained game files." },
    { q: "Can I evolve trade-evolution Pokémon without a friend?", a: "Yes. Trade With Your Own Game moves a Pokémon between two of your own games on one device, which completes trade evolutions." },
    { q: "Can I trade Pokémon online?", a: "No. Trades happen on the same Wi-Fi network or on the same device. A trade never goes over the internet." },
    { q: "How do I bring a save over from another emulator?", a: "Long-press the game in your library and choose Import .sav. You can also name the file after the game and put it in the Drop Saves Here folder, in Phosphor's folder in the Files app. [Here's the full guide](/guides/move-saves-from-another-emulator/)." },
  ],
  related: ["/features/pokemon-trading/", "/gen1recomp/", "/guides/trade-pokemon/"],
  cta: { heading: "Your team's been waiting.", text: "Phosphor is free on the App Store. No ads, no account, and no games included: those are yours." },
};
