export default {
  path: "/features/library/",
  section: "features",
  order: 22,
  schema: "software",
  kicker: "Feature",
  title: "Organize your game library on iPhone and iPad | Phosphor",
  description: "Search, filter, sort and favorite your games in Phosphor's library. Rename them, choose your own artwork, and import a whole folder or a zip in one go.",
  h1: "The library: every game where you left it",
  card: { title: "Library", text: "Search, filter, favorite and rename your games." },
  lede: [
    "Three games are no trouble. Three hundred need a system. Phosphor's library gives you search, filters, sorting and Favorites, so the game you want is never more than a moment away.",
    "It's also where games come in, and where each game's saves and details live.",
  ],
  facts: [
    ["Find", "Search and platform filters"],
    ["Sort", "Recent, or Name A to Z"],
    ["Make it yours", "Favorites, rename, artwork"],
    ["Import", "One file, many, a folder or a zip"],
  ],
  sections: [
    {
      h2: "Find a game fast",
      blocks: [
        { specs: [
          ["Search", "Type part of a name."],
          ["Platform filters", "Show only GB/GBC, GBA or DS games."],
          ["Sort", "Order the library by Recent, or by Name A to Z."],
          ["Favorites", "Mark the games you come back to, and keep them close."],
        ] },
      ],
    },
    {
      h2: "Organize your ROMs your way",
      blocks: [
        "Game files don't always arrive with tidy names. You can fix that in the library.",
        { ul: [
          "**Rename.** Give a game the name you'd call it.",
          "**Change Artwork.** Pick a photo of your own for the game's artwork: the box, the cartridge on your shelf, anything you like.",
          "**Game Details.** See what Phosphor knows about a game. It's also one of the places you can start a [ROM hack patch](/features/rom-patcher/).",
        ] },
        { note: "On iPhone and iPad there's no automatic box art, so artwork is yours to choose. The [Mac app](/emulator-for-mac/) can fetch box art automatically." },
      ],
    },
    {
      h2: "Bring games in, one or many",
      blocks: [
        "Phosphor doesn't include games. You add your own legally obtained game files, and there's more than one way in.",
        { ul: [
          "**Add.** Tap Add in the library and choose a file from the Files app or iCloud Drive.",
          "**Open with Phosphor.** Open a game file from Files, AirDrop or Mail and it opens in Phosphor.",
          "**Bulk import.** \"Bulk Import Game Files or ZIPs…\" takes many files at once.",
          "**Folder import.** \"Import Game Folder…\" brings in a whole folder.",
        ] },
        "Phosphor reads `.gb`, `.gbc` and `.gba` files, and `.nds` files on iPhone and iPad. A `.zip` archive with a game inside works too.",
        "Phosphor's own folder shows up in the Files app, if you'd rather manage things there. For step-by-step help, see the [guide to adding games](/guides/add-games/) and the [guide to game file types](/guides/game-file-types/).",
      ],
    },
    {
      h2: "More than a list",
      blocks: [
        "Long-press a game and the library becomes a toolbox.",
        { ul: [
          "Import, export or share the game's save file. [More about save files](/features/save-management/).",
          "Restore an earlier save if a new one went wrong.",
          "Delete a save to start a game fresh.",
        ] },
        "The library is also where you send a game to your wrist, with \"Play on Apple Watch\". [More about the watch app](/apple-watch-emulator/).",
      ],
    },
    {
      h2: "One thing to know about filenames",
      blocks: [
        "Game files aren't backed up to iCloud. If you reinstall Phosphor, you'll re-import your games.",
        "Import them with their original filenames. That's how Phosphor reconnects each game to its saves. If you like to tidy filenames, keep a note of the originals.",
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor download box art automatically?", a: "Not on iPhone or iPad. You can pick your own photo with Change Artwork. The Mac app can fetch box art automatically." },
    { q: "Can I import many games at once?", a: "Yes. Use \"Bulk Import Game Files or ZIPs…\" for many files, or \"Import Game Folder…\" for a whole folder." },
    { q: "Can Phosphor open zip files?", a: "Yes. A `.zip` archive containing a game, a patch or a mod can be imported directly." },
    { q: "Can I filter my library by system?", a: "Yes. Platform filters show only GB/GBC, GBA or DS games. You can also search by name and mark Favorites." },
    { q: "How do I send a game to my Apple Watch?", a: "Use \"Play on Apple Watch\" in the library. The game syncs from your iPhone, then plays offline on the watch." },
  ],
  related: ["/guides/add-games/", "/features/save-management/", "/guides/game-file-types/"],
  cta: { heading: "A tidy shelf for every cartridge.", text: "Phosphor is free on the App Store. The games are yours to bring." },
};
