export default {
  path: "/guides/are-emulators-legal/",
  section: "guides",
  order: 19,
  schema: "article",
  kicker: "Guide",
  title: "Are emulators legal on iPhone? | Phosphor",
  description: "Apple has allowed retro game emulators on the App Store worldwide since April 2024. Here's where the legal questions really are, and what Phosphor does.",
  h1: "Are emulators legal on iPhone?",
  card: { title: "Are emulators legal?", text: "What's allowed on the App Store, and where the real questions are." },
  lede: [
    "The short answer: an emulator is software, and Apple has allowed retro game emulators on the App Store worldwide since April 2024. Phosphor is on the App Store.",
    "The longer answer is about game files, not the emulator. Here it is, plainly. One note first: this page isn't legal advice.",
  ],
  facts: [
    ["On the App Store", "Yes"],
    ["Games included", "None"],
    ["BIOS or firmware included", "None"],
  ],
  sections: [
    {
      h2: "An emulator is software",
      blocks: [
        "An emulator is a program that behaves like a game console. It's the console, not the cartridge. It doesn't contain any games.",
        "Phosphor's Game Boy, Game Boy Color and Game Boy Advance emulation is written for Phosphor. Its Nintendo DS emulation is built on SkyEmu, an open-source core under the MIT license. The licenses are on the [licenses page](/licenses.html).",
      ],
    },
    {
      h2: "Are emulators allowed on the App Store?",
      blocks: [
        "Yes. Apple has allowed retro game emulators on the App Store worldwide since April 2024.",
        "Phosphor is one of the apps there. It's published by SquatchCraft LLC, it's free, and it collects no data. More on that in [free and private](/features/free-and-private/).",
      ],
    },
    {
      h2: "The real questions are about game files",
      blocks: [
        "When people ask whether it's legal to use a GBA emulator, the question is usually about the game files, not the emulator.",
        "The law on copying and using game files varies by country. This page can't tell you what applies where you live, and it isn't legal advice. If it matters to you, check the rules for your country.",
        "What we can tell you is what Phosphor is built for: playing games you own. Bring your own legally obtained game files. Use files from cartridges you own. Our guide on [backing up your cartridges](/guides/back-up-your-cartridges/) explains how.",
      ],
    },
    {
      h2: "What's in Phosphor, and what isn't",
      blocks: [
        "Phosphor doesn't include games, and it's built around the files you bring.",
        { ul: [
          "**No games included.** There are no games, no BIOS and no firmware in the app. Your library starts empty and holds only what you add.",
          "**Its own BIOS replacements.** Phosphor has its own built-in replacements for the GBA and DS BIOS, so no BIOS file is needed for any system.",
          "**Mods and patches, never games.** Discover, the in-app browser, lists mods and ROM hack patches. A patch contains only the changes. You still need your own copy of the game it was made for.",
          "**Creators' files stay with creators.** Each mod downloads from its creator's own release. Phosphor keeps no copy.",
        ] },
        "If you're wondering what all those file types are, [game files, explained](/guides/game-file-types/) covers them.",
      ],
    },
  ],
  faq: [
    { q: "Are emulators allowed on the App Store?", a: "Yes. Apple has allowed retro game emulators on the App Store worldwide since April 2024. Phosphor is one of them." },
    { q: "Is it legal to use a GBA emulator?", a: "An emulator is software, and Phosphor is available on the App Store. The legal questions are about game files, and those laws vary by country. This page isn't legal advice." },
    { q: "Does Phosphor include any games or BIOS files?", a: "No. The app comes with no games, no BIOS and no firmware. Everything in your library is a file you added." },
    { q: "Where do I get games for Phosphor?", a: "Phosphor is built for playing games you own. Use files from cartridges you own. See [how to back up your cartridges](/guides/back-up-your-cartridges/)." },
    { q: "Is Phosphor affiliated with Nintendo?", a: "No. Nintendo, Game Boy, Nintendo DS and Pokémon are trademarks of their owners, and Phosphor isn't affiliated with them." },
  ],
  related: ["/features/free-and-private/", "/guides/back-up-your-cartridges/", "/about/"],
  cta: { heading: "Bring your own games.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
