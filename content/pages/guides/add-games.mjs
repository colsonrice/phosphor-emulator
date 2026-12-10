export default {
  path: "/guides/add-games/",
  section: "guides",
  order: 1,
  schema: "article",
  kicker: "Guide",
  title: "How to add games to a GBA emulator on iPhone | Phosphor",
  description: "Add your own Game Boy, GBA and DS game files to Phosphor on iPhone or iPad from the Files app, iCloud Drive, AirDrop or Mail. It takes about a minute.",
  h1: "How to add your games to Phosphor",
  card: { title: "Add your games", text: "Import your own game files from Files, iCloud Drive, AirDrop or Mail." },
  lede: [
    "By the end of this guide, your own game files (often called ROMs) will be in Phosphor's library and ready to play. The first one takes about a minute.",
    "Phosphor doesn't include games, so you bring your own legally obtained files. You don't need a BIOS file for any system.",
  ],
  facts: [
    ["Time", "About a minute"],
    ["You'll need", "Your own game files"],
    ["Import from", "Files, iCloud Drive, AirDrop or Mail"],
    ["BIOS files", "None needed"],
  ],
  sections: [
    {
      h2: "Check you have the right kind of file",
      blocks: [
        "Phosphor opens these game files. If yours ends in one of these, you're set.",
        { table: {
          head: ["System", "File type", "Where it plays"],
          rows: [
            ["Game Boy", "`.gb`", "iPhone, iPad, Mac and Apple Watch"],
            ["Game Boy Color", "`.gbc`", "iPhone, iPad, Mac and Apple Watch"],
            ["Game Boy Advance", "`.gba`", "iPhone, iPad, Mac and Apple Watch"],
            ["Nintendo DS", "`.nds`", "iPhone and iPad only"],
            ["Zip archive", "`.zip` with a game inside", "Wherever the game inside plays"],
          ],
        } },
        "Phosphor also accepts `.sgb` and `.agb` files. Not sure what you have? [The guide to game file types](/guides/game-file-types/) explains each one.",
        "No files yet? Start by [backing up your own cartridges](/guides/back-up-your-cartridges/).",
      ],
    },
    {
      h2: "Add a game from the Files app or iCloud Drive",
      blocks: [
        "These steps are the same on iPhone and iPad.",
        { ol: [
          "Put the game file somewhere the Files app can see it, such as iCloud Drive or a folder on your iPhone.",
          "Open Phosphor and tap **Add** in the library.",
          "Find your file and tap it.",
          "The game appears in your library. Tap it to play.",
        ] },
        "Prefer to start from the file? Tap it in the Files app and it opens in Phosphor.",
      ],
    },
    {
      h2: "Send a game from your Mac with AirDrop",
      blocks: [
        "If your game files live on a Mac, AirDrop is the shortest route to your phone.",
        { ol: [
          "On your Mac, share the game file to your iPhone or iPad with AirDrop.",
          "Accept the file on your device and open it in Phosphor.",
          "Look in your library. The game is there.",
        ] },
        "Mail works too. Send the file to yourself, open the attachment on your iPhone and open it in Phosphor.",
      ],
    },
    {
      h2: "Add a whole collection at once",
      blocks: [
        "Adding games one at a time gets slow after the third cartridge. Phosphor has 2 options for a batch.",
        { ul: [
          "**Bulk Import Game Files or ZIPs…** takes several game files or zip archives at once.",
          "**Import Game Folder…** brings in a folder of games.",
        ] },
        "Once they're in, [the library](/features/library/) lets you search, filter by system, sort by Recent or by Name, and mark favorites.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The file won't open.** Check its file type against the table above. A zip needs to contain a game, a patch or a mod.",
          "**You can't play a DS game on your Mac or Apple Watch.** `.nds` games play on iPhone and iPad only. [More about playing DS games](/guides/play-ds-games/).",
          "**Your saves are missing after you reinstalled.** Game files aren't backed up to iCloud. Re-import them with their original filenames to reconnect your saves.",
          "**You have a save from another emulator.** Add the game first, then [move the save across](/guides/move-saves-from-another-emulator/).",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor come with games?", a: "No. Phosphor doesn't include games, a BIOS or firmware. You add your own legally obtained game files." },
    { q: "Do I need a BIOS file to play GBA or DS games?", a: "No. Phosphor has its own built-in replacements for the GBA and DS BIOS, so there's nothing extra to find." },
    { q: "Can I import a zip file without unzipping it?", a: "Yes. Phosphor opens `.zip` archives that contain a game, a patch or a mod." },
    { q: "Do my game files sync between my devices?", a: "No. Saves can sync through iCloud, but game files don't. Add your games on each iPhone, iPad or Mac you play on. [How iCloud saves work](/features/icloud-saves/)." },
    { q: "Where do game files come from?", a: "From cartridges you own. Laws on backup copies vary by country, and Phosphor is built for playing games you own. [How to back up your cartridges](/guides/back-up-your-cartridges/)." },
  ],
  related: ["/guides/back-up-your-cartridges/", "/guides/game-file-types/", "/features/library/"],
  cta: { heading: "Your shelf, in your pocket.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
