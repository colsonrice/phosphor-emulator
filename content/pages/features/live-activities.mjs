export default {
  path: "/features/live-activities/",
  section: "features",
  order: 17,
  schema: "software",
  kicker: "Feature",
  title: "Live Activities and Dynamic Island for games | Phosphor",
  description: "Phosphor puts your current game on the iPhone Lock Screen and in the Dynamic Island: play time, your Pokémon party and achievements. Tap it to resume.",
  h1: "Live Activities: your game, waiting on the Lock Screen",
  card: { title: "Live Activities", text: "Your game, party and play time on the Lock Screen." },
  lede: [
    "You put the phone down to answer the door. When you pick it up again, your game is right there on the Lock Screen, with a tap to get back in.",
    "Phosphor's Live Activity shows what you're playing, how long you've played, and a little more if you want it.",
  ],
  facts: [
    ["Shows up on", "Lock Screen and Dynamic Island"],
    ["Shows", "Game, play time, party, achievements"],
    ["Tap to", "Resume your game"],
    ["Device", "iPhone"],
  ],
  sections: [
    {
      h2: "What the emulator's Live Activity shows",
      blocks: [
        "A Live Activity is a small card that iOS keeps on your Lock Screen while something is in progress. On iPhones with a Dynamic Island, it sits there too. Phosphor uses it for the game you're in the middle of.",
        { specs: [
          ["Your current game", "The game you're playing, so you know what's waiting for you."],
          ["Play time", "How long you've been at it. Useful, and now and then a little humbling."],
          ["Your Pokémon party", "With Show Party on, the card shows the team you're carrying."],
          ["Achievements", "If you use RetroAchievements, your achievements can show here too."],
        ] },
      ],
    },
    {
      h2: "Tap to resume",
      blocks: [
        "The card isn't only for looking at. Tap it and you're back in your game.",
        "That makes it a handy shortcut on a busy day: a few minutes of play, phone down, a tap, a few minutes more.",
      ],
    },
    {
      h2: "Your party at a glance",
      blocks: [
        "Playing a Pokémon game? Show Party puts your team on the card. It's a small thing, and it's a nice one: a look at who's with you without unlocking the phone.",
        "If you'd rather keep the Lock Screen plain, turn Show Party off. The card still shows your game and your play time.",
      ],
    },
    {
      h2: "Achievements on the card",
      blocks: [
        "Phosphor supports [RetroAchievements](/features/retroachievements/) for Game Boy, Game Boy Color and Game Boy Advance games. It's optional, and it's a separate free service you sign in to.",
        "If you use it, achievements can show on the Live Activity alongside your game. If you don't, nothing changes and nothing is missing.",
      ],
    },
    {
      h2: "What it isn't",
      blocks: [
        { ul: [
          "Live Activities are an iPhone feature in Phosphor.",
          "There are no Home Screen widgets.",
          "There's no Siri or Shortcuts support.",
        ] },
        "And like the rest of Phosphor, the Live Activity is free and collects nothing about you. [Here's how Phosphor handles privacy](/features/free-and-private/).",
        "Worried about losing your place while the phone is down? Phosphor keeps automatic saves and a quick-resume point. [Read about save states](/features/save-states/).",
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor work with the Dynamic Island?", a: "Yes. On an iPhone with a Dynamic Island, your current game shows there as well as on the Lock Screen." },
    { q: "What does the Live Activity show?", a: "Your current game and play time, plus your Pokémon party if you turn on Show Party, and achievements if you use RetroAchievements." },
    { q: "Does Phosphor have a Home Screen widget?", a: "No. Phosphor has Live Activities on the Lock Screen and in the Dynamic Island, but no Home Screen widgets." },
    { q: "Can I get back to my game from the Lock Screen?", a: "Yes. Tap the Live Activity and Phosphor resumes your game." },
  ],
  related: ["/features/retroachievements/", "/features/save-states/", "/pokemon-emulator-iphone/"],
  cta: { heading: "Your game will wait for you.", text: "Phosphor is free on the App Store, Live Activity included." },
};
