export default {
  path: "/guides/play-with-gen1recomp/",
  section: "guides",
  order: 8,
  schema: "article",
  kicker: "Guide",
  title: "How to play Pokémon in 3D on iPhone | Phosphor",
  description: "Play your own Pokémon cartridge file with Gen1Recomp on iPhone or iPad: choose Play with Gen1Recomp, then add 3D voxel mods. Setup takes about 3 minutes.",
  h1: "How to play Pokémon with Gen1Recomp",
  card: { title: "Play with Gen1Recomp", text: "Open your own Pokémon game in the engine that makes mods possible." },
  lede: [
    "By the end of this guide, your own copy of a Pokémon game will be running on Gen1Recomp, the engine that makes mods possible, including voxel mods that redraw the world in 3D. Setup takes about 3 minutes.",
    "Gen1Recomp doesn't emulate the console. It runs the game natively from your own cartridge file, and it's built into Phosphor on iPhone and iPad.",
  ],
  facts: [
    ["Time", "About 3 minutes"],
    ["Devices", "iPhone and iPad"],
    ["Games", "11 Pokémon games"],
    ["Your save", "Carries both ways for Gen 1 and Gen 2"],
  ],
  sections: [
    {
      h2: "What you need",
      blocks: [
        { ul: [
          "**An iPhone or iPad** with Phosphor. Gen1Recomp isn't on Mac or Apple Watch.",
          "**Your own cartridge file** for one of the 11 supported games.",
        ] },
        { table: {
          head: ["Games", "In Gen1Recomp"],
          rows: [
            ["Red, Blue and Yellow", "Supported"],
            ["Gold, Silver and Crystal", "Supported"],
            ["FireRed, LeafGreen, Ruby, Sapphire and Emerald", "Experimental"],
          ],
        } },
        "Experimental means the world, battles and saving work, but scripted scenes and events can misbehave.",
      ],
    },
    {
      h2: "Use Gen1Recomp on iPhone",
      blocks: [
        { ol: [
          "[Add your cartridge file](/guides/add-games/) to Phosphor, if it isn't in your library yet.",
          "Find the game in your library and choose **Play with Gen1Recomp**.",
          "Wait while Phosphor checks that the file is a known original dump and reads it. This happens once.",
          "Play. Later launches go straight in.",
        ] },
        "To play Pokémon in 3D on your iPhone, add a voxel mod next. Voxel mods exist for Red, Blue, Yellow, Gold, Silver and Crystal. [How to install mods](/guides/install-mods/) takes it from here.",
        { h3: "Pick a control style" },
        "Gen1Recomp has 3 control styles: **Phosphor Full Screen**, **Phosphor Console** and **Mod's Own**. Try each one and keep the style that suits the mod you're playing.",
      ],
    },
    {
      h2: "How your save carries over",
      blocks: [
        "It depends on the game.",
        { ul: [
          "**Red, Blue, Yellow, Gold, Silver and Crystal.** Your in-game save carries both ways between the emulator and Gen1Recomp. Switch whenever you like without losing progress.",
          "**FireRed, LeafGreen, Ruby, Sapphire and Emerald.** Gen1Recomp keeps its own separate save for now.",
        ] },
        "When a save gets replaced, Phosphor keeps the old one in **Earlier Saves**.",
        { h3: "Switch back to the emulator" },
        "Choose **Play in emulator** for the same game and you're back on Phosphor's standard emulator. That's where [rewind](/features/rewind/) and [cheat codes](/features/cheats/) live. They aren't part of Gen1Recomp.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**Phosphor won't accept your file.** Gen1Recomp needs a known original dump. A patched or modified file won't pass the check. [Back up your own cartridge](/guides/back-up-your-cartridges/) for a clean copy.",
          "**Your Gen 3 progress isn't there.** FireRed, LeafGreen, Ruby, Sapphire and Emerald keep a separate save in Gen1Recomp for now.",
          "**A scene in a Gen 3 game misbehaves.** Those games are experimental. The standard emulator plays them too, with its own save.",
          "**You can't find rewind or cheats.** They're part of the standard emulator, not Gen1Recomp.",
          "**A save looks wrong after switching.** Look in **Earlier Saves**. Replaced saves are kept there.",
        ] },
      ],
    },
    {
      h2: "Credit",
      blocks: [
        "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp)",
        "Phosphor integrates it independently. It isn't an official build and isn't endorsed by its authors. Phosphor includes it with written permission from BOIS CLUB GAMES. [More about Gen1Recomp](/gen1recomp/).",
      ],
    },
  ],
  faq: [
    { q: "Is Gen1Recomp an emulator?", a: "No. It's a separate game engine built into Phosphor. An emulator imitates the console, and Gen1Recomp runs the game natively from your own cartridge file." },
    { q: "Do I lose my save when I switch to Gen1Recomp?", a: "Not in Red, Blue, Yellow, Gold, Silver or Crystal, where the save carries both ways. The 5 Gen 3 games keep a separate Gen1Recomp save for now." },
    { q: "Is the game in 3D as soon as I open it?", a: "No. Gen1Recomp makes mods possible, and voxel mods are what redraw the world in 3D. They exist for Red, Blue, Yellow, Gold, Silver and Crystal, and you install one from Discover, Phosphor's in-app mod browser." },
    { q: "Does Gen1Recomp work on Mac?", a: "No. It's on iPhone and iPad only." },
    { q: "Does Phosphor include the Pokémon games?", a: "No. You need your own cartridge file. Phosphor checks it's a known original dump and reads it once." },
  ],
  related: ["/gen1recomp/", "/guides/install-mods/", "/features/mods/"],
  cta: { heading: "Your cartridge. A new engine.", text: "Phosphor is free on the App Store for iPhone and iPad. No ads, no account, no tracking." },
};
