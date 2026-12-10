export default {
  path: "/features/retroachievements/",
  section: "features",
  order: 10,
  schema: "software",
  kicker: "Feature",
  title: "RetroAchievements on iPhone, iPad and Mac | Phosphor",
  description: "Phosphor supports RetroAchievements in Game Boy, Game Boy Color and GBA games on iPhone, iPad and Mac. It's optional, and there's a Hardcore Mode.",
  h1: "RetroAchievements: old games, new goals",
  card: { title: "RetroAchievements", text: "Achievements for Game Boy and GBA games, with a Hardcore Mode." },
  lede: [
    "You finished the game years ago. You know where every item is. What you don't have is a reason to play it again.",
    "RetroAchievements adds achievements to classic games, and Phosphor supports it on iPhone, iPad and Mac. It's optional: sign in if you want it, ignore it if you don't.",
  ],
  facts: [
    ["Systems", "Game Boy, Game Boy Color, GBA"],
    ["Devices", "iPhone, iPad and Mac"],
    ["Sign-in", "Your RetroAchievements account"],
    ["Hardcore Mode", "Available"],
  ],
  sections: [
    {
      h2: "How to set up RetroAchievements on iPhone",
      blocks: [
        { ol: [
          "If you don't have an account, make one at [retroachievements.org](https://retroachievements.org/). It's a separate, free service.",
          "In Phosphor, open Settings and sign in with your RetroAchievements username and password.",
          "Start a Game Boy, Game Boy Color or Game Boy Advance game and play.",
        ] },
        "Phosphor keeps a sign-in token in the Keychain, not your password.",
        "The [setup guide](/guides/set-up-retroachievements/) walks through each step.",
      ],
    },
    {
      h2: "Where it works",
      blocks: [
        { table: {
          head: ["Where", "RetroAchievements"],
          rows: [
            ["Game Boy, Game Boy Color and GBA on iPhone and iPad", "Yes"],
            ["Game Boy, Game Boy Color and GBA on Mac", "Yes"],
            ["Nintendo DS", "No"],
            ["Apple Watch", "No"],
          ],
        } },
        "On iPhone, achievements can also show on the Lock Screen and in the Dynamic Island, on Phosphor's [Live Activity](/features/live-activities/).",
      ],
    },
    {
      h2: "Hardcore Mode",
      blocks: [
        "Hardcore Mode is a switch in Settings, under RetroAchievements. It's for playing a game the way the original hardware would have made you: no undo, no shortcuts. When it's on, Phosphor turns these off:",
        { ul: [
          "[Save states](/features/save-states/)",
          "[Rewind](/features/rewind/)",
          "[Cheat codes](/features/cheats/)",
          "Auto-play",
          "Trades",
          "Touch Nav",
        ] },
        { note: "Turning Hardcore Mode on resets the game. Save inside the game first, the way you would before switching off a console." },
        "Would you like the achievements without the pressure? With Hardcore Mode off, save states, rewind and the rest stay available.",
      ],
    },
    {
      h2: "A separate service, by choice",
      blocks: [
        "RetroAchievements isn't part of Phosphor. It's a separate free service with its own site, its own accounts and its own terms. Your profile lives with them.",
        "Phosphor itself has no accounts, no analytics and no tracking. RetroAchievements only comes into it if you choose to sign in. More on that on the [free and private](/features/free-and-private/) page.",
      ],
    },
  ],
  faq: [
    { q: "Does RetroAchievements work on iPhone?", a: "Yes, in Phosphor. It works on iPhone, iPad and Mac for Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Does it work with Nintendo DS games?", a: "No. Phosphor's RetroAchievements support covers Game Boy, Game Boy Color and Game Boy Advance. It isn't available for DS games or on Apple Watch." },
    { q: "Does Phosphor store my RetroAchievements password?", a: "No. After you sign in, Phosphor keeps a sign-in token in the Keychain, not your password." },
    { q: "What does Hardcore Mode turn off?", a: "Save states, rewind, cheats, Auto-play, trades and Touch Nav. Turning Hardcore Mode on also resets the game." },
    { q: "Do I have to use RetroAchievements?", a: "No. It's optional. Phosphor works the same without it, and you don't need any account to play." },
  ],
  related: ["/guides/set-up-retroachievements/", "/features/live-activities/", "/features/rewind/"],
  cta: { heading: "One more achievement, then bed.", text: "Phosphor is free on the App Store. RetroAchievements is optional and free too." },
};
