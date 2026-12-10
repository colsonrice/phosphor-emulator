/// The three section hubs. Each lists its section's pages as cards, filled in
/// by resolveHubs() in scripts/lib/pages/load.mjs, so a new page appears on
/// its hub without a second edit.

export default [
  {
    path: "/emulators/",
    section: "hub",
    hub: "emulators",
    hubHeading: "Pick a system or a device",
    schema: "collection",
    kicker: "Emulators",
    crumb: "Emulators",
    title: "Game Boy, GBA and DS emulators for Apple devices | Phosphor",
    description: "One free app, four handhelds. See what Phosphor plays on iPhone, iPad, Mac and Apple Watch: Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS.",
    h1: "Four handhelds, every Apple screen",
    lede: [
      "Phosphor is one free app that plays Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games. It runs on iPhone, iPad, Mac and Apple Watch.",
      "Not everything runs everywhere, so here's the honest map.",
    ],
    sections: [
      {
        h2: "What plays where",
        blocks: [
          { table: {
            head: ["System", "iPhone", "iPad", "Mac", "Apple Watch"],
            rows: [
              ["Game Boy", "Yes", "Yes", "Yes", "Yes"],
              ["Game Boy Color", "Yes", "Yes", "Yes", "Yes"],
              ["Game Boy Advance", "Yes", "Yes", "Yes", "Yes, though it can run slowly"],
              ["Nintendo DS", "Yes", "Yes", "No", "No"],
            ],
          } },
          "You don't need a BIOS file for any of them. Phosphor doesn't include games, so you'll [add your own](/guides/add-games/).",
        ],
      },
    ],
    afterHub: [
      {
        h2: "What you get on each device",
        blocks: [
          { table: {
            head: ["Feature", "iPhone and iPad", "Mac", "Apple Watch"],
            rows: [
              ["[Rewind](/features/rewind/)", "Yes", "Yes", "No"],
              ["[Save states](/features/save-states/)", "Yes", "Yes", "Yes"],
              ["[Fast-forward](/features/fast-forward/)", "Up to 15×", "Up to 15×", "Yes"],
              ["[iCloud saves](/features/icloud-saves/)", "Yes", "Yes", "Sync with your iPhone"],
              ["[Cheat codes](/features/cheats/)", "Yes", "Yes", "No"],
              ["[RetroAchievements](/features/retroachievements/)", "Yes", "Yes", "No"],
              ["[Link Cable and trading](/features/link-cable/)", "Yes", "Yes", "No"],
              ["[Gen1Recomp and mods](/gen1recomp/)", "Yes", "No", "No"],
            ],
          } },
        ],
      },
    ],
    faq: [
      { q: "Is it one app or several?", a: "One. The same App Store listing covers iPhone, iPad, Mac and Apple Watch, and it's free on all of them." },
      { q: "Why isn't Nintendo DS on Mac or Apple Watch?", a: "DS support is built for touch screens first, so it's on iPhone and iPad. On Mac and Apple Watch, Phosphor plays Game Boy, Game Boy Color and Game Boy Advance." },
      { q: "Does Phosphor play other consoles?", a: "No. Phosphor focuses on four handhelds: Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS." },
    ],
    related: ["/features/", "/guides/add-games/", "/faq/"],
  },
  {
    path: "/features/",
    section: "hub",
    hub: "features",
    hubHeading: "Everything Phosphor does",
    schema: "collection",
    kicker: "Features",
    crumb: "Features",
    title: "Phosphor features: rewind, save states, iCloud saves, mods",
    description: "Everything Phosphor does: rewind, save states, 15× fast-forward, iCloud saves, controllers, cheat codes, trading, ROM hack patching, mods and more. All free.",
    h1: "Everything it does, and nothing you'll pay for",
    lede: [
      "Phosphor is an emulator with the conveniences the original handhelds never had. Rewind a mistake. Save anywhere. Skip the grind. Carry on from another device.",
      "Every feature here is free. There's no paid tier to unlock, because there's no paid tier.",
    ],
    facts: [
      ["Price", "Free"],
      ["Ads", "None"],
      ["Account", "Not needed"],
      ["Tracking", "None"],
    ],
    related: ["/emulators/", "/guides/", "/gen1recomp/"],
  },
  {
    path: "/guides/",
    section: "hub",
    hub: "guides",
    hubHeading: "All guides",
    schema: "collection",
    kicker: "Guides",
    crumb: "Guides",
    title: "Phosphor guides: add games, patch hacks, trade, sync saves",
    description: "Step-by-step guides for Phosphor: add your games, patch a ROM hack, connect a controller, trade Pokémon, sync saves with iCloud, install mods and more.",
    h1: "How to do things in Phosphor",
    lede: [
      "Short guides for the things people ask about most. Each one gets you from the question to playing in a few steps.",
      "New here? Start with [adding your games](/guides/add-games/).",
    ],
    related: ["/features/", "/faq/", "/support/"],
  },
];
