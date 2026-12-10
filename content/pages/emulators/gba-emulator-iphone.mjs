export default {
  path: "/gba-emulator-iphone/",
  section: "emulators",
  order: 1,
  schema: "software",
  kicker: "Emulator",
  title: "GBA emulator for iPhone: free, no ads | Phosphor",
  description: "Phosphor is a free Game Boy Advance emulator for iPhone and iPad with rewind, save states, cheats and controller support. No ads, no account, no BIOS file.",
  h1: "Game Boy Advance, back in your pocket",
  card: { title: "Game Boy Advance", text: "Play your GBA games on iPhone with rewind, save states and controllers." },
  lede: [
    "Looking for a GBA emulator for iPhone? Phosphor is free on the App Store, and it plays your own `.gba` files with rewind, save states and controller support.",
    "There's no BIOS file to find, no account to make, and no ads between you and the title screen.",
  ],
  facts: [
    ["Price", "Free, no ads"],
    ["Game files", "`.gba`, `.agb` and `.zip`"],
    ["BIOS file", "Not needed"],
    ["Requires", "iOS 17 or later"],
  ],
  sections: [
    {
      h2: "What you get",
      blocks: [
        "The Game Boy Advance emulation in Phosphor was written for Phosphor. Around it are the tools you'd want on a long playthrough.",
        { ul: [
          "**[Rewind](/features/rewind/).** Hold one button and the last 15 seconds or so run backward. It's always on.",
          "**[Save states](/features/save-states/).** 10 manual slots, a quick save, and two automatic saves that rotate about every five minutes.",
          "**[Fast-forward](/features/fast-forward/).** Drag the speed strip between the L and R buttons, up to 15× depending on the game and your iPhone.",
          "**[Controllers](/features/controllers/).** Pair an Xbox, PlayStation, Nintendo Switch or MFi controller and remap any button.",
          "**[Cheat codes](/features/cheats/).** GameShark, Action Replay (including encrypted v3) and CodeBreaker codes that you add yourself.",
          "**[Display filters](/features/display-filters/).** Six of them, from Pixel Perfect to a CRT with scanlines and a warm glow.",
        ] },
        "Your progress can travel, too. Turn on Sync Saves to iCloud and pick up the same game on your iPad or Mac.",
      ],
    },
    {
      h2: "Made for the way GBA games work",
      blocks: [
        { specs: [
          ["No BIOS hunt", "Phosphor has its own built-in replacement for the GBA BIOS. You add a game and it starts."],
          ["Link Cable", "Two devices on the same Wi-Fi can link up for Pokémon Ruby, Sapphire, Emerald, FireRed and LeafGreen. [More about the Link Cable](/features/link-cable/)."],
          ["ROM hacks", "Apply IPS, UPS, BPS, APS, BSP and xdelta patches inside the app. Your original file isn't changed. [How to patch a hack](/guides/patch-rom-hacks/)."],
          ["RetroAchievements", "Sign in if you'd like achievements for your GBA games. It's optional, and there's a Hardcore Mode for purists."],
        ] },
      ],
    },
    {
      h2: "How to start with a GBA emulator on iPhone",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It's free, and the same download covers iPad, Mac and Apple Watch.",
          "Add your own games. Tap Add in the library and choose a `.gba` file from the Files app or iCloud Drive, or open one that arrived by AirDrop. The [guide to adding games](/guides/add-games/) covers folders and ZIP files too.",
          "Tap a game to play. In-game saves work the way they did on the cartridge, and Phosphor keeps a quick-resume point for next time.",
        ] },
        { note: "Phosphor doesn't include games. Bring your own legally obtained game files, from cartridges you own." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        "A few honest limits, so nothing surprises you later.",
        { ul: [
          "Link play covers the five Pokémon games listed above. Other GBA games don't support it, and nothing in Phosphor plays over the internet.",
          "There's no built-in cheat database. You enter the codes you want.",
          "There are no turbo or auto-fire buttons, and no slow motion.",
          "iCloud syncs your saves, not your game files. If you reinstall, re-import your games with their original filenames and your saves reconnect.",
          "Rewind, save states and cheats switch off in RetroAchievements Hardcore Mode. That's the point of Hardcore Mode.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Is there a GBA emulator on the App Store?", a: "Yes. Apple has allowed retro game emulators on the App Store worldwide since April 2024. Phosphor is one of them, and you install it like any other app." },
    { q: "Do I need a GBA BIOS file?", a: "No. Phosphor has its own built-in replacement for the GBA BIOS, so there's no BIOS or firmware to add." },
    { q: "Is Phosphor really free?", a: "Yes. There are no ads, subscriptions or in-app purchases, and no account to create. [Read how that works](/features/free-and-private/)." },
    { q: "Can I use a controller to play GBA games on iPhone?", a: "Yes. Pair an MFi, Xbox, PlayStation or Nintendo Switch controller in iOS Settings, then remap any button you like. The on-screen buttons can hide while you use it." },
    { q: "Can I trade Pokémon between GBA games?", a: "Yes, in Ruby, Sapphire, Emerald, FireRed and LeafGreen. Trade with a friend on the same Wi-Fi, or between two of your own games on one iPhone. [See Pokémon trading](/features/pokemon-trading/)." },
  ],
  related: ["/features/rewind/", "/pokemon-emulator-iphone/", "/emulator-for-ipad/"],
  cta: { heading: "Your save file missed you.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
