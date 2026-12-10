export default {
  path: "/guides/play-on-mac/",
  section: "guides",
  order: 17,
  schema: "article",
  kicker: "Guide",
  title: "How to play GBA and Game Boy games on Mac | Phosphor",
  description: "Set up Phosphor on your Mac: get it from the App Store, add your Game Boy and GBA games, use a keyboard or controller, and share saves with your iPhone.",
  h1: "How to play GBA and Game Boy games on your Mac",
  card: { title: "Play on Mac", text: "Set up the Mac app, your controller and shared saves." },
  lede: [
    "By the end of this guide you'll have Game Boy, Game Boy Color and Game Boy Advance games running on your Mac, with a keyboard or controller, and saves that match your iPhone.",
    "Phosphor for Mac is a native Mac app, not an iPad app in a window. It's free, and it's the same App Store download as the iPhone version.",
  ],
  facts: [
    ["Plays", "Game Boy, Game Boy Color and GBA"],
    ["Needs", "macOS 14 or later"],
    ["Fast-forward", "Up to 15×"],
    ["Price", "Free"],
  ],
  sections: [
    {
      h2: "Get Phosphor on your Mac",
      blocks: [
        { ol: [
          "Check that your Mac is on macOS 14 or later.",
          "Open [Phosphor on the App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286) and download it. It's the same listing as the iPhone and iPad app.",
          "Open Phosphor.",
        ] },
      ],
    },
    {
      h2: "Add your games",
      blocks: [
        { ol: [
          "Have your game files ready: `.gb`, `.gbc` or `.gba`. A `.zip` with a game inside works too.",
          "Add them to Phosphor's library.",
          "Open a game to play. There's no BIOS file to find.",
        ] },
        "The Mac app can fetch box art automatically, so your library looks like a shelf and not a list of filenames.",
        { note: "Phosphor doesn't include games, so these are files from cartridges you own. Not sure what each file is? See [game file types](/guides/game-file-types/)." },
      ],
    },
    {
      h2: "Set up your keyboard or a controller",
      blocks: [
        "You can play from the keyboard straight away. The Mac app has its own key bindings.",
        "Prefer a controller? Game controllers work on the Mac too, and so does a Poké Ball Plus.",
        { ol: [
          "Pair the controller with your Mac over Bluetooth.",
          "Open Phosphor and start a game.",
          "Remap any button you'd like somewhere else.",
        ] },
        "There's a longer walkthrough in [how to connect a controller](/guides/connect-a-controller/).",
      ],
    },
    {
      h2: "Try the Mac-only extras",
      blocks: [
        "The Mac app has a few things the iPhone app doesn't.",
        { ul: [
          "**Run-ahead**, which cuts input lag.",
          "**Record Clip**, which saves a GIF of what you're playing.",
          "**Game Boy palettes**: Pocket Gray, DMG Green, Phosphor, Amber and Ice.",
          "**Color correction, frame blending and screen bezels** for the picture.",
          "**Memory search tools**, global hotkeys and an input display.",
          "**Audio controls**: choose the output device and set the volume.",
        ] },
        "Fast-forward has more steps here: 1, 2, 3, 4, 5, 8, 10 and 15×, depending on the game.",
      ],
    },
    {
      h2: "Share saves with your iPhone",
      blocks: [
        { ol: [
          "On your Mac, turn on **Sync Saves to iCloud** in Phosphor's settings.",
          "Do the same on your iPhone or iPad. Both devices need the same Apple Account.",
          "Add the same game file to both, with the same filename. Saves sync. Game files don't.",
        ] },
        "Now you can play on the couch and finish at your desk. The details are in [how to sync saves with iCloud](/guides/sync-saves-with-icloud/).",
      ],
    },
    {
      h2: "What's on the Mac, and what isn't",
      blocks: [
        "Most of Phosphor is here: rewind, save states, cheats, RetroAchievements, Link Cable and trading, Shiny Hunt, and ROM hack patching with **Apply Patch…**.",
        "A few things are iPhone and iPad only:",
        { ul: [
          "Nintendo DS games.",
          "Gen1Recomp and the mods in Discover.",
          "Auto-play.",
        ] },
        "For the full list, see [Phosphor for Mac](/emulator-for-mac/).",
      ],
    },
  ],
  faq: [
    { q: "Is Phosphor for Mac free?", a: "Yes. It's the same free download as the iPhone and iPad app, with no ads, subscriptions or in-app purchases." },
    { q: "Do I need a BIOS file to play GBA games on a Mac?", a: "No. Phosphor has its own built-in replacement for the GBA BIOS. You only need your game files." },
    { q: "Can I play DS games on a Mac?", a: "No. DS games play on iPhone and iPad. The Mac app plays Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Can I use my iPhone saves on my Mac?", a: "Yes. Turn on Sync Saves to iCloud on both devices and add the same game file to each, with the same filename." },
  ],
  related: ["/emulator-for-mac/", "/guides/connect-a-controller/", "/guides/sync-saves-with-icloud/"],
  cta: { heading: "Your desk has a Game Boy now.", text: "Phosphor is free on the App Store for Mac, iPhone and iPad. No ads, no account, no tracking." },
};
