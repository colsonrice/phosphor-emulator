export default {
  path: "/features/shiny-hunt/",
  section: "features",
  order: 13,
  schema: "software",
  kicker: "Feature",
  title: "Auto shiny hunting on iPhone, iPad and Mac | Phosphor",
  description: "Shiny Hunt walks the grass, surfs or headbutts trees for you, runs from ordinary Pokémon, and stops when a shiny appears. Free on iPhone, iPad and Mac.",
  h1: "Shiny Hunt: let Phosphor do the walking",
  card: { title: "Shiny Hunt", text: "Phosphor looks for the shiny while you do something else." },
  lede: [
    "You want the shiny. You don't want the thousands of ordinary encounters between you and it. Shiny Hunt does the walking, runs from everything that isn't shiny, and stops the moment one appears.",
    "It's built into Phosphor on iPhone, iPad and Mac, so shiny hunting on an emulator needs nothing extra installed.",
  ],
  facts: [
    ["Hunts by", "Walking, surfing or headbutting"],
    ["Modes", "Normal and Turbo"],
    ["Stops when", "A shiny appears"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "What Shiny Hunt does",
      blocks: [
        "A shiny hunt is the same small loop, repeated: find a wild Pokémon, check its colors, run, try again. Shiny Hunt runs that loop for you.",
        { ul: [
          "**It finds encounters.** Phosphor walks in tall grass, surfs across water or headbutts trees, depending on where your Pokémon lives.",
          "**It runs from the ordinary ones.** Every encounter that isn't shiny ends the same way: your character leaves.",
          "**It stops for the shiny.** When a shiny appears, the hunt stops and the game is yours again.",
        ] },
        "What happens next is up to you. The catch is still your job, and that's the fun part.",
      ],
    },
    {
      h2: "Games you can auto shiny hunt in",
      blocks: [
        "Shiny Hunt works with the color Pokémon games, and with many hacks made from them.",
        { table: {
          head: ["Games", "Shiny Hunt"],
          rows: [
            ["Gold, Silver and Crystal", "Yes"],
            ["The Game Boy Advance Pokémon games", "Yes"],
            ["Many hacks of those games", "Yes, though it depends on the hack"],
            ["SoulSilver on Nintendo DS", "Yes, English version only"],
            ["Other Nintendo DS games", "No"],
            ["Red, Blue and Yellow", "No. Those games have no shinies"],
          ],
        } },
        "Playing a hack? Patch it first with the [ROM hack patcher](/features/rom-patcher/), then hunt in the patched copy.",
      ],
    },
    {
      h2: "Normal or Turbo",
      blocks: [
        "Shiny Hunt has two modes: Normal and Turbo. Turbo is the faster one.",
        "Either way, the hunt ends the same: with a shiny on screen and you holding the controls.",
        { note: "Shiny Hunt saves your time and your thumbs. How long a hunt takes is still up to the game, so some hunts are quick and some are not." },
      ],
    },
    {
      h2: "Before you start",
      blocks: [
        "A little preparation makes the ending go better.",
        { ul: [
          "Take your character to the area where the Pokémon you want appears.",
          "Stock up on Poké Balls. The catch is still up to you.",
          "Make a [save state](/features/save-states/) first, so you can come back to this exact spot.",
        ] },
        "When you're ready, open the in-game menu and choose **Shiny Hunt**.",
        "For a full walkthrough, read the [shiny hunting guide](/guides/shiny-hunting/). New to Pokémon on Phosphor? Start with [Pokémon games on iPhone](/pokemon-emulator-iphone/).",
      ],
    },
  ],
  faq: [
    { q: "Can I shiny hunt in Pokémon Red, Blue or Yellow?", a: "No. Those games don't have shiny Pokémon, so there's nothing for Shiny Hunt to find. Shinies start with Gold, Silver and Crystal." },
    { q: "Does Shiny Hunt work with Nintendo DS games?", a: "Only with the English version of Pokémon SoulSilver. Other DS games aren't supported." },
    { q: "Does Shiny Hunt catch the Pokémon for me?", a: "No. It stops when a shiny appears and hands the game back to you. The catch is yours." },
    { q: "Does Shiny Hunt work with ROM hacks?", a: "With many hacks of the color Pokémon games, yes. It depends on how much the hack changes, so try it and see." },
    { q: "Does Shiny Hunt work on the Mac?", a: "Yes. Shiny Hunt is on iPhone, iPad and Mac. Nintendo DS games, SoulSilver included, play on iPhone and iPad only." },
  ],
  related: ["/guides/shiny-hunting/", "/features/auto-play/", "/features/fast-forward/"],
  cta: { heading: "Somewhere in that grass, it sparkles.", text: "Phosphor is free on the App Store. Bring your own game and start the hunt." },
};
