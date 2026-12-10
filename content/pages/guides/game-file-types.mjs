export default {
  path: "/guides/game-file-types/",
  section: "guides",
  order: 18,
  schema: "article",
  kicker: "Guide",
  title: "Game file types: .gba, .nds, .sav, IPS and BPS | Phosphor",
  description: "What is a .gba file? A .sav file? An IPS or BPS patch? A plain guide to every game, save and patch file Phosphor opens, and why you don't need a BIOS.",
  h1: "Game files, explained",
  card: { title: "Game file types", text: "What .gba, .nds, .sav, IPS and BPS files are." },
  lede: [
    "A `.gba` file is a game. A `.sav` file is your progress in it. A `.bps` file is a set of changes somebody made to it.",
    "This page explains every file type Phosphor opens, in plain words.",
  ],
  sections: [
    {
      h2: "Every file type Phosphor opens",
      blocks: [
        { table: {
          head: ["Extension", "What it is", "Good to know"],
          rows: [
            ["`.gb`", "A Game Boy game", "iPhone, iPad, Mac and Apple Watch"],
            ["`.gbc`", "A Game Boy Color game", "iPhone, iPad, Mac and Apple Watch"],
            ["`.gba`", "A Game Boy Advance game", "iPhone, iPad, Mac and Apple Watch"],
            ["`.sgb`, `.agb`", "Less common extensions for Game Boy and GBA games", "Accepted too"],
            ["`.nds`", "A Nintendo DS game", "iPhone and iPad only"],
            ["`.sav`", "An in-game save", "Works across most emulators"],
            ["`.dsv`", "A DS save from DeSmuME or DraStic", "For DS games"],
            ["`.ips`, `.ups`, `.bps`, `.aps`, `.bsp`", "A patch", "Holds changes to a game, not the game"],
            ["xdelta", "A patch", "Includes xdelta3 and VCDIFF"],
            ["`.zip`", "An archive", "Can hold a game, a patch or a mod"],
          ],
        } },
        "To open a game, a patch or a zip, tap **Add** in your library, or open the file from Files, AirDrop or Mail. The steps are in [how to add games](/guides/add-games/).",
        "A save goes to its game. Long-press the game in your library and choose **Import .sav**.",
      ],
    },
    {
      h2: "What is a .gba file?",
      blocks: [
        "A `.gba` file is a copy of the data on a Game Boy Advance cartridge. A `.gb` file is the same idea for a Game Boy cartridge, `.gbc` for Game Boy Color, and `.nds` for a Nintendo DS card. People often call these files ROMs.",
        "Phosphor doesn't include games. You bring your own, from cartridges you own. Here's [how to back up your cartridges](/guides/back-up-your-cartridges/).",
      ],
    },
    {
      h2: "In-game saves and save states",
      blocks: [
        "These two get mixed up, and the difference matters when you move or back up your progress.",
        { specs: [
          ["In-game save", "The save the game writes itself when you choose Save in its menu. On a cartridge it lived on the cartridge. In an emulator it's a `.sav` file. Standard `.sav` files work across most emulators."],
          ["Save state", "A snapshot of the whole console at one moment, made by the emulator. Save states don't transfer between different emulators."],
        ] },
        "Phosphor gives you both. If you want progress you can take anywhere, save in the game. More in [save states](/features/save-states/) and [save management](/features/save-management/).",
      ],
    },
    {
      h2: "ROM hacks and patches, and IPS vs BPS",
      blocks: [
        "A ROM hack is a changed version of a game. A patch is the file a hack arrives in. It contains only the changes, not the game.",
        "You apply a patch to your own copy of the exact game the hack was made for, and you get a patched copy. In Phosphor, the patched copy is added to your library beside your original, and the original isn't changed.",
        { h3: "IPS vs BPS" },
        "IPS is the older format. It's a list of changes, and it doesn't check which game it's being applied to. BPS is newer. It records which game it was made for, so a mismatch can be noticed.",
        "You don't have to choose. Hack creators pick the format, and Phosphor reads IPS (and IPS32), UPS, BPS, APS, BSP and xdelta patches. See [how to patch ROM hacks](/guides/patch-rom-hacks/).",
      ],
    },
    {
      h2: "What a BIOS is, and why you don't need one",
      blocks: [
        "A BIOS is the small program built into a console that starts it up before the game takes over. Some emulators ask you to supply a copy as a file.",
        "Phosphor doesn't. It has its own built-in replacements for the GBA and DS BIOS, so no BIOS or firmware file is needed for any system. Your game file is enough.",
      ],
    },
  ],
  faq: [
    { q: "What is a .sav file?", a: "It's your in-game save: the progress the game itself writes when you save. Standard `.sav` files work across most emulators." },
    { q: "What is a .nds file?", a: "It's a copy of a Nintendo DS game. Phosphor plays `.nds` files on iPhone and iPad." },
    { q: "What's the difference between an IPS and a BPS patch?", a: "IPS is older and doesn't check which game it's applied to. BPS is newer and records the game it was made for. Phosphor reads both." },
    { q: "Do I need a BIOS file for Phosphor?", a: "No. Phosphor has its own built-in replacements, so no BIOS or firmware file is needed for any system." },
  ],
  related: ["/guides/add-games/", "/guides/patch-rom-hacks/", "/features/save-management/"],
  cta: { heading: "Now you speak file extension.", text: "Phosphor is free on the App Store. Bring your own games and it handles the rest." },
};
