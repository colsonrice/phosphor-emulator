export default {
  path: "/features/save-management/",
  section: "features",
  order: 20,
  schema: "software",
  kicker: "Feature",
  title: "Import and export .sav files on iPhone | Phosphor",
  description: "Import, export and share .sav files in Phosphor on iPhone and iPad. Bring a save from another emulator, and restore an earlier one if you need to.",
  h1: "Save files: yours to move, share and rescue",
  card: { title: "Save files", text: "Import, export, share and restore your .sav files." },
  lede: [
    "A save file is hours of your life in a few kilobytes. You should be able to bring it in, take it out, and get it back when something goes wrong.",
    "In Phosphor, long-press a game in the library and the save options are right there.",
  ],
  facts: [
    ["Save formats", "`.sav` and `.dsv`"],
    ["Find it", "Long-press a game"],
    ["Safety net", "Earlier Saves"],
    ["From another emulator", "Drop Saves Here"],
  ],
  sections: [
    {
      h2: "Import or export a .sav file",
      blocks: [
        "Long-press any game in your [library](/features/library/) to reach its save options.",
        { specs: [
          ["Import .sav", "Give the game a save file you already have."],
          ["Export .sav", "Save a copy of the game's save file somewhere else."],
          ["Share", "Send the save file to another app or another person."],
          ["Delete .sav", "Remove the save and start the game fresh."],
          ["Earlier Saves…", "Automatic backups you can restore."],
        ] },
        "The same menu has a \"Manage Save File\" entry too.",
        "Phosphor reads standard `.sav` battery saves. For Nintendo DS games it also reads `.dsv` saves from DeSmuME and DraStic.",
      ],
    },
    {
      h2: "Earlier Saves: the undo for your save file",
      blocks: [
        "Importing a save replaces the one that was there. That used to be the moment people lost a file they wanted.",
        "In Phosphor, a save that gets replaced is kept in Earlier Saves. Open \"Earlier Saves…\" for that game, choose the one you want, and restore it.",
        { note: "Earlier Saves holds automatic backups. For a copy you control, export the `.sav` and keep it somewhere safe. The [backup and restore guide](/guides/back-up-and-restore-saves/) covers both." },
      ],
    },
    {
      h2: "Drop Saves Here: moving in from another emulator",
      blocks: [
        "Have a pile of saves from another emulator? You don't have to import them one at a time.",
        { ol: [
          "Open the Files app and find Phosphor's folder.",
          "Open the folder called Drop Saves Here.",
          "Drop in each save, named after its game.",
        ] },
        "Phosphor gives each save to the game it's named after. If that game already had a save, the old one goes to Earlier Saves.",
        "Standard `.sav` battery saves work across most emulators. Save states don't: a save state made in a different emulator won't load in Phosphor. There's more in the [guide to moving saves from another emulator](/guides/move-saves-from-another-emulator/).",
      ],
    },
    {
      h2: "Keeping saves in step across devices",
      blocks: [
        "If you play on more than one device, you don't need to pass files around by hand. Turn on Sync Saves to iCloud and your in-game saves, quick saves and save-state slots follow you. [More about iCloud saves](/features/icloud-saves/).",
        "One thing to know: game files themselves aren't backed up to iCloud. If you reinstall Phosphor, re-import your games with their original filenames. That's how each game finds its save again.",
      ],
    },
    {
      h2: "Save files and save states",
      blocks: [
        "They sound alike, and they do different jobs. A save file is what the game writes when you save in the game, as it would on a cartridge. A [save state](/features/save-states/) is Phosphor's snapshot of an exact moment.",
        "Save files travel between emulators. Save states stay in Phosphor, though you can export them.",
      ],
    },
  ],
  faq: [
    { q: "How do I import a .sav file on iPhone?", a: "Long-press the game in your library and choose Import .sav. To bring in several at once, drop them in the Drop Saves Here folder in the Files app, each named after its game." },
    { q: "What happens to my old save when I import a new one?", a: "It's kept in Earlier Saves. Open \"Earlier Saves…\" for that game to restore it." },
    { q: "Can I use saves from another emulator?", a: "Yes, if they're standard `.sav` battery saves, which work across most emulators. Save states from other emulators don't transfer." },
    { q: "Does Phosphor read DS save files?", a: "Yes. Phosphor reads `.sav` files and `.dsv` DS saves from DeSmuME and DraStic." },
    { q: "Why did my saves go missing after reinstalling?", a: "Game files aren't backed up to iCloud. Re-import your games with their original filenames and Phosphor reconnects your saves." },
  ],
  related: ["/guides/back-up-and-restore-saves/", "/guides/move-saves-from-another-emulator/", "/features/icloud-saves/"],
  cta: { heading: "Bring your saves. All of them.", text: "Phosphor is free on the App Store. Your saves stay yours." },
};
