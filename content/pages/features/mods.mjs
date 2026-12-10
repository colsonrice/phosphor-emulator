export default {
  path: "/features/mods/",
  section: "features",
  order: 16,
  schema: "software",
  kicker: "Feature",
  title: "Pokémon mods on iPhone and iPad with Gen1Recomp | Phosphor",
  description: "Browse more than 650 Gen1Recomp mods in Discover, Phosphor's mod browser. Each mod comes from its creator's own release and is checked before it installs.",
  h1: "Mods: the same game, remixed",
  card: { title: "Mods", text: "Browse and install Gen1Recomp mods from inside the app." },
  lede: [
    "You know these games by heart. Mods give you a reason to play them again: a world redrawn in 3D, new rules, a cleaner menu, a fresh soundtrack.",
    "On iPhone and iPad, Phosphor has a mod browser called Discover. Find a mod, install it, and play it on your own copy of the game.",
  ],
  facts: [
    ["Mod browser", "Discover"],
    ["Mods listed", "More than 650"],
    ["Games", "11 Pokémon games"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "How Pokémon mods work on iPhone",
      blocks: [
        "Mods don't run on the emulator. They run on [Gen1Recomp](/gen1recomp/), a separate game engine built into Phosphor. Instead of emulating the console, Gen1Recomp runs the game natively from your own cartridge file, and that's what makes mods possible.",
        "It supports 11 Pokémon games: Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald. The last five are experimental.",
        "Phosphor doesn't include games. You add your own cartridge file, and the mods build on that.",
      ],
    },
    {
      h2: "Discover: the mod browser",
      blocks: [
        "Discover lists more than 650 mods for Gen1Recomp, along with ROM hack patches. You can browse the catalog on this site too, in the [mod directory](/mods/).",
        "A few places to start:",
        { ul: [
          "[Voxel and 3D mods](/mods/categories/voxel/) redraw the world in 3D.",
          "[Quality-of-life mods](/mods/categories/quality-of-life/) smooth out the small frictions.",
          "Gameplay mods change the rules.",
        ] },
        "Some entries only link to the creator's page. Those are there so you can find the mod and read about it, even when it can't be installed from the app.",
      ],
    },
    {
      h2: "How installs are checked",
      blocks: [
        "A mod you can install from Discover was reviewed as one exact file. When you install, Phosphor downloads the mod and checks it against that file.",
        { ul: [
          "**If it matches,** the mod installs.",
          "**If it doesn't match,** nothing is installed.",
        ] },
        "Mods also run in a sandbox: a walled-off space, kept apart from the rest of the app and from your saves.",
      ],
    },
    {
      h2: "Creators keep their files",
      blocks: [
        "Each mod downloads from its creator's own release. Phosphor keeps no copy. The person who made the mod stays in charge of it, and their release page is where the download comes from.",
        "Have a mod as a `.zip` archive already? You can import that too. The [guide to installing mods](/guides/install-mods/) walks through both ways.",
      ],
    },
    {
      h2: "Mods and ROM hacks are different things",
      blocks: [
        "A mod runs on Gen1Recomp, on iPhone and iPad. A ROM hack is a patch you apply to a game file, and the patched game plays in the standard emulator on iPhone, iPad and Mac.",
        "If what you have is a patch file, you want the [ROM hack patcher](/features/rom-patcher/).",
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
    { q: "Can I use mods on the Mac or Apple Watch?", a: "No. Gen1Recomp and Discover are on iPhone and iPad. The Mac app can apply ROM hack patches." },
    { q: "Are mods safe to install?", a: "Each download is checked against the exact file that was reviewed, and nothing installs if it doesn't match. Mods run in a sandbox, kept apart from the rest of the app and your saves." },
    { q: "Are there 3D mods for Gold, Silver and Crystal?", a: "Yes. Voxel mods, which redraw the world in 3D, exist for Red, Blue and Yellow and for Gold, Silver and Crystal." },
    { q: "Do I need my own copy of the game?", a: "Yes. Phosphor doesn't include games. Mods run on your own cartridge file for one of the 11 supported Pokémon games." },
  ],
  related: ["/gen1recomp/", "/mods/", "/guides/install-mods/"],
  cta: { heading: "Your old favorite has new tricks.", text: "Phosphor is free on the App Store. Bring your own game, then open Discover." },
};
