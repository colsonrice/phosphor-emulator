export default {
  path: "/guides/use-cheat-codes/",
  section: "guides",
  order: 10,
  schema: "article",
  kicker: "Guide",
  title: "How to use GameShark codes on an iPhone emulator | Phosphor",
  description: "Add GameShark, Game Genie, Action Replay and CodeBreaker cheats to Game Boy, GBA and DS games in Phosphor on iPhone. You bring the codes. About 2 minutes.",
  h1: "How to use cheat codes in Phosphor",
  card: { title: "Use cheat codes", text: "Add your own GameShark, Game Genie, Action Replay or CodeBreaker codes." },
  lede: [
    "By the end of this guide, you'll have a cheat code running in your game, and you'll know what to check when one doesn't work. Adding a code takes about 2 minutes.",
    "Phosphor has no built-in cheat database. You add your own codes, in the format your system uses.",
  ],
  facts: [
    ["Time", "About 2 minutes"],
    ["Game Boy and Game Boy Color", "GameShark and Game Genie"],
    ["Game Boy Advance", "GameShark, Action Replay and CodeBreaker"],
    ["Nintendo DS", "Action Replay DS"],
  ],
  sections: [
    {
      h2: "Check the code format for your system",
      blocks: [
        "Each system has its own kinds of code. Start by making sure yours is one Phosphor reads.",
        { table: {
          head: ["System", "Code formats"],
          rows: [
            ["Game Boy and Game Boy Color", "GameShark and Game Genie"],
            ["Game Boy Advance", "GameShark and Action Replay, including encrypted Action Replay v3, and CodeBreaker"],
            ["Nintendo DS", "Action Replay DS"],
          ],
        } },
        "A code written for one system won't work on another. Codes are also written for one version of a game, so match the region and the revision too.",
      ],
    },
    {
      h2: "Add cheats to a game on iOS",
      blocks: [
        { ol: [
          "Open your game and save before you try anything new. **Menu → Save** makes a quick save, and [save states](/features/save-states/) give you 10 more slots.",
          "Open the in-game menu and choose **Cheats**.",
          "Add a new code. Enter it exactly as written, every character.",
          "If the game needs a master code, add that one first.",
          "Go back to the game and check that the cheat does what it says.",
        ] },
        { note: "Some GameShark and Action Replay codes need a master code entered first. If a code list mentions one for your game, it isn't optional." },
        "The steps are the same on iPhone and iPad, and the Mac app has cheats too. [More about cheats in Phosphor](/features/cheats/).",
      ],
    },
    {
      h2: "Why a code might not work",
      blocks: [
        "Most codes that fail do so for one of 4 reasons.",
        { ul: [
          "**Wrong version or region.** Codes are written for one release of a game. A code for another region's release may do nothing, or something odd.",
          "**Wrong format.** A Game Genie code won't work in a GBA game, and a GBA code won't work on DS. Check the table above.",
          "**Missing master code.** Some GameShark and Action Replay codes do nothing until the game's master code is in.",
          "**A typo.** One wrong character changes the whole code.",
        ] },
      ],
    },
    {
      h2: "Where cheats are off",
      blocks: [
        { ul: [
          "**RetroAchievements Hardcore Mode.** Cheats are off while it's on. [How to set up RetroAchievements](/guides/set-up-retroachievements/).",
          "**Gen1Recomp.** Cheat codes are part of Phosphor's standard emulator and aren't available in [Gen1Recomp](/gen1recomp/).",
        ] },
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The game freezes or glitches.** Go back to the save you made in step 1, then take the code out. A code changes how the game runs, and a bad one can break things.",
          "**Nothing happens.** Work through the list above: version, format, master code, typos.",
          "**Your in-game save looks wrong.** Long-press the game in the library and open **Earlier Saves…**. It holds automatic backups you can restore.",
          "**The cheats option isn't available.** Check whether Hardcore Mode is on, or whether you opened the game with Gen1Recomp.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor come with cheat codes?", a: "No. There's no built-in cheat database. You add your own codes." },
    { q: "Which cheat formats work for GBA games?", a: "GameShark and Action Replay codes, including encrypted Action Replay v3, and CodeBreaker codes." },
    { q: "Can I use cheats in Nintendo DS games?", a: "Yes. Phosphor supports Action Replay DS codes. DS games play on iPhone and iPad." },
    { q: "Why are cheats turned off in my game?", a: "RetroAchievements Hardcore Mode turns cheats off, and they aren't available in games opened with Gen1Recomp." },
    { q: "Do cheats work in the Mac app?", a: "Yes. The Mac app supports cheats for Game Boy, Game Boy Color and GBA games." },
  ],
  related: ["/features/cheats/", "/features/save-states/", "/features/retroachievements/"],
  cta: { heading: "Rules are more fun when you bend them.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
