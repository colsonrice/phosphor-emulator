export default {
  path: "/guides/trade-pokemon/",
  section: "guides",
  order: 5,
  schema: "article",
  kicker: "Guide",
  title: "How to trade Pokémon on an iPhone emulator | Phosphor",
  description: "Trade Pokémon with a friend on the same Wi-Fi in Phosphor for iPhone: Friend Trade, the Link Cable and Cable Club, Time Capsule trades and a 24-hour undo.",
  h1: "How to trade Pokémon with a friend",
  card: { title: "Trade Pokémon", text: "Trade with a friend on the same Wi-Fi, with or without the Cable Club." },
  lede: [
    "By the end of this guide, a Pokémon from your game will be in your friend's, and one of theirs will be in yours. With both of you in the same room, it takes about 5 minutes.",
    "There are 2 ways to do it. Friend Trade is the quick one. The Link Cable is the classic one, walk to the Cable Club included.",
  ],
  facts: [
    ["Time", "About 5 minutes"],
    ["You'll need", "2 devices with Phosphor on the same Wi-Fi"],
    ["Friend Trade games", "11, from Red to Emerald"],
    ["Undo", "Available for 24 hours"],
  ],
  sections: [
    {
      h2: "Before you start",
      blocks: [
        { ul: [
          "**2 devices with Phosphor.** Trading is on iPhone, iPad and Mac.",
          "**The same Wi-Fi network.** Trades are local. They never go over the internet.",
          "**Your own game on each device.** Each of you needs a game and a save with a Pokémon to send.",
          "**An English or Japanese release.** Friend Trade supports those releases only.",
          "**Hardcore Mode off.** RetroAchievements Hardcore Mode turns trades off.",
        ] },
      ],
    },
    {
      h2: "Trade Pokémon with Friend Trade",
      blocks: [
        "Friend Trade lets you trade Pokémon on an iPhone emulator without walking to the in-game Cable Club. It works with Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald.",
        { ol: [
          "Put both devices on the same Wi-Fi network.",
          "Open your game on each device, then open the in-game menu and choose **Friend Trade**.",
          "Follow the prompts to find each other and choose the Pokémon you're each sending.",
          "Confirm the trade. A Pokémon that evolves by trading evolves when it arrives.",
        ] },
        "Changed your mind? A Friend Trade can be undone for 24 hours.",
        { h3: "Time Capsule trades" },
        "Friend Trade also handles Time Capsule trades between the first 2 generations. That means Red, Blue or Yellow on one side, and Gold, Silver or Crystal on the other.",
      ],
    },
    {
      h2: "Trade through the Link Cable and the Cable Club",
      blocks: [
        "Prefer the original ritual? The Link Cable connects 2 devices running Phosphor, and the games do the rest.",
        { ol: [
          "Put both devices on the same Wi-Fi network and open your games.",
          "On each device, open the in-game menu, choose **Link Cable** and connect to a nearby player.",
          "In each game, walk to the Cable Club.",
          "Trade inside the game, the way the cartridges did it.",
        ] },
        "The Link Cable works for Game Boy and Game Boy Color games, and for 5 GBA games: Ruby, Sapphire, Emerald, FireRed and LeafGreen. Other GBA games don't support link play. [More about the Link Cable](/features/link-cable/).",
      ],
    },
    {
      h2: "No friend nearby?",
      blocks: [
        "**Trade With Your Own Game** moves a Pokémon between 2 of your own games on one device, with no second phone. [How to do trade evolutions by yourself](/guides/trade-evolutions-by-yourself/).",
        "DS games work differently. DS Wireless Link runs a second DS game from your library on the same device, and doesn't connect 2 phones. [More about DS in Phosphor](/features/nintendo-ds/).",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**You can't find each other.** Check that both devices are on the same Wi-Fi network. Trades are local only.",
          "**Friend Trade doesn't offer your game.** It supports the English and Japanese releases of the 11 games listed above.",
          "**Trading isn't available.** Check whether RetroAchievements Hardcore Mode is on. It turns trades off.",
          "**You regret the trade.** Undo it within 24 hours.",
          "**Your friend is in another city.** Phosphor has no online play. You'll both need to be on the same Wi-Fi.",
        ] },
        "[The Pokémon trading page](/features/pokemon-trading/) has the full picture.",
      ],
    },
  ],
  faq: [
    { q: "Can I trade Pokémon over the internet?", a: "No. Trades are local, between devices on the same Wi-Fi network. Phosphor has no online play." },
    { q: "Which Pokémon games can trade in Phosphor?", a: "Friend Trade works with Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald, in their English and Japanese releases." },
    { q: "Do trade evolutions work?", a: "Yes. Friend Trade includes trade evolutions, so a Pokémon that evolves by trading does." },
    { q: "Can I undo a trade?", a: "Yes. A Friend Trade can be undone for 24 hours." },
    { q: "Does my friend need Phosphor too?", a: "Yes. Both devices run Phosphor. It's free, so that part costs nothing." },
  ],
  related: ["/features/pokemon-trading/", "/features/link-cable/", "/guides/trade-evolutions-by-yourself/"],
  cta: { heading: "Find a friend. Bring a Pokémon.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
