export default {
  path: "/features/cheats/",
  section: "features",
  order: 9,
  schema: "software",
  kicker: "Feature",
  title: "GameShark and Action Replay codes on iPhone | Phosphor",
  description: "Use your own cheat codes in Phosphor: GameShark and Game Genie for Game Boy, GameShark, Action Replay and CodeBreaker for GBA, and Action Replay DS codes.",
  h1: "Cheat codes: bend the rules a little",
  card: { title: "Cheat codes", text: "GameShark, Game Genie, Action Replay and CodeBreaker codes." },
  lede: [
    "Maybe you've finished the game three times and want to break it for fun. Maybe one boss has taken your whole week. Either way, you have a code and you need somewhere to type it.",
    "Phosphor reads the classic cheat formats for Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games. You bring the codes.",
  ],
  facts: [
    ["Game Boy and Game Boy Color", "GameShark, Game Genie"],
    ["Game Boy Advance", "GameShark, Action Replay, CodeBreaker"],
    ["Nintendo DS", "Action Replay DS"],
    ["Built-in codes", "None. You add your own."],
  ],
  sections: [
    {
      h2: "How to use GameShark codes in a GBA emulator on iPhone",
      blocks: [
        { ol: [
          "Start the game you have a code for.",
          "Open the in-game menu and choose **Cheats**.",
          "Add your code, exactly as it's written.",
          "Go back to the game and see what changed.",
        ] },
        "The [cheat code guide](/guides/use-cheat-codes/) covers these steps in more detail.",
        { note: "Make a [save state](/features/save-states/) before you try a new code. If the game starts acting strangely, you can load the state and carry on as if nothing happened." },
      ],
    },
    {
      h2: "Code formats Phosphor understands",
      blocks: [
        { table: {
          head: ["System", "Formats", "Devices"],
          rows: [
            ["Game Boy and Game Boy Color", "GameShark and Game Genie", "iPhone, iPad and Mac"],
            ["Game Boy Advance", "GameShark and Action Replay, including encrypted Action Replay v3, and CodeBreaker", "iPhone, iPad and Mac"],
            ["Nintendo DS", "Action Replay DS", "iPhone and iPad"],
          ],
        } },
        "DS games run on iPhone and iPad only, so that's where Action Replay DS codes work.",
      ],
    },
    {
      h2: "You bring the codes",
      blocks: [
        "Phosphor has no built-in cheat database. There's no list to browse and nothing is downloaded for you. You add the codes you want to use.",
        "A code is usually written for one exact game, and often for one region or revision of it. If a code does nothing, check that it was made for the version you're playing and that it's in a format from the table above.",
      ],
    },
    {
      h2: "When cheats are off",
      blocks: [
        { ul: [
          "**RetroAchievements Hardcore Mode.** Cheats, save states and rewind are all off in Hardcore Mode. [More about RetroAchievements](/features/retroachievements/).",
          "**Gen1Recomp.** Cheat codes are part of Phosphor's standard emulator. They aren't available in games you open with [Gen1Recomp](/gen1recomp/).",
        ] },
        "Cheats change what the game is doing while it runs, and some codes can leave a mess behind. If a save goes wrong, Phosphor keeps automatic backups called Earlier Saves that you can restore. See [save management](/features/save-management/).",
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor come with cheat codes built in?", a: "No. There's no built-in cheat database. You add your own codes." },
    { q: "Can I use Action Replay DS codes on iPhone?", a: "Yes. Phosphor supports Action Replay DS codes for Nintendo DS games on iPhone and iPad." },
    { q: "Do encrypted Action Replay v3 codes work for GBA games?", a: "Yes. For Game Boy Advance games Phosphor reads GameShark and Action Replay codes, including encrypted Action Replay v3, and CodeBreaker codes." },
    { q: "Can I use cheats with RetroAchievements?", a: "Not in Hardcore Mode. Hardcore Mode turns cheats off, along with save states and rewind." },
    { q: "Why isn't my code working?", a: "Check that the code was written for your exact game and version, and that its format is one Phosphor supports for that system." },
  ],
  related: ["/guides/use-cheat-codes/", "/features/save-states/", "/features/retroachievements/"],
  cta: { heading: "Got a code? Give it a try.", text: "Phosphor is free on the App Store. The codes are up to you." },
};
