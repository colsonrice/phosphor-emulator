export default {
  path: "/features/display-filters/",
  section: "features",
  order: 5,
  schema: "software",
  kicker: "Feature",
  title: "CRT and LCD grid filters for GBA on iPhone | Phosphor",
  description: "Phosphor has 6 display filters, from Pixel Perfect to an LCD grid and a CRT filter with scanlines, curvature and glow. Preview each one live over your game.",
  h1: "Display filters: pick your pixels",
  card: { title: "Display filters", text: "Six ways to draw the picture, from sharp pixels to a glowing CRT." },
  lede: [
    "These games were drawn for a screen the size of a matchbox. Stretched across a modern iPhone, the same pixels can look sharper than you remember, or flatter, or not like your childhood at all.",
    "Phosphor has 6 display filters, so you can choose how the picture is drawn: crisp, smooth, gridded like a handheld, or glowing like an old television.",
  ],
  facts: [
    ["Filters", "6"],
    ["Preview", "Live, over your game"],
    ["CRT option", "Reduce CRT Effects"],
    ["Refresh rate", "Up to 120 Hz on ProMotion"],
  ],
  sections: [
    {
      h2: "The 6 filters",
      blocks: [
        { specs: [
          ["Pixel Perfect", "Raw pixels with no processing. Crisp, and accurate to the original hardware."],
          ["LCD Grid", "Simulates the look of a Game Boy Color LCD, with a pixel grid and RGB subpixels."],
          ["Sharp Bilinear", "Smooth scaling that softens pixel boundaries without blurring the image."],
          ["EPX Scale", "Edge-aware upscaling that smooths jagged pixel edges while keeping details sharp."],
          ["xBR Smooth", "Advanced edge interpolation that rounds corners and cleans up diagonal lines."],
          ["CRT", "A retro TV effect with scanlines, screen curvature and a warm phosphor glow."],
        ] },
        "There's no right answer. Sprites drawn for a small screen often look good sharp. Big text and title screens can look better smoothed.",
      ],
    },
    {
      h2: "How to try a filter",
      blocks: [
        { ol: [
          "Start a game. Filters preview live, so it helps to have a real picture on screen.",
          "Open the in-game menu, choose **Display Filter** and pick a filter.",
          "The picture changes right away. Keep the one you like.",
        ] },
        "Because the preview runs over your own game, you can judge a filter on the scene in front of you: a dark cave, a bright menu, a wall of text.",
      ],
    },
    {
      h2: "The CRT filter on iPhone, and how to calm it down",
      blocks: [
        "The CRT filter does three things at once. It adds scanlines, it bends the picture the way a glass tube did, and it gives the image a warm phosphor glow.",
        "That's a lot of effect on a small screen. If it's more than you want, turn on **Reduce CRT Effects**. It tones the effects down and keeps the character.",
        { note: "Phosphor doesn't change your game or your save when you switch filters. A filter only changes how the picture is drawn." },
      ],
    },
    {
      h2: "More than filters",
      blocks: [
        "A few other things shape how a game looks and feels.",
        { ul: [
          "**Portrait and landscape.** Phosphor plays both ways. In landscape full screen, the [touch controls](/features/touch-controls/) float over the picture.",
          "**Up to 120 Hz.** On ProMotion displays, Phosphor can draw at up to 120 Hz.",
          "**Controller skins.** 23 looks for the on-screen controller, previewed live the same way. See [controller skins](/features/controller-skins/).",
        ] },
      ],
    },
    {
      h2: "Display extras on the Mac",
      blocks: [
        "The [Mac app](/emulator-for-mac/) has a few display options that iPhone and iPad don't.",
        { ul: [
          "**Game Boy palettes.** Pocket Gray, DMG Green, Phosphor, Amber and Ice.",
          "**Color correction.**",
          "**Frame blending.**",
          "**Screen bezels.**",
        ] },
        "On iPhone and iPad, the 6 filters above are the display choices. There's no palette picker or color correction there.",
      ],
    },
  ],
  faq: [
    { q: "Does Phosphor have a CRT filter on iPhone?", a: "Yes. The CRT filter adds scanlines, screen curvature and a warm phosphor glow. If it's too strong, turn on Reduce CRT Effects." },
    { q: "Which filter looks like a real handheld screen?", a: "LCD Grid. It simulates the look of a Game Boy Color LCD, with a pixel grid and RGB subpixels." },
    { q: "Can I change Game Boy color palettes on iPhone?", a: "Not on iPhone or iPad. Game Boy palettes are in the Mac app, along with color correction, frame blending and screen bezels." },
    { q: "Do I have to restart my game to change filters?", a: "No. Filters preview live over the game you're playing." },
    { q: "Where do I change the display filter?", a: "In the in-game menu, under Display Filter." },
  ],
  related: ["/features/controller-skins/", "/features/touch-controls/", "/emulator-for-mac/"],
  cta: { heading: "Find the look you remember.", text: "Phosphor is free on the App Store. No ads, no subscriptions, nothing to unlock." },
};
