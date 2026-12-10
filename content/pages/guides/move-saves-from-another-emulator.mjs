export default {
  path: "/guides/move-saves-from-another-emulator/",
  section: "guides",
  order: 14,
  schema: "article",
  kicker: "Guide",
  title: "Transfer a save file to an iPhone emulator | Phosphor",
  description: "Switching emulators? Keep your progress. Export the .sav file from your old emulator and import it into Phosphor on iPhone or iPad, in a few steps.",
  h1: "How to move your saves from another emulator",
  card: { title: "Move your saves", text: "Bring your .sav files with you and keep playing." },
  lede: [
    "You're 40 hours into a game on another emulator. You don't have to start over. By the end of this guide, that save will be running in Phosphor.",
    "The short version: export the `.sav` file from the old emulator, then hand it to the same game in Phosphor.",
  ],
  sections: [
    {
      h2: "What moves and what doesn't",
      blocks: [
        { table: {
          head: ["Kind of save", "Does it transfer?"],
          rows: [
            ["In-game saves (`.sav`)", "Yes. Standard battery saves work across most emulators."],
            ["DS saves (`.dsv`)", "Yes. Phosphor accepts `.dsv` saves from DeSmuME and DraStic."],
            ["Save states", "No. Save states don't transfer between different emulators."],
          ],
        } },
        "An in-game save is the one the game writes itself, from its own save menu. A [save state](/features/save-states/) is a snapshot made by the emulator, and each emulator makes them its own way.",
        "So before you leave the old emulator, save inside the game. That's the save that travels.",
      ],
    },
    {
      h2: "Get the save out of your old emulator",
      blocks: [
        { ol: [
          "Open the game in your old emulator and save from the game's own menu.",
          "Find the option to export or share the save. Most emulators have one.",
          "Put the file somewhere your iPhone or iPad can reach it: the Files app, iCloud Drive or AirDrop.",
        ] },
      ],
    },
    {
      h2: "Import the save file into Phosphor",
      blocks: [
        "First, make sure the same game is in your Phosphor library. If it isn't, [add it](/guides/add-games/).",
        { ol: [
          "Long-press the game in your library.",
          "Choose **Import .sav**.",
          "Pick the save file you exported.",
          "Open the game and continue from its title screen, as usual.",
        ] },
        "If the game already had a save in Phosphor, it isn't thrown away. Phosphor keeps it in **Earlier Saves…**, so you can go back.",
      ],
    },
    {
      h2: "Or use the Drop Saves Here folder",
      blocks: [
        "Moving saves for several games? There's a folder for that. Phosphor has its own folder in the Files app, and inside it is one called **Drop Saves Here**.",
        { ol: [
          "Name each save after its game. That's how Phosphor knows where it belongs.",
          "Open the Files app and go to Phosphor's folder.",
          "Move or copy your saves into **Drop Saves Here**.",
        ] },
        "Phosphor gives each save to the game it's named after. The save it replaces is kept in Earlier Saves.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The file is a save state, not a save.** Save states can't move between emulators. Go back to the old emulator, load the state, save inside the game, and export that.",
          "**A dropped save didn't go to its game.** Check the name. A save in Drop Saves Here needs to be named after the game.",
          "**Phosphor can't use the file.** Most emulators write standard battery saves, but not all. Check whether your old emulator can export a standard `.sav`.",
          "**You imported the wrong save.** Long-press the game, open **Earlier Saves…**, and restore the one you had before.",
        ] },
        "There's more on every save option in [save management](/features/save-management/).",
      ],
    },
  ],
  faq: [
    { q: "Can I transfer save states from another emulator?", a: "No. Save states don't transfer between different emulators. In-game saves do, so save inside the game first, then export the `.sav` file." },
    { q: "Will my DS saves work in Phosphor?", a: "Yes. Phosphor accepts `.sav` files, and `.dsv` saves from DeSmuME and DraStic. DS games play on iPhone and iPad." },
    { q: "Does importing a save delete the one I already have?", a: "It replaces it, but the old save is kept in Earlier Saves, where you can restore it." },
    { q: "Can I move saves out of Phosphor later?", a: "Yes. Long-press a game and choose Export .sav or Share. See [how to back up and restore saves](/guides/back-up-and-restore-saves/)." },
  ],
  related: ["/features/save-management/", "/guides/back-up-and-restore-saves/", "/guides/add-games/"],
  cta: { heading: "Your save is welcome here.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
