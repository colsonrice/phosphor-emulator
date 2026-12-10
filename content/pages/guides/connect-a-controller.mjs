export default {
  path: "/guides/connect-a-controller/",
  section: "guides",
  order: 4,
  schema: "article",
  kicker: "Guide",
  title: "How to connect a PS5 or Xbox controller on iPhone | Phosphor",
  description: "Pair a PlayStation, Xbox, Switch or MFi controller with your iPhone, then remap the buttons in Phosphor and hide the on-screen controls. About 2 minutes.",
  h1: "How to connect a controller to Phosphor",
  card: { title: "Connect a controller", text: "Pair a PlayStation, Xbox, Switch or MFi controller and remap it." },
  lede: [
    "By the end of this guide, you'll be playing on your iPhone with a real controller in your hands and the touch buttons out of the way. Pairing takes about 2 minutes.",
    "Phosphor works with MFi, Xbox, PlayStation and Nintendo Switch controllers. Once iOS knows your controller, Phosphor does too.",
  ],
  facts: [
    ["Time", "About 2 minutes"],
    ["Works with", "MFi, Xbox, PlayStation and Switch controllers"],
    ["Remapping", "Every button"],
    ["Also works", "Keyboards and Poké Ball Plus"],
  ],
  sections: [
    {
      h2: "Pair your controller with your iPhone",
      blocks: [
        "Pairing happens in iOS, not in Phosphor.",
        { ol: [
          "Put your controller in pairing mode. Its manual tells you which buttons to hold.",
          "On your iPhone or iPad, open **Settings**, then **Bluetooth**.",
          "Tap your controller's name when it appears in the list.",
          "Open Phosphor and start a game.",
        ] },
        "The steps are the same whether you connect a PS5 controller, an Xbox controller or a Switch controller to your iPhone. Only the pairing buttons differ.",
      ],
    },
    {
      h2: "Remap the buttons",
      blocks: [
        "Not every controller puts A and B where your thumbs expect them. In Phosphor, every button can be remapped.",
        { ol: [
          "Connect your controller, then open Phosphor's settings and find the controller remapping.",
          "Change any button to the one you prefer.",
          "Go back to your game and try it.",
        ] },
        "[More about controllers in Phosphor](/features/controllers/).",
      ],
    },
    {
      h2: "Hide the on-screen buttons",
      blocks: [
        "Touch buttons are useful until you have real ones. Phosphor can hide the on-screen buttons when you use a controller, so they're out of the way.",
        "In landscape full screen, the controls float over the picture, and **Controls Opacity** runs from 0 to 100%.",
        "Going back to touch later? [Touch controls](/features/touch-controls/) has settings for Button Layout, Button Size and Shoulder Button Size, and [controller skins](/features/controller-skins/) change how the buttons look.",
      ],
    },
    {
      h2: "Use a keyboard or a Poké Ball Plus",
      blocks: [
        { ul: [
          "**Hardware keyboards.** On iPhone and iPad, a keyboard's keys can be remapped to game buttons. The Mac app has its own key bindings.",
          "**Poké Ball Plus.** It works as a controller over Bluetooth on iPhone, iPad and Mac.",
        ] },
        "Playing on a Mac? Controllers work there too. [See Phosphor on Mac](/emulator-for-mac/).",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The controller isn't in the Bluetooth list.** It's probably not in pairing mode, or it's still connected to a console nearby. Put it in pairing mode again.",
          "**It's paired, but nothing happens in the game.** Open **Settings**, then **Bluetooth**, and check that the controller shows as connected. If it doesn't, tap it to reconnect.",
          "**A button does the wrong thing.** Remap it in Phosphor's settings.",
          "**The touch buttons are still showing.** Phosphor can hide them when you use a controller. Look in Settings if they're still there.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Does a PS5 controller work with a GBA emulator on iPhone?", a: "Yes. PlayStation controllers work in Phosphor once they're paired in iOS Settings under Bluetooth." },
    { q: "Can I use an Xbox controller?", a: "Yes. Xbox, PlayStation, Nintendo Switch and MFi controllers all work once they're paired." },
    { q: "Can I change which button does what?", a: "Yes. Every button can be remapped." },
    { q: "Can I use a Poké Ball Plus as a controller?", a: "Yes. It works as a controller over Bluetooth on iPhone, iPad and Mac." },
    { q: "Do I pair my controller inside Phosphor?", a: "No. Pairing happens in iOS Settings, under Bluetooth. Once the controller is paired, it works in Phosphor." },
  ],
  related: ["/features/controllers/", "/features/touch-controls/", "/features/controller-skins/"],
  cta: { heading: "Thumbs, meet buttons.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
