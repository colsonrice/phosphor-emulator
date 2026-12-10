export default {
  path: "/gen1recomp/red-blue-yellow/",
  section: "gen1recomp",
  schema: "software",
  kicker: "Gen1Recomp",
  title: "Pokémon Red, Blue and Yellow mods on iPhone | Phosphor",
  description: "Play Pokémon Red, Blue and Yellow with mods on iPhone and iPad, including voxel mods that redraw Kanto in 3D. Runs from your own cartridge file. Free.",
  h1: "Red, Blue and Yellow: Kanto, with mods",
  card: { title: "Red, Blue and Yellow", text: "The first three games, with mods and a shared save." },
  lede: [
    "You've walked out of Pallet Town more times than you can count. With Gen1Recomp, you can do it with mods: a Kanto redrawn in 3D, new rules, or small fixes you always wanted.",
    "It runs Pokémon Red, Blue and Yellow natively on iPhone and iPad, from your own cartridge file. And your save comes with you.",
  ],
  facts: [
    ["Games", "Red, Blue and Yellow"],
    ["Status", "Supported"],
    ["Save", "Shared with the emulator"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "Pokémon Red, Blue and Yellow mods on iPhone",
      blocks: [
        "Gen1Recomp is a separate game engine built into Phosphor. It doesn't emulate the Game Boy. It runs the game natively, and that's what lets a mod change how the game looks and plays.",
        "Each game has its own page in the mod directory:",
        { ul: [
          "[Mods for Pokémon Red](/mods/games/red/)",
          "[Mods for Pokémon Blue](/mods/games/blue/)",
          "[Mods for Pokémon Yellow](/mods/games/yellow/)",
        ] },
        "In the app, mods are in Discover. Phosphor keeps no copy of a mod. It downloads from the creator's own release, and it installs only if the file matches the one that was reviewed.",
      ],
    },
    {
      h2: "Pokémon Yellow in 3D",
      blocks: [
        "A voxel mod redraws the world in 3D, built from small blocks, so the routes and towns you know from above have depth.",
        "It's the same game underneath, on the same save. It looks like something new.",
        "See what's available in [voxel and 3D mods](/mods/categories/voxel/), then check the page for your game to see which ones run on it.",
      ],
    },
    {
      h2: "What you need",
      blocks: [
        "Phosphor doesn't include games. To play with Gen1Recomp you need:",
        { ul: [
          "An iPhone or iPad with Phosphor installed.",
          "Your own cartridge file for Pokémon Red, Blue or Yellow.",
        ] },
        "The first launch has one extra step: Phosphor confirms the file is a known original dump and reads it. Every launch after that goes straight in.",
        "Then choose \"Play with Gen1Recomp\". The [guide to playing with Gen1Recomp](/guides/play-with-gen1recomp/) covers it step by step.",
      ],
    },
    {
      h2: "One save, two ways to play",
      blocks: [
        "For these three games, your in-game save carries both ways between the emulator and Gen1Recomp. Switching doesn't cost you progress.",
        "That matters, because each side has things the other doesn't.",
        { table: {
          head: ["You want", "Play with"],
          rows: [
            ["Mods, including 3D", "Gen1Recomp"],
            ["Rewind", "The emulator"],
            ["Cheat codes", "The emulator"],
            ["To play on Mac or Apple Watch", "The emulator"],
          ],
        } },
        "So play your modded run, then choose \"Play in emulator\" when you want [rewind](/features/rewind/) for a hard battle. It's the same save.",
        { note: "A save that gets replaced is kept in Earlier Saves, so there's a way back." },
      ],
    },
    {
      h2: "Controls and engine versions",
      blocks: [
        "Pick your controls: \"Phosphor Full Screen\", \"Phosphor Console\" or \"Mod's Own\".",
        "You can also pick an engine version for each game: Latest Stable, Preview or Recommended. If a switch doesn't suit you, undo it.",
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
    { q: "Does Phosphor include Pokémon Red, Blue or Yellow?", a: "No. Phosphor doesn't include games. You add your own cartridge file, from a cartridge you own." },
    { q: "Can I play Pokémon Yellow in 3D on iPhone?", a: "That's what voxel mods are for: they redraw the world in 3D in Gen1Recomp. Check [mods for Pokémon Yellow](/mods/games/yellow/) to see which ones run on it." },
    { q: "Will my existing save work in Gen1Recomp?", a: "Yes. For Red, Blue and Yellow, the in-game save carries both ways between the emulator and Gen1Recomp." },
    { q: "Can I use rewind or cheats while playing with mods?", a: "Not in Gen1Recomp. Red, Blue and Yellow share their save with the emulator, so you can switch over when you want a rewind or a code." },
  ],
  related: ["/gen1recomp/", "/gen1recomp/gold-silver-crystal/", "/features/mods/"],
  cta: { heading: "Pallet Town, from a new angle.", text: "Phosphor is free on the App Store. Bring your own cartridge file and open Discover." },
};
