export default [
  {
    path: "/about/",
    section: "about",
    schema: "page",
    kicker: "About",
    crumb: "About",
    title: "About Phosphor Emulator and SquatchCraft",
    description: "Phosphor is a free emulator for Apple devices, made by SquatchCraft LLC. Here's what it is, what it stands for, and what it's built on.",
    h1: "A handheld that happens to be an app",
    lede: [
      "Phosphor started with a small idea: playing an old game on a new phone should feel like picking up the handheld, not like running a tool.",
      "So the controls are tuned, the screen glows the way you remember, and the app gets out of the way.",
    ],
    facts: [
      ["Made by", "SquatchCraft LLC"],
      ["Price", "Free"],
      ["First released", "February 2026"],
      ["Runs on", "iPhone, iPad, Mac, Apple Watch"],
    ],
    sections: [
      {
        h2: "What we believe",
        blocks: [
          { ul: [
            "**It should be free.** Phosphor has no ads, no subscriptions and no in-app purchases. Every feature is included.",
            "**Your play is your business.** There's no account, no analytics and no tracking. Your games and saves stay on your device, or in your own iCloud if you turn on sync.",
            "**Your games are yours.** Phosphor doesn't include games, ROMs or BIOS files, and never will. You bring the games you own.",
            "**Creators keep their work.** Mods and patches in Phosphor download from their creators' own releases. Phosphor never hosts them.",
          ] },
          "[More about free and private](/features/free-and-private/).",
        ],
      },
      {
        h2: "What it plays",
        blocks: [
          "Game Boy, Game Boy Color and Game Boy Advance on iPhone, iPad, Mac and Apple Watch. Nintendo DS on iPhone and iPad.",
          "That's four handhelds in one app, and it's on purpose. Phosphor would rather do a few systems with care than many in a hurry. [See what plays where](/emulators/).",
        ],
      },
      {
        h2: "What it's built on",
        blocks: [
          "The Game Boy, Game Boy Color and Game Boy Advance emulation is written for Phosphor. Nintendo DS emulation builds on SkyEmu, an open-source core under the MIT license, with Phosphor's own fixes.",
          "You never need a BIOS file. Phosphor includes its own replacements, written from public documentation.",
          "On iPhone and iPad, supported Pokémon games can also run on [Gen1Recomp](/gen1recomp/), which is what makes community mods possible.",
          { note: "Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (https://github.com/bryanthaboi/gen1recomp). Phosphor integrates it independently. It isn't an official build and isn't endorsed by its authors. Phosphor includes it with written permission from BOIS CLUB GAMES." },
          "Every open-source component is credited on the [licenses page](/licenses.html).",
        ],
      },
      {
        h2: "Who makes it",
        blocks: [
          "Phosphor is made by [SquatchCraft LLC](https://www.squatchcraft.com/), a small independent studio. It isn't affiliated with Nintendo or any game publisher.",
          "Have a question or found a bug? [Here's how to reach us](/support/).",
        ],
      },
    ],
    related: ["/features/", "/press/", "/faq/"],
  },
  {
    path: "/support/",
    section: "about",
    schema: "page",
    kicker: "Support",
    crumb: "Support",
    title: "Phosphor Emulator support and contact",
    description: "Get help with Phosphor Emulator: quick fixes for common problems, step-by-step guides, and how to contact SquatchCraft when you need a person.",
    h1: "Let's get you playing",
    hideGet: true,
    lede: [
      "Something not working? Most problems have a quick fix, and the common ones are written up. If yours isn't, there's a person at the other end.",
    ],
    sections: [
      {
        h2: "Start here",
        blocks: [
          { cards: [
            { href: "/guides/troubleshooting/", kicker: "Fixes", title: "Troubleshooting", text: "Games that won't import, saves that went missing, controllers that won't respond." },
            { href: "/faq/", kicker: "Answers", title: "FAQ", text: "What Phosphor plays, what it costs, and how saves work." },
            { href: "/guides/", kicker: "How-to", title: "Guides", text: "Step-by-step help for adding games, patching, trading and syncing." },
          ] },
        ],
      },
      {
        h2: "The three most common fixes",
        blocks: [
          { ul: [
            "**Saves missing after a reinstall.** Saves are matched to games by filename. Re-import your games with their original filenames and the saves reconnect.",
            "**A game won't import.** Check the file ends in `.gb`, `.gbc`, `.gba` or `.nds`. Nintendo DS files open on iPhone and iPad only.",
            "**Saves aren't syncing.** Turn on Sync Saves to iCloud on every device, and make sure they're signed in to the same Apple Account.",
          ] },
          "There are more in the [troubleshooting guide](/guides/troubleshooting/).",
        ],
      },
      {
        h2: "Contact us",
        blocks: [
          "Still stuck? Send a message through the [SquatchCraft support page](https://squatchcraft.com/syncboy-support.html). It helps to include your device, the game's system, and what you expected to happen.",
          "For a mod or patch listing, such as a wrong credit or a request to remove one, [open an issue on the catalog](https://github.com/colsonrice/phosphor-emulator/issues). Creator requests are handled first.",
        ],
      },
      {
        h2: "What we can't help with",
        blocks: [
          "We can't provide games, ROMs or BIOS files, or point you to them. Phosphor is built for playing games you own. [Here's how to back up your own cartridges](/guides/back-up-your-cartridges/).",
        ],
      },
    ],
    related: ["/guides/troubleshooting/", "/faq/", "/guides/add-games/"],
    cta: { heading: "New here?", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
  },
  {
    path: "/press/",
    section: "about",
    schema: "page",
    kicker: "Press kit",
    crumb: "Press kit",
    title: "Phosphor Emulator press kit: facts, logo and screenshots",
    description: "Everything you need to write about Phosphor Emulator: the fact sheet, short and long descriptions, logo files, screenshots and who to contact.",
    h1: "Writing about Phosphor?",
    lede: [
      "Thanks for taking a look. Here are the facts, some words you're welcome to borrow, and the pictures to go with them.",
    ],
    sections: [
      {
        h2: "Fact sheet",
        blocks: [
          { specs: [
            ["Name", "Phosphor Emulator"],
            ["Made by", "SquatchCraft LLC"],
            ["Price", "Free. No ads, subscriptions or in-app purchases."],
            ["Platforms", "iPhone, iPad, Mac and Apple Watch"],
            ["Requires", "iOS 17, iPadOS 17, macOS 14 or watchOS 10, or later"],
            ["Plays", "Game Boy, Game Boy Color and Game Boy Advance on every platform. Nintendo DS on iPhone and iPad."],
            ["Privacy", "No account, no analytics, no tracking. App Store label: Data Not Collected."],
            ["Games", "None included. Players bring their own legally obtained files. No BIOS needed."],
            ["App Store", "[apps.apple.com/us/app/phosphor-emulator/id6759676286](https://apps.apple.com/us/app/phosphor-emulator/id6759676286)"],
            ["Website", "[phosphoremulator.com](/)"],
          ] },
        ],
      },
      {
        h2: "In one sentence",
        blocks: [
          "Phosphor is a free emulator that plays Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games on Apple devices, with rewind, save states, iCloud saves and no ads or tracking.",
        ],
      },
      {
        h2: "In one paragraph",
        blocks: [
          "Phosphor is a free emulator for iPhone, iPad, Mac and Apple Watch. It plays Game Boy, Game Boy Color and Game Boy Advance games on all four, and Nintendo DS games on iPhone and iPad. Players bring their own games, and Phosphor adds what the original handhelds never had: hold-to-rewind, save states with screenshots, fast-forward up to 15×, saves that sync through iCloud, controller support, a ROM hack patcher, local trading, and a CRT display with 23 controller skins. On iPhone and iPad it also runs community mods for supported Pokémon games. There are no ads, no subscriptions, no accounts and no tracking.",
        ],
      },
      {
        h2: "What stands out",
        blocks: [
          { ul: [
            "**Free, all of it.** No paid tier, no ads. [Free and private](/features/free-and-private/).",
            "**Four Apple platforms.** Including a native Mac app and a watch app. [What plays where](/emulators/).",
            "**Nintendo DS without a BIOS file.** Single-screen and dual-screen layouts on iPhone and iPad. [Nintendo DS](/nintendo-ds-emulator-iphone/).",
            "**Trading without a second device.** Move a Pokémon between two of your own games. [Pokémon trading](/features/pokemon-trading/).",
            "**Mods, credited and checked.** More than 650 community mods, each downloaded from its creator. [Mod directory](/mods/).",
          ] },
        ],
      },
      {
        h2: "Logo and screenshots",
        blocks: [
          "The logo page has the badge and app icon, with direct links and embed code. [Get the logo](/logo.html).",
          "These screenshots show original demo art, not a commercial game. You're welcome to use them alongside coverage of Phosphor.",
          { img: { src: "/assets/phosphor/screenshot-3.webp", alt: "A Game Boy Advance game running in Phosphor on iPhone, with on-screen controls and a speed dial set to 3×", width: 600, height: 1299, caption: "Game Boy Advance on iPhone" } },
          { img: { src: "/assets/phosphor/screenshot-ds-dual.webp", alt: "A Nintendo DS game in Phosphor on iPhone showing both screens above the touch controls", width: 600, height: 1299, caption: "Nintendo DS, both screens" } },
        ],
      },
      {
        h2: "Good to know",
        blocks: [
          { ul: [
            "Phosphor doesn't include games, and isn't affiliated with Nintendo or any game publisher.",
            "Gen1Recomp, the engine behind mods, is the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC. Phosphor integrates it independently, with written permission. It isn't an official build and isn't endorsed by its authors.",
            "Please don't describe Phosphor as a way to get games. It's a way to play the ones you own.",
          ] },
        ],
      },
      {
        h2: "Contact",
        blocks: [
          "For press questions, use the [SquatchCraft support page](https://squatchcraft.com/syncboy-support.html) and mention that you're writing a story. [More ways to reach us](/support/).",
        ],
      },
    ],
    related: ["/about/", "/features/", "/emulators/"],
  },
];
