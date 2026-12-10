export default {
  path: "/guides/install-mods/",
  section: "guides",
  order: 7,
  schema: "article",
  kicker: "Guide",
  title: "How to install Pokémon mods on iPhone | Phosphor",
  description: "Install Gen1Recomp mods on iPhone or iPad with Phosphor: open your own Pokémon game with Gen1Recomp, browse Discover and install a mod. About 5 minutes.",
  h1: "How to install Pokémon mods on iPhone",
  card: { title: "Install mods", text: "Browse Discover and add a mod to your own Pokémon game." },
  lede: [
    "By the end of this guide, your own copy of a Pokémon game will be running with a mod you chose, maybe one that redraws the whole world in 3D. Allow about 5 minutes, most of it browsing.",
    "Mods run on Gen1Recomp, a separate game engine built into Phosphor. It's on iPhone and iPad, and it's free.",
  ],
  facts: [
    ["Time", "About 5 minutes"],
    ["Devices", "iPhone and iPad"],
    ["Mods in Discover", "More than 650"],
    ["Games", "11 Pokémon games"],
  ],
  sections: [
    {
      h2: "What you need",
      blocks: [
        { ul: [
          "**An iPhone or iPad.** Gen1Recomp and mods aren't on Mac or Apple Watch.",
          "**Your own cartridge file** for a supported game: Pokémon Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire or Emerald. [How to add games](/guides/add-games/).",
        ] },
        { note: "FireRed, LeafGreen, Ruby, Sapphire and Emerald are experimental in Gen1Recomp. The world, battles and saving work, but scripted scenes and events can misbehave." },
      ],
    },
    {
      h2: "Install a Gen1Recomp mod on iOS",
      blocks: [
        { ol: [
          "Find your game in the library and choose **Play with Gen1Recomp**. The first launch reads your cartridge file once. [The Gen1Recomp guide](/guides/play-with-gen1recomp/) covers this step in detail.",
          "Open **Discover**, Phosphor's in-app mod browser.",
          "Browse the mods for your game and pick one.",
          "Install it. Phosphor downloads the mod from its creator's own release.",
          "Play your game with Gen1Recomp and see the mod at work.",
        ] },
        "Not sure where to start? [Voxel mods](/mods/categories/voxel/) redraw the world in 3D. They exist for Red, Blue, Yellow, Gold, Silver and Crystal. You can also [browse the mod directory](/mods/) on this site before you open the app.",
      ],
    },
    {
      h2: "What Phosphor checks before it installs",
      blocks: [
        "A mod is someone else's work running inside your game, so Phosphor is careful with it.",
        { ul: [
          "**The file is checked.** Each download is compared with the exact file that was reviewed. If it doesn't match, nothing is installed.",
          "**Mods run in a sandbox.** They're kept apart from the rest of the app and your saves.",
          "**Phosphor keeps no copy.** Every mod downloads from its creator's own release.",
        ] },
        "Some entries in Discover only link to the creator's page. Follow the link to read how that creator shares their mod. If you end up with a `.zip` that contains a mod, open it in Phosphor the way you'd open a game file.",
      ],
    },
    {
      h2: "Choose an engine version",
      blocks: [
        "Gen1Recomp comes in more than one version, and you choose which one each game uses: **Latest Stable**, **Preview** or **Recommended**.",
        "You can download other versions too. If a mod stops behaving after a change, undo the switch.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**Nothing was installed.** If a download doesn't match the file that was reviewed, Phosphor installs nothing. That's the check doing its job. Try again later.",
          "**The entry only opens a web page.** Some mods are listed with a link to the creator's page and can't be installed from Discover.",
          "**Phosphor won't open your game with Gen1Recomp.** It checks that your file is a known original dump. A patched or modified file won't pass.",
          "**A mod misbehaves after an engine change.** Undo the switch, or choose a different engine version for that game.",
          "**You're on a Mac.** Gen1Recomp and mods are on iPhone and iPad only.",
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
    { q: "Do I have to pay for mods in Phosphor?", a: "Phosphor is free, with no in-app purchases, and Discover is part of the app. Each mod downloads from its creator's own release." },
    { q: "Can I install mods on a Mac?", a: "No. Gen1Recomp and mods are on iPhone and iPad only." },
    { q: "Which Pokémon games can I mod?", a: "Red, Blue, Yellow, Gold, Silver, Crystal, FireRed, LeafGreen, Ruby, Sapphire and Emerald. The last 5 are experimental in Gen1Recomp." },
    { q: "Can a mod damage my saves?", a: "Mods run in a sandbox, kept apart from the rest of the app and your saves. Phosphor also checks every download against the exact file that was reviewed." },
    { q: "Do I need my own game to use a mod?", a: "Yes. Phosphor doesn't include games, so you need your own cartridge file for each game you'd like to mod." },
  ],
  related: ["/features/mods/", "/mods/", "/guides/play-with-gen1recomp/"],
  cta: { heading: "Kanto looks different in 3D.", text: "Phosphor is free on the App Store for iPhone and iPad. No ads, no account, no tracking." },
};
