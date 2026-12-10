export default {
  path: "/guides/play-on-apple-watch/",
  section: "guides",
  order: 16,
  schema: "article",
  kicker: "Guide",
  title: "How to play Game Boy games on Apple Watch | Phosphor",
  description: "Send a Game Boy, Game Boy Color or GBA game from your iPhone to your Apple Watch with Phosphor, learn the wrist controls, and bring your progress back.",
  h1: "How to play Game Boy on your Apple Watch",
  card: { title: "Play on Apple Watch", text: "Send a game from your iPhone and play it on your wrist." },
  lede: [
    "By the end of this guide there'll be a Game Boy game on your wrist, ready to play with your iPhone nowhere in sight.",
    "You send a game from your iPhone once. After that, it lives on the watch.",
  ],
  facts: [
    ["Plays", "Game Boy, Game Boy Color and GBA"],
    ["Needs", "watchOS 10 or later"],
    ["Games come from", "Your iPhone library"],
    ["Plays offline", "Yes"],
  ],
  sections: [
    {
      h2: "Send a game to your watch",
      blocks: [
        { ol: [
          "Make sure Phosphor is on your iPhone and on your Apple Watch. It's one free download, and the watch app is a native watch app.",
          "Add the game to your iPhone library, if it isn't there yet. Here's [how to add games](/guides/add-games/).",
          "In the library on your iPhone, find the game and choose **Play on Apple Watch**.",
          "Let the game sync to the watch, then open Phosphor on your wrist.",
        ] },
        "Once a game has synced, it plays offline on the watch. Leave the phone on the charger and go for a walk.",
        { note: "The watch plays Game Boy, Game Boy Color and Game Boy Advance games. DS games stay on iPhone and iPad." },
      ],
    },
    {
      h2: "Learn the controls",
      blocks: [
        "A watch has no room for a D-pad, so the whole screen is the controller.",
        { table: {
          head: ["Do this", "To press"],
          rows: [
            ["Tap", "A"],
            ["Double-tap", "B"],
            ["Swipe", "The D-pad, in the direction you swipe"],
            ["Turn the Digital Crown", "Up and down"],
            ["Shake your wrist, or long-press", "Open the menu"],
          ],
        } },
        "The Digital Crown is good for menus and long lists. Give it a minute and your fingers learn the rest.",
      ],
    },
    {
      h2: "Save, load and change speed",
      blocks: [
        { ol: [
          "Shake your wrist or long-press the screen to open the menu.",
          "Use quick save to keep your place, or pick a save state.",
          "Change the game speed from the same menu when you want to move through slow parts.",
        ] },
        "Rewind and RetroAchievements aren't on the watch. They're on iPhone, iPad and Mac.",
      ],
    },
    {
      h2: "Stream from your phone when a game runs slowly",
      blocks: [
        "Game Boy Advance games are heavy for a watch, and they may run slowly. That's the hardware, not something you set up wrong.",
        "When that happens, use **Stream from Phone**. The game runs on your iPhone, and the picture is sent to your watch. Your phone does the work, so keep it with you.",
        "Game Boy and Game Boy Color games ask much less of the watch, so they're a good place to start.",
      ],
    },
    {
      h2: "Bring your progress back",
      blocks: [
        "Progress you make on the watch isn't stuck there. You can bring it back to your iPhone and carry on with the same game on the bigger screen.",
        "For everything else the watch app does, see [Phosphor on Apple Watch](/apple-watch-emulator/).",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**A GBA game is slow.** That's expected on a watch. Try **Stream from Phone**, or play a Game Boy or Game Boy Color game.",
          "**A game isn't on the watch.** Go back to the library on your iPhone and choose **Play on Apple Watch** for that game again.",
          "**You can't send a DS game.** The watch app doesn't play DS games.",
        ] },
        "Still stuck? The [troubleshooting guide](/guides/troubleshooting/) covers more.",
      ],
    },
  ],
  faq: [
    { q: "Can an Apple Watch play GBA games?", a: "Yes, but Game Boy Advance games are heavy for a watch and may run slowly. Stream from Phone runs the game on your iPhone and shows it on the watch." },
    { q: "Do I need my iPhone nearby to play?", a: "Not once a game has synced. It plays offline on the watch. Stream from Phone is the exception, because the game runs on the iPhone." },
    { q: "Can I play DS games on Apple Watch?", a: "No. The watch plays Game Boy, Game Boy Color and Game Boy Advance games. DS is on iPhone and iPad." },
    { q: "Does the watch app have save states?", a: "Yes. The watch has save states and quick save, plus a speed control. Rewind isn't on the watch." },
  ],
  related: ["/apple-watch-emulator/", "/guides/add-games/", "/features/save-states/"],
  cta: { heading: "Time for a quick game.", text: "Phosphor is free on the App Store, and the Apple Watch app comes with it." },
};
