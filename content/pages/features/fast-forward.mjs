export default {
  path: "/features/fast-forward/",
  section: "features",
  order: 3,
  schema: "software",
  kicker: "Feature",
  title: "Fast-forward for GBA games on iPhone and iPad | Phosphor",
  description: "Speed up slow games on iPhone and iPad. Phosphor fast-forwards Game Boy and GBA games up to 15× and DS games up to 3×. Tap or drag the speed strip.",
  h1: "Fast-forward: skip the slow parts",
  card: { title: "Fast-forward", text: "Run the game at up to 15× and get through the slow parts sooner." },
  lede: [
    "The cave is long. The text crawls. You've watched this cutscene four times. Fast-forward runs the whole game faster, so the slow parts are over sooner and you get back to the good ones.",
    "If you came here to speed up a GBA emulator on iPhone, the answer is a row of numbers right under your thumbs.",
  ],
  facts: [
    ["Game Boy, Game Boy Color and GBA", "Up to 15×"],
    ["Nintendo DS", "Up to 3×"],
    ["Mac", "Up to 15×"],
    ["Control", "Tap or drag the speed strip"],
  ],
  sections: [
    {
      h2: "How to fast-forward on iPhone and iPad",
      blocks: [
        { ol: [
          "Start a game and find the speed strip. It's the row of numbers between the L and R buttons.",
          "Tap a number to jump to that speed, or drag along the strip to slide between speeds.",
          "Tap 1× when you want normal speed again.",
        ] },
        "There's no menu to open. You can change speed in the middle of a battle and change back before the next one starts.",
      ],
    },
    {
      h2: "The speeds you can pick",
      blocks: [
        { table: {
          head: ["Where you're playing", "Speeds"],
          rows: [
            ["iPhone and iPad: Game Boy, Game Boy Color and GBA", "1×, 2×, 3×, 5×, 10× and 15×"],
            ["iPhone and iPad: Nintendo DS", "1× to 3×"],
            ["Mac", "1×, 2×, 3×, 4×, 5×, 8×, 10× and 15×"],
            ["Apple Watch", "A speed control in the watch menu"],
          ],
        } },
        { note: "The speeds on offer depend on the game and the device, so you may not see every number in every game." },
        "DS games top out at 3×. There's more about them on the [Nintendo DS](/features/nintendo-ds/) page.",
      ],
    },
    {
      h2: "What fast-forward is good for",
      blocks: [
        { ul: [
          "**Leveling up.** Wild battles at 5× are a lot less of a chore.",
          "**Long walks.** Cross a route you've crossed 20 times already, in a fraction of the time.",
          "**Slow text and long scenes.** Get through the parts a game won't let you skip.",
        ] },
        "Went too fast and walked into a trainer you meant to avoid? Hold the [rewind](/features/rewind/) button and take those seconds back.",
        "If you'd like the app to do the grinding as well, [Auto-play](/features/auto-play/) plays for you until you touch a control. And if you're after one specific rare Pokémon, [Shiny Hunt](/features/shiny-hunt/) has a Turbo mode of its own.",
      ],
    },
    {
      h2: "What fast-forward doesn't do",
      blocks: [
        "A few honest limits, so you don't go looking for them.",
        { ul: [
          "**No slow motion.** Speeds start at 1× and go up from there.",
          "**No turbo or auto-fire buttons.** Fast-forward speeds up the whole game. It doesn't press a button repeatedly for you.",
          "**It's part of the standard emulator.** The speed strip described here is for games you open with \"Play in emulator\". Games you open in [Gen1Recomp](/gen1recomp/) run on a different engine and work differently.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "How do I speed up a GBA game on iPhone?", a: "Tap a number on the speed strip between the L and R buttons, or drag along it. Game Boy Advance games on iPhone and iPad offer 1×, 2×, 3×, 5×, 10× and 15×." },
    { q: "How fast can DS games go?", a: "Nintendo DS games fast-forward from 1× to 3× on iPhone and iPad." },
    { q: "Can I slow a game down?", a: "No. Phosphor doesn't have slow motion. If you need a second try at a hard moment, hold the rewind button." },
    { q: "Does Phosphor have turbo buttons?", a: "No. There are no turbo or auto-fire buttons. Fast-forward speeds up the game itself." },
    { q: "Why don't I see 15× in my game?", a: "The speeds you can pick depend on the game and the device. DS games, for example, go up to 3×." },
  ],
  related: ["/features/rewind/", "/features/auto-play/", "/features/shiny-hunt/"],
  cta: { heading: "The slow parts are optional now.", text: "Phosphor is free on the App Store. No ads, no subscriptions, no in-app purchases." },
};
