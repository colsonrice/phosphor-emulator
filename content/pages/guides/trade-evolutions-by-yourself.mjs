export default {
  path: "/guides/trade-evolutions-by-yourself/",
  section: "guides",
  order: 6,
  schema: "article",
  kicker: "Guide",
  title: "How to evolve trade Pokémon on an emulator, solo | Phosphor",
  description: "Evolve Haunter, Kadabra, Machoke or Graveler without a second player. In Phosphor on iPhone, trade it to another of your own games and back. About 5 minutes.",
  h1: "How to do trade evolutions by yourself",
  card: { title: "Trade evolutions, solo", text: "Evolve Haunter, Kadabra and the rest with 2 of your own games." },
  lede: [
    "By the end of this guide, your Haunter will be a Gengar, and nobody else had to be in the room. It takes about 5 minutes.",
    "Some Pokémon only evolve when they're traded. Phosphor's **Trade With Your Own Game** lets you trade with yourself: send the Pokémon to another game in your library, then send it back.",
  ],
  facts: [
    ["Time", "About 5 minutes"],
    ["You'll need", "2 of your own games that can trade"],
    ["Second phone", "Not needed"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "What you need",
      blocks: [
        { ul: [
          "**2 games in your library that can trade with each other.** Both need to be your own legally obtained files, [added to Phosphor](/guides/add-games/).",
          "**The Pokémon you'd like to evolve**, in one of them.",
          "**RetroAchievements Hardcore Mode switched off.** Trades aren't available while it's on.",
        ] },
        "You don't need a second phone or a second player. Everything happens on one device.",
      ],
    },
    {
      h2: "Evolve a trade Pokémon without trading partners",
      blocks: [
        "This is how to evolve trade Pokémon on an emulator when you're the only trainer around.",
        { ol: [
          "Save your game first. It's a good habit before any trade.",
          "Open the in-game menu and choose **Trade With Your Own Game**, then choose your second game.",
          "Send the Pokémon across. Phosphor tells you that both save files will be written. The Pokémon evolves when it arrives.",
          "Send it back to your first game.",
          "Open your first game and find your evolved Pokémon.",
        ] },
        "These are the well-known trade evolutions from the first Game Boy games. They carry on through the later ones.",
        { table: {
          head: ["Before the trade", "After the trade"],
          rows: [
            ["Kadabra", "Alakazam"],
            ["Machoke", "Machamp"],
            ["Graveler", "Golem"],
            ["Haunter", "Gengar"],
          ],
        } },
        { note: "In later games, some trade evolutions also need the Pokémon to hold a specific item. Give it the item before you send it." },
      ],
    },
    {
      h2: "Move version exclusives the same way",
      blocks: [
        "Trade evolutions aren't the only reason to trade with yourself. Some Pokémon only appear in one version of a game. With both versions in your library, you can catch one there and move it here.",
        "Would you rather trade with another person? [Friend Trade and the Link Cable](/guides/trade-pokemon/) cover that.",
      ],
    },
    {
      h2: "Trade evolutions in DS games",
      blocks: [
        "DS games use a different tool for the same job. **DS Wireless Link** runs a second DS game from your library on the same device, as a second console, so your 2 games can trade or battle.",
        "Save states and rewind are off while the games are linked. DS games play on iPhone and iPad. [More about DS in Phosphor](/features/nintendo-ds/).",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**You can't choose your second game.** The 2 games have to be able to trade with each other. Check that both are in your library.",
          "**Trade With Your Own Game isn't available.** Hardcore Mode is probably on. It's a switch in Settings, under RetroAchievements.",
          "**The Pokémon didn't evolve.** Check that it's one that evolves by trading, and whether it needs to hold an item first.",
          "**You sent the wrong Pokémon.** Send it back the same way, or undo the trade. The undo is available for 24 hours.",
        ] },
        "[The Pokémon trading page](/features/pokemon-trading/) lists everything trading can do in Phosphor.",
      ],
    },
  ],
  faq: [
    { q: "Can I evolve Haunter or Kadabra on an emulator without trading with someone?", a: "Yes. In Phosphor, Trade With Your Own Game sends the Pokémon to another of your own games, where it evolves, and you send it back." },
    { q: "Do I need 2 phones?", a: "No. Trade With Your Own Game moves a Pokémon between 2 of your own games on one device." },
    { q: "What do I need for a solo trade?", a: "2 of your own games in your Phosphor library that can trade with each other, and the Pokémon you'd like to evolve." },
    { q: "Does this work for Nintendo DS games?", a: "DS games use DS Wireless Link, which runs a second DS game from your library on the same iPhone or iPad so the 2 games can trade." },
    { q: "Can I undo a trade with my own game?", a: "Yes. Trade With Your Own Game has an undo that's available for 24 hours, the same as Friend Trade." },
  ],
  related: ["/features/pokemon-trading/", "/guides/trade-pokemon/", "/pokemon-emulator-iphone/"],
  cta: { heading: "Gengar has waited long enough.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
