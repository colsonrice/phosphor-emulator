export default {
  path: "/guides/back-up-your-cartridges/",
  section: "guides",
  order: 2,
  schema: "article",
  kicker: "Guide",
  title: "How to back up Game Boy and GBA cartridges | Phosphor",
  description: "Copy a Game Boy, Game Boy Color or GBA cartridge and its save to a file with a cartridge reader, then play it in Phosphor on your iPhone. Here's how.",
  h1: "How to back up your Game Boy cartridges",
  card: { title: "Back up your cartridges", text: "Copy a cartridge you own, and its save, to a file you can play." },
  lede: [
    "By the end of this guide, a cartridge you own will be a file on your iPhone, playing in Phosphor with the save you started years ago. Allow about 15 minutes for the first cartridge. The next ones go faster.",
    "Backing up a cartridge is often called dumping it. Laws on making backup copies vary by country, and it's your responsibility to check the rules where you live before you start.",
  ],
  facts: [
    ["Time", "About 15 minutes"],
    ["You'll need", "Your cartridge, a cartridge reader and a computer"],
    ["You'll get", "A game file and a `.sav` save file"],
  ],
  sections: [
    {
      h2: "What you need",
      blocks: [
        { ul: [
          "**A cartridge you own.** Game Boy, Game Boy Color or Game Boy Advance.",
          "**A cartridge reader.** This is a small USB device that reads those cartridges and copies the game and its save to a computer.",
          "**A computer.** The reader plugs into it, and comes with its own instructions for copying files.",
          "**Phosphor on your iPhone or iPad.** It's free.",
        ] },
        "This guide doesn't recommend a specific reader. Whichever one you use, the steps are much the same.",
      ],
    },
    {
      h2: "Dump a Game Boy cartridge to a file",
      blocks: [
        { ol: [
          "Connect the cartridge reader to your computer.",
          "Insert the cartridge firmly. The reader's instructions show which way it faces.",
          "Copy the game to your computer. You'll get one file ending in `.gb`, `.gbc` or `.gba`, depending on the cartridge.",
          "Copy the save as well. It's a separate, much smaller file, usually ending in `.sav`.",
          "Give both files the same clear name, such as the game's title, and keep them together in one folder.",
        ] },
        "Don't skip step 4. The save file is how you continue where you left off, and it's the one thing on the cartridge that can't be replaced.",
        { note: "Many older cartridges keep their save alive with a small battery, and batteries run out. Copying the save while it's still there is a good reason to do this sooner, not later." },
      ],
    },
    {
      h2: "Move the game and its save to your iPhone",
      blocks: [
        { ol: [
          "Send the game file and the save file to your iPhone with AirDrop, or put them both in iCloud Drive.",
          "Open Phosphor, tap **Add** in the library and choose the game file.",
          "Long-press the game in the library and choose **Import .sav**. Pick the save file you copied.",
          "Start the game. Your save is there, where the cartridge left off.",
        ] },
        "There's more than one way to bring files in. [How to add games](/guides/add-games/) covers all of them.",
      ],
    },
    {
      h2: "Keep your backups safe",
      blocks: [
        "A backup only helps if you can find it later. Three habits are worth having.",
        { ul: [
          "**Keep the original filenames.** Game files aren't backed up to iCloud. If you ever reinstall Phosphor, re-import your games with their original filenames to reconnect your saves. Pick a name once and keep it.",
          "**Keep the copies on your computer.** Game files don't sync between devices, so that folder is your archive.",
          "**Sync your saves.** Turn on **Sync Saves to iCloud** if you play on more than one device. [How to sync saves with iCloud](/guides/sync-saves-with-icloud/).",
        ] },
        "A clean copy of an original cartridge is also what [Gen1Recomp](/gen1recomp/) asks for, if you'd like to play a supported Pokémon game with mods.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The reader can't see the cartridge.** Take the cartridge out, put it back in firmly and try again. Old contacts can be dusty.",
          "**The game won't open in Phosphor.** Check that the file ends in `.gb`, `.gbc` or `.gba`. If the copy was interrupted, copy the cartridge again.",
          "**There's no save file.** Some games never saved to the cartridge, and a cartridge whose battery has run out may have lost its save.",
          "**The wrong save ended up in your game.** Long-press the game and choose **Import .sav** again. **Earlier Saves…** in the same menu holds automatic backups you can restore. [More about backing up and restoring saves](/guides/back-up-and-restore-saves/).",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Is it legal to back up my own cartridges?", a: "It depends on where you live. Laws on making backup copies vary by country, so check yours. Phosphor is built for playing games you own. [More on emulators and the law](/guides/are-emulators-legal/)." },
    { q: "Which cartridge reader should I use?", a: "This guide doesn't recommend products. Look for a reader that supports the cartridges you own and can copy both the game and its save." },
    { q: "Will the save from my cartridge work in Phosphor?", a: "Yes. Phosphor uses standard `.sav` files. Add the game, then long-press it in the library and choose **Import .sav**." },
    { q: "Do I need to copy a BIOS file as well?", a: "No. Phosphor doesn't need a BIOS file for any system." },
  ],
  related: ["/guides/add-games/", "/guides/back-up-and-restore-saves/", "/guides/are-emulators-legal/"],
  cta: { heading: "Your old save deserves a new home.", text: "Phosphor is free on the App Store for iPhone, iPad, Mac and Apple Watch." },
};
