export default {
  path: "/features/controllers/",
  section: "features",
  order: 7,
  schema: "software",
  kicker: "Feature",
  title: "Controller support for GBA games on iPhone | Phosphor",
  description: "Play Game Boy and GBA games on iPhone with an Xbox, PlayStation, Nintendo Switch or MFi controller. Pair it over Bluetooth, then remap any button you like.",
  h1: "Controllers: bring your own buttons",
  card: { title: "Controllers", text: "Xbox, PlayStation, Switch and MFi controllers, fully remappable." },
  lede: [
    "A touchscreen is fine for a turn-based battle. For a tight platformer, you want real buttons under your thumbs.",
    "Pair the controller you already own with your iPhone, iPad or Mac, and Phosphor will use it. Every button can be remapped.",
  ],
  facts: [
    ["Works with", "MFi, Xbox, PlayStation, Nintendo Switch"],
    ["Connection", "Bluetooth"],
    ["Remapping", "Every button"],
    ["Also", "Poké Ball Plus and keyboards"],
  ],
  sections: [
    {
      h2: "How to connect a controller to a GBA emulator on iPhone",
      blocks: [
        { ol: [
          "Put your controller into pairing mode. How you do that depends on the controller, so check its manual if you're not sure.",
          "On your iPhone or iPad, open Settings, then Bluetooth, and choose the controller.",
          "Open Phosphor and start a game. Once the controller is paired, it works.",
        ] },
        "Pairing happens in iOS, not inside Phosphor. If the controller shows up as connected in Bluetooth settings, you're set. The [controller guide](/guides/connect-a-controller/) goes through it in more detail.",
      ],
    },
    {
      h2: "Which controllers work",
      blocks: [
        { ul: [
          "**Xbox controllers.**",
          "**PlayStation controllers.**",
          "**Nintendo Switch controllers.**",
          "**MFi controllers.** MFi means \"Made for iPhone\": controllers built to Apple's own standard.",
          "**Poké Ball Plus.** It works as a controller over Bluetooth on iPhone, iPad and Mac. Yes, really.",
        ] },
        { note: "Phosphor doesn't have turbo or auto-fire buttons, on a controller or on screen." },
      ],
    },
    {
      h2: "Make the buttons yours",
      blocks: [
        "Every controller button can be remapped. If you'd like A and B the other way around, or a shoulder button doing a face button's job, change it.",
        "When a controller is in use, the on-screen buttons can hide, so the screen is all game. Put the controller down and you still have the [touch controls](/features/touch-controls/).",
      ],
    },
    {
      h2: "Keyboards count too",
      blocks: [
        "A hardware keyboard works as a controller. On iPhone and iPad you can remap the keys. The [Mac app](/emulator-for-mac/) has its own key bindings.",
      ],
    },
    {
      h2: "Where controllers work",
      blocks: [
        { table: {
          head: ["Device", "Controllers"],
          rows: [
            ["iPhone and iPad", "MFi, Xbox, PlayStation and Nintendo Switch controllers, Poké Ball Plus, and hardware keyboards with remappable keys"],
            ["Mac", "Game controllers, Poké Ball Plus, and the Mac's own key bindings"],
            ["Apple Watch", "The watch uses its own controls: taps, swipes and the Digital Crown"],
          ],
        } },
        "More about wrist-sized play on the [Apple Watch](/apple-watch-emulator/) page.",
      ],
    },
  ],
  faq: [
    { q: "Can I use a PlayStation or Xbox controller with Phosphor on iPhone?", a: "Yes. PlayStation and Xbox controllers work once they're paired in iOS Settings, under Bluetooth. So do Nintendo Switch and MFi controllers." },
    { q: "Can I remap the controller buttons?", a: "Yes. Every button can be remapped." },
    { q: "Do the on-screen buttons disappear when I connect a controller?", a: "They can. Phosphor can hide the on-screen buttons while you're using a controller." },
    { q: "Does a Poké Ball Plus work with Phosphor?", a: "Yes. A Poké Ball Plus works as a controller over Bluetooth on iPhone, iPad and Mac." },
    { q: "Can I play with a keyboard?", a: "Yes. Hardware keyboards work, and the keys are remappable on iPhone and iPad. The Mac app has its own key bindings." },
  ],
  related: ["/guides/connect-a-controller/", "/features/touch-controls/", "/emulator-for-mac/"],
  cta: { heading: "Pair up and press Start.", text: "Phosphor is free on the App Store. The controller you already own will do." },
};
