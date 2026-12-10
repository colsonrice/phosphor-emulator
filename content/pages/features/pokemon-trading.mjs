export default {
  path: "/features/pokemon-trading/",
  section: "features",
  order: 12,
  schema: "software",
  kicker: "Feature",
  title: "Trade Pokémon on an iPhone emulator | Phosphor",
  description: "Trade Pokémon with a friend on the same Wi-Fi, or between two of your own games on one iPhone. Trade evolutions, Time Capsule and a 24-hour undo included.",
  h1: "Pokémon trading, with or without a friend",
  card: { title: "Pokémon trading", text: "Trade with a friend nearby, or between your own games." },
  lede: [
    "Some Pokémon only evolve when you trade them. Others only appear in the version you didn't buy. That used to mean two consoles, a cable and a patient friend.",
    "In Phosphor you can trade with a friend's phone on the same Wi-Fi, or between two of your own games on one device. No cable, and no second phone if you don't have one.",
  ],
  facts: [
    ["Friend Trade", "2 devices, same Wi-Fi"],
    ["Trade With Your Own Game", "1 device"],
    ["Undo", "Available for 24 hours"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "Four ways to trade Pokémon on an iPhone emulator",
      blocks: [
        { specs: [
          ["Friend Trade", "Trade with a friend's device on the same Wi-Fi, without walking to the in-game Cable Club."],
          ["Trade With Your Own Game", "Move a Pokémon between two of your own games on one device."],
          ["Link Cable", "The classic way: connect two devices and trade inside the game's Cable Club. See [Link Cable](/features/link-cable/)."],
          ["DS Wireless Link", "For Nintendo DS games: a second DS game runs on the same device as a second console."],
        ] },
      ],
    },
    {
      h2: "Friend Trade",
      blocks: [
        "Friend Trade skips the walk. You and a friend connect over the same Wi-Fi network and trade a Pokémon directly, with no trip to the Cable Club on either side.",
        "It works with 11 games: Pokémon Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald.",
        { ul: [
          "**Trade evolutions.** A Pokémon that evolves by trade evolves when you trade it.",
          "**Time Capsule.** Cross-generation trades between Gen 1 games (Red, Blue, Yellow) and Gen 2 games (Gold, Silver, Crystal).",
          "**Undo.** Changed your mind, or traded the wrong one? An undo is available for 24 hours.",
        ] },
        { note: "Friend Trade supports English and Japanese game releases only. It's local, too: both devices need to be on the same Wi-Fi network." },
        "The [trading guide](/guides/trade-pokemon/) has the steps.",
      ],
    },
    {
      h2: "Trade With Your Own Game: trade evolutions by yourself",
      blocks: [
        "No friend nearby? Not a problem. Trade With Your Own Game moves a Pokémon between two of your own games on one device.",
        "This is how you finish trade evolutions alone, and how you move version exclusives from one game to another. You need both games in your library, since Phosphor doesn't include any.",
        "Phosphor tells you that both save files will be written. As with Friend Trade, an undo is available for 24 hours.",
        "The guide to [trade evolutions by yourself](/guides/trade-evolutions-by-yourself/) goes through it from start to finish.",
      ],
    },
    {
      h2: "DS games: DS Wireless Link",
      blocks: [
        "Nintendo DS games traded wirelessly, so Phosphor gives them a second console to talk to. DS Wireless Link runs a second DS game from your library on the same device, and the two games can trade or battle.",
        { ul: [
          "It links two games on one device. It doesn't connect two phones.",
          "Save states and rewind are off while the games are linked.",
          "DS games run on iPhone and iPad only, so DS Wireless Link does too.",
        ] },
        "More about DS on the [Nintendo DS](/features/nintendo-ds/) page.",
      ],
    },
    {
      h2: "The limits, plainly",
      blocks: [
        { ul: [
          "**No online trading.** Every kind of trade here is local. Nothing goes over the internet.",
          "**iPhone, iPad and Mac.** Trading isn't on Apple Watch.",
          "**Not in Hardcore Mode.** RetroAchievements Hardcore Mode turns trades off.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Can I trade Pokémon with myself on one iPhone?", a: "Yes. Trade With Your Own Game moves a Pokémon between two of your own games on one device. You don't need a second phone." },
    { q: "Do trade evolutions work on an emulator?", a: "In Phosphor, yes. Friend Trade includes trade evolutions, and Trade With Your Own Game lets you finish them by yourself." },
    { q: "Can I trade Pokémon over the internet?", a: "No. Trades are local: a friend's device on the same Wi-Fi network, or two games on your own device." },
    { q: "Can I undo a trade?", a: "Yes. Friend Trade and Trade With Your Own Game both have an undo that's available for 24 hours." },
    { q: "Which Pokémon games support Friend Trade?", a: "Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald, in their English and Japanese releases." },
  ],
  related: ["/guides/trade-pokemon/", "/guides/trade-evolutions-by-yourself/", "/features/link-cable/"],
  cta: { heading: "Go evolve that Haunter.", text: "Phosphor is free on the App Store. Bring your own games, and a friend if you have one." },
};
