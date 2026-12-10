export default {
  path: "/gen1recomp/",
  section: "gen1recomp",
  crumb: "Gen1Recomp",
  schema: "software",
  kicker: "Gen1Recomp",
  title: "Gen1Recomp on iPhone and iPad: Pokémon in 3D | Phosphor",
  description: "Gen1Recomp runs 11 Pokémon games natively on iPhone and iPad from your own cartridge file, which makes mods possible, 3D voxel mods included. Free.",
  h1: "Gen1Recomp: your cartridge, a different engine",
  card: { title: "Gen1Recomp", text: "Run 11 Pokémon games natively, with mods and 3D." },
  lede: [
    "Gen1Recomp is a second way to play inside Phosphor. Instead of emulating the console, it runs the game natively from your own cartridge file. That's what makes mods possible, including voxel mods that redraw the world in 3D.",
    "It's on iPhone and iPad, it's free, and it supports 11 Pokémon games.",
  ],
  facts: [
    ["Games", "11 Pokémon games"],
    ["Mods in Discover", "More than 650"],
    ["You bring", "Your own cartridge file"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "What is Gen1Recomp on iPhone?",
      blocks: [
        "It's the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, built into Phosphor as a separate game engine. Phosphor's release notes also call it \"the 3D engine\".",
        "In the app, a supported game gives you two choices: \"Play in emulator\", the regular way, and \"Play with Gen1Recomp\". The [guide to playing with Gen1Recomp](/guides/play-with-gen1recomp/) walks through the first launch.",
      ],
    },
    {
      h2: "The 11 games, and what you need",
      blocks: [
        { table: {
          head: ["Game", "System", "Status"],
          rows: [
            ["Pokémon Red", "Game Boy", "Supported"],
            ["Pokémon Blue", "Game Boy", "Supported"],
            ["Pokémon Yellow", "Game Boy", "Supported"],
            ["Pokémon Gold", "Game Boy Color", "Supported"],
            ["Pokémon Silver", "Game Boy Color", "Supported"],
            ["Pokémon Crystal", "Game Boy Color", "Supported"],
            ["Pokémon FireRed", "Game Boy Advance", "Experimental"],
            ["Pokémon LeafGreen", "Game Boy Advance", "Experimental"],
            ["Pokémon Ruby", "Game Boy Advance", "Experimental"],
            ["Pokémon Sapphire", "Game Boy Advance", "Experimental"],
            ["Pokémon Emerald", "Game Boy Advance", "Experimental"],
          ],
        } },
        "Experimental means the world, battles and saving work, but scripted scenes and events can misbehave.",
        "Phosphor doesn't include games. You need your own cartridge file for each one. Phosphor checks that it's a known original dump and reads it once. After that, launches go straight in.",
        "More on each group: [Red, Blue and Yellow](/gen1recomp/red-blue-yellow/), [Gold, Silver and Crystal](/gen1recomp/gold-silver-crystal/), and [the five Game Boy Advance games](/gen1recomp/gen-3/).",
      ],
    },
    {
      h2: "Gen1Recomp or the emulator?",
      blocks: [
        "You don't have to pick one forever. They do different things.",
        { table: {
          head: ["", "Emulator", "Gen1Recomp"],
          rows: [
            ["Games", "Game Boy, Game Boy Color, GBA and DS games", "11 Pokémon games"],
            ["Mods", "No. ROM hack patches instead", "Yes, from Discover"],
            ["Rewind", "Yes", "No"],
            ["Cheat codes", "Yes", "No"],
            ["Devices", "iPhone, iPad, Mac and Apple Watch", "iPhone and iPad"],
            ["Save for the six Game Boy and Game Boy Color games", "Shared with Gen1Recomp", "Shared with the emulator"],
            ["Save for the five Game Boy Advance games", "Its own", "Its own, for now"],
          ],
        } },
        "For Red, Blue, Yellow, Gold, Silver and Crystal, your in-game save carries both ways. Play with a mod today and with rewind tomorrow, on the same save.",
        "For FireRed, LeafGreen, Ruby, Sapphire and Emerald, Gen1Recomp keeps its own separate save for now.",
        { note: "A save that gets replaced is kept in Earlier Saves, so you can bring it back." },
      ],
    },
    {
      h2: "Controls and engine versions",
      blocks: [
        "Gen1Recomp has 3 control choices: \"Phosphor Full Screen\", \"Phosphor Console\" and \"Mod's Own\".",
        "The engine comes in versions, and you choose how closely to follow them. For each game, pick an engine version: Latest Stable, Preview or Recommended. You can download other versions, and you can undo a switch.",
      ],
    },
    {
      h2: "Mods",
      blocks: [
        "Mods are the main event. Discover, the in-app browser, lists more than 650 of them.",
        "Each mod downloads from its creator's own release and is checked against the exact file that was reviewed. If it doesn't match, nothing is installed. Mods run in a sandbox, kept apart from the rest of the app and your saves.",
        "Browse the [mod directory](/mods/), or read [how mods work in Phosphor](/features/mods/).",
      ],
    },
    {
      h2: "Credit where it's due",
      blocks: [
        "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp)",
        "Phosphor integrates Gen1Recomp independently. It isn't an official build and isn't endorsed by its authors. Phosphor includes it with written permission from BOIS CLUB GAMES.",
      ],
    },
  ],
  faq: [
    { q: "Does Gen1Recomp come with the Pokémon games?", a: "No. Phosphor doesn't include games. You add your own cartridge file, and Phosphor checks that it's a known original dump." },
    { q: "Is Gen1Recomp on the Mac or Apple Watch?", a: "No. Gen1Recomp is on iPhone and iPad only. The Mac and Apple Watch apps use the standard emulator." },
    { q: "Will I lose my save if I switch between the emulator and Gen1Recomp?", a: "Not for Red, Blue, Yellow, Gold, Silver or Crystal: the in-game save carries both ways. For the five Game Boy Advance games, Gen1Recomp keeps a separate save for now." },
    { q: "Can I use rewind or cheat codes in Gen1Recomp?", a: "No. Rewind and cheat codes are part of the standard emulator." },
    { q: "Is this an official Gen1Recomp build?", a: "No. Phosphor integrates Gen1Recomp independently, with written permission from BOIS CLUB GAMES. It isn't an official build and isn't endorsed by its authors." },
  ],
  related: ["/features/mods/", "/guides/play-with-gen1recomp/", "/pokemon-emulator-iphone/"],
  cta: { heading: "Same cartridge. Whole new angle.", text: "Phosphor is free on the App Store. Bring your own game and try Gen1Recomp." },
};
