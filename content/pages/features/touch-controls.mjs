export default {
  path: "/features/touch-controls/",
  section: "features",
  order: 8,
  schema: "software",
  kicker: "Feature",
  title: "Emulator touch controls and haptics on iPhone | Phosphor",
  description: "Set up Phosphor's on-screen buttons your way: layout, button size, shoulder size and haptics in 3 strengths, plus see-through controls in landscape.",
  h1: "Touch controls: buttons that fit your thumbs",
  card: { title: "Touch controls", text: "Adjust layout, size and haptics until the buttons fit your hands." },
  lede: [
    "Most of the time, the only controller you have with you is the glass in your hand. So the on-screen buttons need to be good, and they need to fit your thumbs and not somebody else's.",
    "In Phosphor you can change the layout, resize the buttons, resize the shoulder buttons separately, and feel a tap under your thumb for every press.",
  ],
  facts: [
    ["Layout", "Button Layout setting"],
    ["Size", "Buttons and shoulders, separately"],
    ["Haptics", "Light, Medium or Strong"],
    ["Landscape", "Controls Opacity, 0 to 100%"],
  ],
  sections: [
    {
      h2: "Set up the buttons",
      blocks: [
        "Three settings shape the on-screen controls.",
        { specs: [
          ["Button Layout", "Changes how the buttons are arranged."],
          ["Button Size", "Makes the buttons bigger or smaller. Bigger is kinder to big thumbs. Smaller leaves more room for the game."],
          ["Shoulder Button Size", "Sizes L and R on their own, apart from the other buttons."],
        ] },
        { ol: [
          "Open Phosphor's settings.",
          "Choose a Button Layout.",
          "Adjust Button Size, then Shoulder Button Size.",
          "Play for a few minutes, then adjust again if something feels off.",
        ] },
      ],
    },
    {
      h2: "Haptics: feel every press",
      blocks: [
        "Glass doesn't click. Haptics, the small taps your iPhone can make, give each press some feedback, so you know a button registered without looking down.",
        "Choose Light, Medium or Strong. Or turn haptics off if you'd like the glass to stay still.",
      ],
    },
    {
      h2: "Landscape, full screen and see-through controls",
      blocks: [
        "Phosphor plays in portrait and in landscape. In landscape full screen, the picture fills the height of the display and the controls float over it.",
        "Floating controls cover a little of the game, so there's a setting for that: **Controls Opacity**, from 0 to 100%. Lower it until the buttons fade into the picture. Raise it if you lose track of them.",
        "You can change how the controller looks, too. There are 23 [controller skins](/features/controller-skins/), and the 6 [display filters](/features/display-filters/) change the picture behind them.",
      ],
    },
    {
      h2: "Other ways to press",
      blocks: [
        { ul: [
          "**VoiceOver.** VoiceOver can press the game buttons.",
          "**Touch Nav.** In supported Pokémon games on iOS 26 or later, you can tap the screen and your character walks there. It doesn't cover every game.",
          "**The DS touch screen.** [Nintendo DS](/features/nintendo-ds/) games take your touches on the DS touch screen directly, as the original did with a stylus.",
          "**A real controller.** Pair a [game controller](/features/controllers/) and the on-screen buttons can hide.",
        ] },
        "Two controls sit beside the buttons: the rewind button under the screen, and the speed strip between L and R for [fast-forward](/features/fast-forward/).",
      ],
    },
    {
      h2: "On Apple Watch",
      blocks: [
        "A watch face has no room for a D-pad, so the watch app uses gestures. Tap for A, double-tap for B, swipe for the D-pad, and turn the Digital Crown for up and down. Shake your wrist or long-press to open the menu.",
      ],
    },
  ],
  faq: [
    { q: "Can I make the on-screen buttons bigger?", a: "Yes. Use Button Size for the main buttons and Shoulder Button Size for L and R." },
    { q: "Can I turn off the vibration when I press a button?", a: "Yes. Haptics can be turned off, or set to Light, Medium or Strong." },
    { q: "Can I make the controls see-through in landscape?", a: "Yes. In landscape full screen the controls float over the picture, and Controls Opacity runs from 0 to 100%." },
    { q: "Do the touch controls work with VoiceOver?", a: "VoiceOver can press the game buttons." },
    { q: "What is Touch Nav?", a: "It lets you tap the screen so your character walks to that spot. It needs iOS 26 or later and works in supported Pokémon games only." },
  ],
  related: ["/features/controllers/", "/features/controller-skins/", "/features/display-filters/"],
  cta: { heading: "Thumbs at the ready.", text: "Phosphor is free on the App Store. No ads, no subscriptions, no account." },
};
