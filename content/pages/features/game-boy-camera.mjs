export default {
  path: "/features/game-boy-camera/",
  section: "features",
  order: 21,
  schema: "software",
  kicker: "Feature",
  title: "Game Boy Camera and Printer on iPhone | Phosphor",
  description: "Phosphor's Game Boy Camera uses your device's camera, and Game Boy Printer output saves to Photos. Bring your own Game Boy Camera cartridge file. Free.",
  h1: "Game Boy Camera: say cheese, in low resolution",
  card: { title: "Game Boy Camera", text: "Your device's camera, seen through a Game Boy." },
  lede: [
    "The Game Boy Camera was a cartridge with a camera built in. It took tiny, grainy, black-and-white photos, and people still love the look.",
    "Phosphor plays it with one change: the camera it looks through is the one on your device.",
  ],
  facts: [
    ["Camera", "Your device's camera"],
    ["Printer output", "Saves to Photos"],
    ["You bring", "Your own cartridge file"],
  ],
  sections: [
    {
      h2: "A Game Boy Camera emulator that can see",
      blocks: [
        "A camera cartridge without a camera isn't much use. So when the Game Boy Camera asks for a picture, Phosphor gives it the view from your device's camera.",
        "The game does the rest, the way it always did. What you see is low resolution and black and white. That's the charm.",
        { note: "iOS asks for your permission before any app uses the camera. Phosphor has no analytics and no tracking. [Read how Phosphor handles privacy](/features/free-and-private/)." },
      ],
    },
    {
      h2: "The Game Boy Printer, without the paper",
      blocks: [
        "The Game Boy Printer was the Camera's partner: a small thermal printer that turned your photos into paper strips.",
        "Phosphor emulates the printer too. When a game prints, the output saves to Photos. No thermal paper to hunt down, and nothing to fade in a drawer.",
        "From Photos, a printout is a regular picture. Share it, edit it, or keep it.",
      ],
    },
    {
      h2: "What you need",
      blocks: [
        "Phosphor doesn't include games, and that covers the Game Boy Camera. You need your own Game Boy Camera cartridge file, from a cartridge you own.",
        { ul: [
          "Add the file the way you'd add any game. The [guide to adding games](/guides/add-games/) shows how.",
          "New to backing up your own cartridges? [Start here](/guides/back-up-your-cartridges/).",
        ] },
        "Once it's in your [library](/features/library/), it opens like any other [Game Boy game](/game-boy-emulator-iphone/).",
      ],
    },
    {
      h2: "Pictures of other games",
      blocks: [
        "Want pictures of other games? Screenshots from any game save to Photos too.",
        "There's no video recording on iPhone or iPad. The [Mac app](/emulator-for-mac/) can record GIF clips.",
      ],
    },
  ],
  faq: [
    { q: "Does the Game Boy Camera work in Phosphor?", a: "Yes. Phosphor's Game Boy Camera uses your device's camera in place of the one built into the cartridge." },
    { q: "Where do Game Boy Printer printouts go?", a: "They save to Photos, as regular pictures you can share or keep." },
    { q: "Does Phosphor include the Game Boy Camera software?", a: "No. Phosphor doesn't include games. You need your own Game Boy Camera cartridge file." },
    { q: "Do I need a real Game Boy Printer or paper?", a: "No. When a game prints, Phosphor saves the output to Photos." },
  ],
  related: ["/game-boy-emulator-iphone/", "/features/display-filters/", "/guides/add-games/"],
  cta: { heading: "Go take a wonderfully bad photo.", text: "Phosphor is free on the App Store. Bring your own Game Boy Camera cartridge file." },
};
