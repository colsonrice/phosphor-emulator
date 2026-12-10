export default {
  path: "/guides/set-up-retroachievements/",
  section: "guides",
  order: 9,
  schema: "article",
  kicker: "Guide",
  title: "How to use RetroAchievements on iPhone | Phosphor",
  description: "Set up RetroAchievements on iPhone, iPad or Mac in Phosphor: create a free account, sign in from Settings and play a Game Boy or GBA game. About 3 minutes.",
  h1: "How to set up RetroAchievements",
  card: { title: "Set up RetroAchievements", text: "Create a free account, sign in and start earning achievements." },
  lede: [
    "By the end of this guide, Phosphor will be signed in to your RetroAchievements account, and you'll be ready to earn achievements in Game Boy, Game Boy Color and GBA games. It takes about 3 minutes.",
    "RetroAchievements is a separate, free service with its own terms. It's optional: Phosphor plays every game without it.",
  ],
  facts: [
    ["Time", "About 3 minutes"],
    ["Cost", "Free"],
    ["Systems", "Game Boy, Game Boy Color and GBA"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "Create a RetroAchievements account",
      blocks: [
        { ol: [
          "Go to [retroachievements.org](https://retroachievements.org/) and create a free account.",
          "Choose a username and a password. You'll type both into Phosphor next.",
        ] },
        "Already have an account? Go straight to the next section.",
      ],
    },
    {
      h2: "Use RetroAchievements on iPhone",
      blocks: [
        { ol: [
          "Open Phosphor and go to **Settings**.",
          "Find RetroAchievements and sign in with your retroachievements.org username and password.",
          "Open a Game Boy, Game Boy Color or GBA game and play.",
        ] },
        "Phosphor doesn't keep your password. It keeps a sign-in token in the Keychain.",
        "On iPhone, achievements can show on the [Live Activity](/features/live-activities/), next to your current game. The steps are the same on iPad and Mac.",
      ],
    },
    {
      h2: "Decide whether to use Hardcore Mode",
      blocks: [
        "Hardcore Mode is a switch in Settings, under RetroAchievements. It's for playing the way the original hardware did. Turning it on resets the game, so save inside the game first.",
        "While Hardcore Mode is on, these are off:",
        { ul: [
          "[Save states](/features/save-states/)",
          "[Rewind](/features/rewind/)",
          "[Cheats](/features/cheats/)",
          "Auto-play",
          "Trades",
          "Touch Nav",
        ] },
        "If you'd miss those, leave Hardcore Mode off. It's a choice, not a requirement.",
        { note: "Phosphor supports achievements and has a Hardcore Mode. What appears on your RetroAchievements profile is decided by RetroAchievements, a separate service with its own rules." },
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**Sign-in fails.** Check your username and password by signing in at retroachievements.org first.",
          "**Your DS game has no achievements.** RetroAchievements in Phosphor works with Game Boy, Game Boy Color and GBA games, not DS.",
          "**You're on Apple Watch.** RetroAchievements is on iPhone, iPad and Mac.",
          "**Save states and rewind have gone.** Hardcore Mode is on. It also turns off cheats, Auto-play, trades and Touch Nav.",
          "**Your game restarted.** Turning Hardcore Mode on resets the game.",
          "**A game shows no achievements.** Achievement sets come from RetroAchievements and are made for specific versions of a game, so a patched or different copy may not match.",
        ] },
        "[More about RetroAchievements in Phosphor](/features/retroachievements/).",
      ],
    },
  ],
  faq: [
    { q: "Is RetroAchievements free?", a: "Yes. It's a separate free service with its own terms, and Phosphor is free too." },
    { q: "Does Phosphor store my RetroAchievements password?", a: "No. Phosphor keeps a sign-in token in the Keychain, not your password." },
    { q: "Does RetroAchievements work with Nintendo DS games?", a: "Not in Phosphor. It works with Game Boy, Game Boy Color and GBA games on iPhone, iPad and Mac." },
    { q: "What does Hardcore Mode turn off?", a: "Save states, rewind, cheats, Auto-play, trades and Touch Nav. Turning it on also resets the game." },
    { q: "Do I have to use RetroAchievements?", a: "No. It's optional. Phosphor itself needs no account of any kind." },
  ],
  related: ["/features/retroachievements/", "/features/live-activities/", "/gba-emulator-iphone/"],
  cta: { heading: "Old games. New goals.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
