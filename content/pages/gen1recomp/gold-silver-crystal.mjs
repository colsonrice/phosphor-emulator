export default {
  path: "/gen1recomp/gold-silver-crystal/",
  section: "gen1recomp",
  schema: "software",
  kicker: "Gen1Recomp",
  title: "Pokémon Gold, Silver and Crystal mods on iPhone | Phosphor",
  description: "Play Pokémon Gold, Silver and Crystal with mods on iPhone and iPad. Gen1Recomp runs them from your own cartridge file and shares your save with the emulator.",
  h1: "Gold, Silver and Crystal: Johto, your way",
  card: { title: "Gold, Silver and Crystal", text: "Johto with mods, and a save that goes both ways." },
  lede: [
    "Johto is the region you keep meaning to go back to. Gen1Recomp gives you a reason: Gold, Silver and Crystal with mods, on iPhone and iPad, from your own cartridge file.",
    "Your save carries between Gen1Recomp and the emulator, so trying a mod never means starting over.",
  ],
  facts: [
    ["Games", "Gold, Silver and Crystal"],
    ["Status", "Supported"],
    ["Save", "Shared with the emulator"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "Pokémon Gold, Silver and Crystal mods on iPhone",
      blocks: [
        "Mods run on Gen1Recomp, a separate engine built into Phosphor. It runs the game natively instead of emulating the Game Boy Color, and that's what makes mods possible.",
        "Pick your game to see what's available:",
        { ul: [
          "[Mods for Pokémon Gold](/mods/games/gold/)",
          "[Mods for Pokémon Silver](/mods/games/silver/)",
          "[Mods for Pokémon Crystal](/mods/games/crystal/)",
        ] },
        "Not every mod runs on every game. Each game's page lists the ones that run on it.",
      ],
    },
    {
      h2: "What kinds of mods are there?",
      blocks: [
        "The mod directory sorts mods by what they change. A few categories worth a look:",
        { ul: [
          "[Voxel and 3D mods](/mods/categories/voxel/) redraw the world in 3D.",
          "Quality-of-life mods remove small frictions.",
          "Gameplay mods bring new rules and challenges.",
          "Sound and music mods change what you hear.",
        ] },
        "In the app, you'll find them in Discover. Each mod downloads from its creator's own release. Phosphor checks the download against the exact file that was reviewed, and installs nothing if it doesn't match.",
      ],
    },
    {
      h2: "What you need",
      blocks: [
        { ol: [
          "Get Phosphor on your iPhone or iPad.",
          "Add your own cartridge file for Gold, Silver or Crystal. Phosphor doesn't include games.",
          "Choose \"Play with Gen1Recomp\". Phosphor checks that the file is a known original dump and reads it once.",
          "Next time, the game goes straight in.",
        ] },
        "There's a fuller walkthrough in the [guide to playing with Gen1Recomp](/guides/play-with-gen1recomp/).",
      ],
    },
    {
      h2: "Your save goes both ways",
      blocks: [
        "For Gold, Silver and Crystal, the in-game save carries both ways between the emulator and Gen1Recomp. You can switch without losing progress.",
        "That's useful, because the two sides have different strengths. Mods live in Gen1Recomp. Rewind and cheat codes are part of the standard emulator, and so is play on the Mac and Apple Watch.",
        "Because the save is shared, a modded run doesn't close any doors. Switch to \"Play in emulator\" and the rest of Phosphor is there on the same save, from rewind to [Pokémon trading](/features/pokemon-trading/).",
        { note: "If a save gets replaced along the way, it's kept in Earlier Saves. You can restore it." },
      ],
    },
    {
      h2: "Controls and engine versions",
      blocks: [
        "For controls, choose \"Phosphor Full Screen\", \"Phosphor Console\" or \"Mod's Own\". Try each and keep the one that feels right.",
        "Each game can use its own engine version: Latest Stable, Preview or Recommended. You can download other versions, and a switch can be undone.",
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
    { q: "Does Phosphor come with Pokémon Gold, Silver or Crystal?", a: "No. No game comes with the app. Gen1Recomp runs Gold, Silver or Crystal from the file of a cartridge you own." },
    { q: "Can I keep my Crystal save when I try a mod?", a: "Yes. For Gold, Silver and Crystal, the in-game save carries both ways between the emulator and Gen1Recomp. Replaced saves are kept in Earlier Saves." },
    { q: "Do these mods work on the Mac?", a: "No. Gen1Recomp and its mods are on iPhone and iPad. The Mac app plays Gold, Silver and Crystal in the standard emulator." },
    { q: "Is Gen1Recomp support for these games experimental?", a: "No. Gold, Silver and Crystal are supported. The experimental games are FireRed, LeafGreen, Ruby, Sapphire and Emerald." },
  ],
  related: ["/gen1recomp/", "/gen1recomp/red-blue-yellow/", "/mods/"],
  cta: { heading: "Johto has a few surprises left.", text: "Phosphor is free on the App Store. Add your own Gold, Silver or Crystal cartridge file and see what Discover has." },
};
