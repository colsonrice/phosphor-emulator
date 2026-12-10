export default {
  path: "/guides/shiny-hunting/",
  section: "guides",
  order: 11,
  schema: "article",
  kicker: "Guide",
  title: "How to shiny hunt on an iPhone emulator | Phosphor",
  description: "Set up automatic shiny hunting in Phosphor: it walks the grass, runs from ordinary Pokémon and stops when a shiny appears. Free on iPhone, iPad and Mac.",
  h1: "How to shiny hunt while you do something else",
  card: { title: "Shiny hunting", text: "Let Phosphor walk the grass and stop when a shiny appears." },
  lede: [
    "By the end of this guide, Phosphor will be walking through tall grass for you, running from every ordinary Pokémon, and stopping when a shiny appears. Then the catch is yours.",
    "In these games, a shiny shows up about once in every 8,192 encounters. That's a lot of grass. Shiny Hunt takes over the repetitive part.",
  ],
  facts: [
    ["Works in", "Gold, Silver, Crystal and the GBA Pokémon games"],
    ["Hunts by", "Tall grass, surfing or headbutting trees"],
    ["Modes", "Normal and Turbo"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "Where Shiny Hunt works",
      blocks: [
        "Check your game first. Shiny Hunt covers the color Pokémon games, and one DS game.",
        { table: {
          head: ["Game", "Shiny Hunt"],
          rows: [
            ["Pokémon Gold, Silver and Crystal", "Yes"],
            ["The Game Boy Advance Pokémon games", "Yes"],
            ["ROM hacks of those games", "Many of them, not all"],
            ["Pokémon SoulSilver on DS", "Yes, the English version only, on iPhone and iPad"],
            ["Pokémon Red, Blue and Yellow", "No. Those games have no shinies"],
            ["Other DS games", "No"],
          ],
        } },
        "Playing a hack? If it's built on one of the supported games, there's a good chance it works. Here's [how to patch a ROM hack](/guides/patch-rom-hacks/) if you haven't yet.",
      ],
    },
    {
      h2: "Get ready to hunt",
      blocks: [
        { ol: [
          "Open your game in Phosphor.",
          "Go to the place you want to hunt: a patch of tall grass, water you can surf on, or trees you can headbutt.",
          "Check your bag. You'll want plenty of Poké Balls for the moment that counts.",
          "Save in the game, so you have a clean point to come back to.",
        ] },
      ],
    },
    {
      h2: "Start automatic shiny hunting",
      blocks: [
        { ol: [
          "Open the in-game menu and choose **Shiny Hunt**.",
          "Choose a mode: **Normal** or **Turbo**. Turbo is faster. If you're not sure, start with Normal.",
          "Let it run. Phosphor walks, surfs or headbutts for you, and runs from every ordinary encounter.",
          "When a shiny appears, the hunt stops. The game is yours again.",
        ] },
        "How long it takes is up to the game. At 1 in 8,192, some hunts end in minutes and some take days. That part is luck.",
      ],
    },
    {
      h2: "Catch it yourself",
      blocks: [
        "Shiny Hunt finds the Pokémon. It doesn't throw the ball. That part belongs to you.",
        { ol: [
          "Before you do anything else, make a quick save: **Menu → Save**. If the battle goes wrong, **Menu → Load** puts you back in front of the shiny.",
          "Battle it the way you would any wild Pokémon, and throw your Poké Balls.",
          "Once it's caught, save in the game.",
        ] },
        { note: "In RetroAchievements Hardcore Mode, [save states](/features/save-states/) are off, so there's no second try." },
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**You're playing Red, Blue or Yellow.** Those games have no shiny Pokémon, so there's nothing to hunt. Try Gold, Silver or Crystal.",
          "**You're playing a DS game.** On DS, Shiny Hunt works with the English version of Pokémon SoulSilver and nothing else. More in the [DS guide](/guides/play-ds-games/).",
          "**You're playing a ROM hack.** Shiny Hunt works with many hacks of the supported games, but not every one.",
        ] },
        "For the full picture of what the feature does, see [Shiny Hunt](/features/shiny-hunt/).",
      ],
    },
  ],
  faq: [
    { q: "Can I shiny hunt in Pokémon Red, Blue or Yellow?", a: "No. Those games have no shiny Pokémon. Shiny Hunt works with Gold, Silver, Crystal and the Game Boy Advance Pokémon games." },
    { q: "Does Phosphor catch the shiny for me?", a: "No. Shiny Hunt stops when a shiny appears and hands the game back. You battle it and catch it yourself." },
    { q: "Does Shiny Hunt work on Nintendo DS games?", a: "On one: Pokémon SoulSilver, English version, on iPhone and iPad." },
    { q: "Can I shiny hunt on a Mac?", a: "Yes. Shiny Hunt is in the Mac app for Game Boy Color and Game Boy Advance games. DS games aren't on the Mac." },
    { q: "What's the difference between Normal and Turbo?", a: "Turbo is the faster of the 2 modes. In both, the hunt stops when a shiny appears." },
  ],
  related: ["/features/shiny-hunt/", "/features/save-states/", "/pokemon-emulator-iphone/"],
  cta: { heading: "Go find the sparkly one.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
