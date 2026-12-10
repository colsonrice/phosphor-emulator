export default {
  path: "/guides/back-up-and-restore-saves/",
  section: "guides",
  order: 15,
  schema: "article",
  kicker: "Guide",
  title: "How to back up emulator saves on iPhone | Phosphor",
  description: "Export a .sav file, keep a second copy in iCloud, and roll back with Earlier Saves. How to back up and restore your game saves in Phosphor on iPhone and iPad.",
  h1: "How to back up and restore your saves",
  card: { title: "Back up your saves", text: "Keep a copy of your progress, and get it back when you need it." },
  lede: [
    "A save file is tiny, and it can hold 100 hours of your life. By the end of this guide you'll have a copy of yours somewhere safe, and you'll know how to bring it back.",
  ],
  facts: [
    ["Back up", "Export .sav or Share"],
    ["Second copy", "Sync Saves to iCloud"],
    ["Roll back", "Earlier Saves…"],
  ],
  sections: [
    {
      h2: "Back up a save file",
      blocks: [
        { ol: [
          "Long-press the game in your library.",
          "Choose **Export .sav** to save a copy of the file, or **Share** to send it to another app or device.",
          "Keep the copy somewhere other than this device: iCloud Drive, your computer, or a drive.",
        ] },
        "The `.sav` file is your in-game save, the same kind of save the cartridge kept. It works across most emulators, which makes it the most useful thing to back up.",
      ],
    },
    {
      h2: "Keep a second copy in iCloud",
      blocks: [
        "Open Phosphor's settings and turn on **Sync Saves to iCloud**. Your in-game saves, quick saves and save-state slots then sync across every device on the same Apple Account, including your Mac.",
        "That's a second copy you don't have to think about. The full setup is in [how to sync saves with iCloud](/guides/sync-saves-with-icloud/).",
        { note: "Sync keeps your devices matching. It isn't an archive. For a save you'd hate to lose, keep an exported file too." },
      ],
    },
    {
      h2: "Back up save states",
      blocks: [
        "Save states can be exported as well. You'll find your states on the **Saves** screen, each with a screenshot so you can tell them apart.",
        "One thing to know: a save state only works in Phosphor. A `.sav` file works in most emulators. If you want a backup you can use anywhere, save inside the game and export the `.sav`. There's more on the difference in [save states](/features/save-states/).",
      ],
    },
    {
      h2: "Restore a save file",
      blocks: [
        { h3: "From a file you exported" },
        { ol: [
          "Long-press the game in your library.",
          "Choose **Import .sav**.",
          "Pick your backup file.",
        ] },
        { h3: "From Earlier Saves" },
        "Phosphor keeps automatic backups of your saves. If a save was replaced and you want the old one back, you don't need a file of your own.",
        { ol: [
          "Long-press the game in your library.",
          "Choose **Earlier Saves…**.",
          "Pick the backup you want and restore it.",
        ] },
      ],
    },
    {
      h2: "Reinstalling Phosphor",
      blocks: [
        "Game files aren't backed up to iCloud. After you reinstall, you'll need to add your games again.",
        { ol: [
          "Before you delete anything, export the saves you care about.",
          "Install Phosphor again. If you use iCloud sync, check that **Sync Saves to iCloud** is on.",
          "Re-import your games with their original filenames. The filename is what reconnects each save to its game.",
          "If a save is still missing, long-press the game and use **Import .sav** with your exported copy.",
        ] },
        "Renamed a game file since you first imported it? Change it back before you import. See [how to add games](/guides/add-games/) for the import steps.",
      ],
    },
  ],
  faq: [
    { q: "How do I back up emulator saves on iPhone?", a: "In Phosphor, long-press the game in your library and choose Export .sav or Share. Keep the file somewhere other than your phone." },
    { q: "Can I get back a save I replaced?", a: "Usually, yes. Long-press the game and open Earlier Saves. Phosphor keeps automatic backups there that you can restore." },
    { q: "Will my saves come back after I reinstall?", a: "Re-import your games with their original filenames to reconnect your saves. Keep an exported copy as well, to be safe." },
    { q: "Can I open an exported save in another emulator?", a: "A standard `.sav` file works across most emulators. Save states don't transfer between different emulators." },
  ],
  related: ["/features/save-management/", "/guides/sync-saves-with-icloud/", "/guides/move-saves-from-another-emulator/"],
  cta: { heading: "Save early. Back up sometimes.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
