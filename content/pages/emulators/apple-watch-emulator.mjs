export default {
  path: "/apple-watch-emulator/",
  section: "emulators",
  order: 7,
  schema: "software",
  kicker: "Emulator",
  title: "Game Boy emulator for Apple Watch | Phosphor",
  description: "Phosphor puts a Game Boy emulator on your Apple Watch. Sync games from your iPhone, play offline with taps, swipes and the Digital Crown. Free, no ads.",
  h1: "A Game Boy on your wrist. Yes, really.",
  card: { title: "Apple Watch", text: "Game Boy games on your wrist, played offline or streamed from your iPhone." },
  lede: [
    "Phosphor includes a native Apple Watch app that plays Game Boy, Game Boy Color and Game Boy Advance games. You send games over from your iPhone, then play them on the watch with no phone nearby.",
    "It won't replace a bigger screen. It will get you through a waiting room.",
  ],
  facts: [
    ["Systems", "Game Boy, Game Boy Color and GBA"],
    ["Plays", "Offline, or streamed from iPhone"],
    ["Requires", "watchOS 10 or later"],
    ["Price", "Free with Phosphor"],
  ],
  sections: [
    {
      h2: "Two ways to play on the watch",
      blocks: [
        { h3: "On the watch itself" },
        "Choose Play on Apple Watch for a game in your iPhone library and Phosphor syncs it across. After that the game runs on the watch, offline. Leave the phone at home if you like.",
        { h3: "Streamed from your phone" },
        "Stream from Phone runs the game on your iPhone and sends the picture to your wrist. Your phone does the work, so keep it close.",
      ],
    },
    {
      h2: "Controls made for a very small screen",
      blocks: [
        "There's no room for a D-pad and a row of buttons, so Phosphor uses gestures.",
        { table: {
          head: ["You do this", "The game gets this"],
          rows: [
            ["Tap", "A button"],
            ["Double-tap", "B button"],
            ["Swipe", "D-pad direction"],
            ["Turn the Digital Crown", "Up and down"],
            ["Shake your wrist or long-press", "Opens the menu"],
          ],
        } },
        "The menu holds save states, a quick save and a speed control. Games that wait for you, such as turn-based role-playing games and puzzles, are a good match for gestures.",
      ],
    },
    {
      h2: "How to start with Game Boy on Apple Watch",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286) on your iPhone. The watch app comes with the same free download.",
          "Add your own games to the iPhone library first. The [guide to adding games](/guides/add-games/) shows how.",
          "In the library, choose Play on Apple Watch for the game you want, and let it sync.",
          "Open Phosphor on the watch, pick the game, and tap to press A.",
        ] },
        "For the details, including how to bring your progress back to the phone, see [playing on Apple Watch](/guides/play-on-apple-watch/).",
        { note: "Phosphor doesn't include games. Use files from cartridges you own." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        "A watch is a small computer. Here's what that means for games.",
        { ul: [
          "**GBA on Apple Watch can be slow.** Game Boy Advance games are heavy for a watch and may run slowly. Game Boy and Game Boy Color games are lighter, and Stream from Phone is worth a try for the rest.",
          "**No Nintendo DS.** DS games play on iPhone and iPad only.",
          "**No rewind.** The watch has [save states](/features/save-states/) and a quick save. Rewind is on iPhone, iPad and Mac.",
          "**No RetroAchievements or trading.** Those are on iPhone, iPad and Mac.",
          "**No Gen1Recomp or mods.** They're on iPhone and iPad.",
        ] },
        "Progress you make on the watch isn't stuck there. You can bring it back to your phone and carry on where you stopped, on a screen you can see without squinting.",
      ],
    },
  ],
  faq: [
    { q: "Can you play Game Boy games on an Apple Watch?", a: "Yes. Phosphor's watch app plays Game Boy and Game Boy Color games that you sync from your iPhone library, and it works offline." },
    { q: "Can you play GBA on Apple Watch?", a: "Yes, with a caveat. GBA games run on the watch but are heavy for it and may run slowly. Stream from Phone runs the game on your iPhone instead." },
    { q: "Do I need my iPhone nearby to play?", a: "Not once a game has synced to the watch. You only need the phone nearby for Stream from Phone, which runs the game on the iPhone." },
    { q: "Does the Apple Watch app have save states?", a: "Yes. The watch menu has save states and a quick save, along with a speed control." },
    { q: "Is the Apple Watch app a separate download?", a: "No. One free download of Phosphor covers iPhone, iPad, Mac and Apple Watch. The watch needs watchOS 10 or later." },
  ],
  related: ["/guides/play-on-apple-watch/", "/game-boy-emulator-iphone/", "/features/save-states/"],
  cta: { heading: "Tap. That was the A button.", text: "Phosphor is free on the App Store, watch app included. No ads and no account." },
};
