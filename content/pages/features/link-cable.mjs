export default {
  path: "/features/link-cable/",
  section: "features",
  order: 11,
  schema: "software",
  kicker: "Feature",
  title: "Link Cable for Game Boy games on iPhone | Phosphor",
  description: "Phosphor's Link Cable connects two devices on the same Wi-Fi, so Game Boy and Game Boy Color games, and the Gen 3 Pokémon games, can link up without a cable.",
  h1: "Link Cable: no cable required",
  card: { title: "Link Cable", text: "Link two devices on the same Wi-Fi for Game Boy multiplayer." },
  lede: [
    "Two-player Game Boy games needed three things: a second console, a cable, and a friend sitting next to you. You still need the friend.",
    "Phosphor's Link Cable connects two devices running Phosphor on the same Wi-Fi network. The games on each side behave as if a cable were plugged in between them.",
  ],
  facts: [
    ["Connection", "Same Wi-Fi network"],
    ["Game Boy and Game Boy Color", "Yes"],
    ["Game Boy Advance", "5 Pokémon games"],
    ["Over the internet", "No"],
  ],
  sections: [
    {
      h2: "How to use the Link Cable on iPhone",
      blocks: [
        { ol: [
          "Get both devices onto the same Wi-Fi network, each with Phosphor open and a game running.",
          "Open the in-game menu, choose **Link Cable** and connect to the nearby player.",
          "In the game, go to the place where linking happens. In Pokémon games, that's the Cable Club.",
          "Carry on as you would have with a real cable between two consoles.",
        ] },
        "Each device runs its own game file. Phosphor doesn't include games, so both players bring their own.",
      ],
    },
    {
      h2: "Which games can link",
      blocks: [
        { table: {
          head: ["System", "Link Cable support"],
          rows: [
            ["Game Boy", "Yes"],
            ["Game Boy Color", "Yes"],
            ["Game Boy Advance", "Pokémon Ruby, Sapphire, Emerald, FireRed and LeafGreen"],
            ["Nintendo DS", "Not the Link Cable. DS games use DS Wireless Link."],
          ],
        } },
        "On Game Boy Advance, link play is limited to those 5 Pokémon games. Other GBA games don't support it, so a multiplayer racing or party game on GBA stays single-player.",
        "[Nintendo DS](/features/nintendo-ds/) games work differently. DS Wireless Link runs a second DS game from your library on the same device, as a second console. It doesn't connect two phones.",
      ],
    },
    {
      h2: "Same room, same network",
      blocks: [
        "A real link cable kept two players within arm's reach of each other. Phosphor's reaches as far as your Wi-Fi does, and no further.",
        "The Link Cable is local only. It never goes over the internet, and Phosphor has no online play. Your friend needs to be on your network, which usually means in your home.",
        "It works on iPhone, iPad and Mac.",
        { note: "RetroAchievements Hardcore Mode turns trades off. Switch it off before you head to the Cable Club to trade." },
      ],
    },
    {
      h2: "Only here to trade Pokémon?",
      blocks: [
        "The Link Cable is the faithful way to do it: walk both characters to the Cable Club and trade across the table. Phosphor also has two quicker ways.",
        { ul: [
          "**Friend Trade** trades a Pokémon with a friend's device on the same Wi-Fi, without walking to the Cable Club.",
          "**Trade With Your Own Game** moves a Pokémon between two of your own games on one device. No second phone, and no friend, needed.",
        ] },
        "Both are covered on the [Pokémon trading](/features/pokemon-trading/) page. For step-by-step instructions, read [how to trade Pokémon](/guides/trade-pokemon/) or [how to finish trade evolutions by yourself](/guides/trade-evolutions-by-yourself/).",
      ],
    },
  ],
  faq: [
    { q: "Can I use the Link Cable over the internet?", a: "No. The Link Cable connects two devices on the same Wi-Fi network only. Phosphor has no online play." },
    { q: "Do both players need Phosphor?", a: "Yes. The Link Cable connects two devices that are both running Phosphor, each with its own game file." },
    { q: "Does the Link Cable work with Game Boy Advance games?", a: "With 5 of them: Pokémon Ruby, Sapphire, Emerald, FireRed and LeafGreen. Other GBA games don't support link play." },
    { q: "Can I link two Nintendo DS games?", a: "Yes, but not with the Link Cable, and not between two phones. DS Wireless Link runs both DS games on one device." },
    { q: "Can I trade Pokémon without a second phone?", a: "Yes. Use Trade With Your Own Game, which works between two games in your own library. It's covered on the [Pokémon trading](/features/pokemon-trading/) page." },
  ],
  related: ["/features/pokemon-trading/", "/guides/trade-pokemon/", "/game-boy-emulator-iphone/"],
  cta: { heading: "Find a friend. Skip the cable.", text: "Phosphor is free on the App Store, so your friend can get it too." },
};
