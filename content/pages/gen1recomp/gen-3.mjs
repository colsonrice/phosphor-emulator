export default {
  path: "/gen1recomp/gen-3/",
  section: "gen1recomp",
  schema: "software",
  kicker: "Gen1Recomp",
  title: "Pokémon FireRed and Emerald mods on iPhone | Phosphor",
  description: "Gen1Recomp runs Pokémon FireRed, LeafGreen, Ruby, Sapphire and Emerald with mods on iPhone and iPad. All five are experimental. Here's what that means.",
  h1: "FireRed, LeafGreen, Ruby, Sapphire and Emerald: early days",
  card: { title: "The five GBA games", text: "FireRed, LeafGreen, Ruby, Sapphire and Emerald with mods. Experimental for now." },
  lede: [
    "Gen1Recomp runs five Game Boy Advance Pokémon games on iPhone and iPad: FireRed, LeafGreen, Ruby, Sapphire and Emerald. That means mods for them too.",
    "First, the honest part. All five are experimental, and Gen1Recomp keeps its own separate save for them. Read on before you start a long playthrough.",
  ],
  facts: [
    ["Games", "FireRed, LeafGreen, Ruby, Sapphire, Emerald"],
    ["Status", "Experimental"],
    ["Save", "Separate from the emulator"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "What experimental means",
      blocks: [
        "It means these games are playable, and not finished.",
        { table: {
          head: ["Part of the game", "In Gen1Recomp today"],
          rows: [
            ["The world", "Works"],
            ["Battles", "Work"],
            ["Saving", "Works"],
            ["Scripted scenes and events", "Can misbehave"],
          ],
        } },
        "A scripted scene is a moment the game directs for you: a rival walking up, a story event starting. Those are the places to expect trouble.",
        "So treat Gen1Recomp as the place to try things with these five games, and expect a rough edge now and then.",
      ],
    },
    {
      h2: "A separate save, for now",
      blocks: [
        "With the six Game Boy and Game Boy Color games, your save carries both ways between the emulator and Gen1Recomp. With these five, it doesn't.",
        "Gen1Recomp keeps its own separate save for FireRed, LeafGreen, Ruby, Sapphire and Emerald for now. What you do in Gen1Recomp stays in Gen1Recomp, and your emulator save is a different save.",
        { note: "Have a playthrough you care about? Keep it in the emulator. It runs all five as regular Game Boy Advance games, and its save is the standard kind." },
      ],
    },
    {
      h2: "Pokémon FireRed and Emerald mods on iPhone",
      blocks: [
        "Mods are the reason to come here. Pick your game:",
        { ul: [
          "[Mods for Pokémon FireRed](/mods/games/firered/)",
          "[Mods for Pokémon LeafGreen](/mods/games/leafgreen/)",
          "[Mods for Pokémon Ruby](/mods/games/ruby/)",
          "[Mods for Pokémon Sapphire](/mods/games/sapphire/)",
          "[Mods for Pokémon Emerald](/mods/games/emerald/)",
        ] },
        "In the app, they're in Discover. Some entries only link to the creator's page. The others install in the app and run in a sandbox, away from your saves and everything else in Phosphor. There's more in [how mods work in Phosphor](/features/mods/).",
      ],
    },
    {
      h2: "What you need",
      blocks: [
        "Phosphor doesn't include games. You need your own cartridge file for the game you want to play, on an iPhone or iPad.",
        "On the first launch, Phosphor makes sure the file is a known original dump and reads it once. From then on the game opens directly. Then choose \"Play with Gen1Recomp\".",
        "Engine versions are worth knowing about here. For each game you can pick Latest Stable, Preview or Recommended, download others, and undo a switch if a version doesn't suit you.",
      ],
    },
    {
      h2: "When the emulator is the better choice",
      blocks: [
        "Phosphor's standard [GBA emulator](/gba-emulator-iphone/) plays all five games the regular way, and for now it's the steadier home for a main playthrough.",
        { ul: [
          "Rewind and cheat codes are part of the emulator, not Gen1Recomp.",
          "Link Cable play and [Pokémon trading](/features/pokemon-trading/) support all five.",
          "Shiny Hunt works with the GBA Pokémon games.",
          "The emulator also runs on Mac and Apple Watch.",
        ] },
        "Many people will want both: the emulator for the run that counts, Gen1Recomp for mods.",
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
    { q: "Can I play Pokémon Emerald with Gen1Recomp on iOS?", a: "Yes, on iPhone and iPad, with your own cartridge file. Emerald is experimental: the world, battles and saving work, but scripted scenes and events can misbehave." },
    { q: "Does my emulator save carry over to Gen1Recomp?", a: "Not for these five games. For now Gen1Recomp saves on its own, and your emulator save is a different save." },
    { q: "Does Phosphor include FireRed, Emerald or the other games?", a: "No. None of the five comes with Phosphor. Gen1Recomp runs each one from the file of a cartridge you own." },
    { q: "Which should I use for a full playthrough?", a: "The standard emulator is the steadier choice for now. Use Gen1Recomp when you want to try mods." },
  ],
  related: ["/gen1recomp/", "/gba-emulator-iphone/", "/features/mods/"],
  cta: { heading: "Rough edges, good company.", text: "Phosphor is free on the App Store. Bring your own cartridge file and see how far the mods go." },
};
