export default {
  path: "/features/nintendo-ds/",
  section: "features",
  order: 19,
  schema: "software",
  kicker: "Feature",
  title: "DS dual-screen layouts and controls on iPhone | Phosphor",
  description: "How Phosphor fits a Nintendo DS on an iPhone or iPad: single-screen and dual-screen layouts, screen swap, touch, microphone, lid, DS Clock and the GBA Slot.",
  h1: "Nintendo DS extras: two screens, one phone",
  card: { title: "Nintendo DS extras", text: "Dual screens, touch, microphone, lid and the GBA Slot." },
  lede: [
    "A DS has two screens, a touch screen, a microphone and a lid that games can feel closing. Your iPhone has one screen and no hinge. Here's how Phosphor closes the gap.",
    "This page covers the DS-only controls. For the bigger picture, start with the [Nintendo DS emulator for iPhone](/nintendo-ds-emulator-iphone/).",
  ],
  facts: [
    ["Screens", "Single or dual, with swap"],
    ["Hardware extras", "Touch, microphone, lid, clock"],
    ["GBA Slot", "Yes, for Pal Park"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "A DS dual-screen layout that fits an iPhone",
      blocks: [
        "Stack two DS screens on one phone and both end up small. So Phosphor starts with a focused single screen, big enough to see properly.",
        { ul: [
          "**Single screen.** One DS screen, given the room. This is where you start.",
          "**Both screens.** Switch to dual-screen play from the menu when the game uses the two together.",
          "**Swap.** Swap screens when the one you need is the one you can't see.",
        ] },
        "There are layouts for portrait and landscape, so turn the device whichever way suits the game.",
      ],
    },
    {
      h2: "Touch, microphone, lid and clock",
      blocks: [
        "The DS asked players to do odd things: tap, blow, snap the console shut. Phosphor has an answer for each.",
        { specs: [
          ["Touch screen", "Touch the DS touch screen on your device's screen. Your finger is the stylus."],
          ["Microphone", "When a game wants you to blow into the mic, use \"Blow into Microphone\"."],
          ["Lid", "Close the lid from the app when a game expects the console to shut."],
          ["DS Clock", "The DS kept its own clock. The DS Clock setting is where you manage it."],
        ] },
      ],
    },
    {
      h2: "The GBA Slot and Pal Park",
      blocks: [
        "The original DS had a second slot for Game Boy Advance cartridges, and some DS games looked in it. Phosphor has a GBA Slot too: put a GBA game in the slot.",
        "This is how Pal Park works. With the right GBA Pokémon game in the slot, the DS game can find it, the way it did on real hardware.",
      ],
    },
    {
      h2: "DS Wireless Link",
      blocks: [
        "Some things on a DS took two consoles. DS Wireless Link gives you the second one: another DS game from your library runs on the same device, and the two can trade or battle.",
        { note: "DS Wireless Link connects two games on one device, not two phones. Save states and rewind are off while the games are linked. There's no online play, no Download Play and no DSi features." },
        "For the other ways to trade, see [Pokémon trading](/features/pokemon-trading/).",
      ],
    },
    {
      h2: "On iPhone Duo, the fold is the hinge",
      blocks: [
        "Apple's foldable iPhone is the closest thing to a DS that Apple makes. Phosphor puts one DS screen on each side of the fold, with the controls beside the touch screen.",
        "Close the Duo and you close the DS lid. The game goes to sleep, as it would on the real thing. [More about Phosphor on iPhone Duo](/iphone-duo-emulator/).",
      ],
    },
    {
      h2: "Everything else still works",
      blocks: [
        "DS games get the regular Phosphor tools too: save states, about 15 seconds of rewind, fast-forward up to 3×, Action Replay DS codes, patching and iCloud saves. You don't need a BIOS or firmware file.",
        "Ready to set up your first game? Follow the [guide to playing DS games](/guides/play-ds-games/).",
      ],
    },
  ],
  faq: [
    { q: "Can I see both DS screens at once on an iPhone?", a: "Yes. Phosphor starts with a focused single screen, and you can switch to both screens from the menu. You can also swap screens." },
    { q: "How do I blow into the microphone?", a: "Use \"Blow into Microphone\" when the game asks for it." },
    { q: "Does Pal Park work?", a: "Yes. Put a GBA game in the GBA Slot, and the DS game can find it. That's how Pal Park works." },
    { q: "Can I play DS games on the Mac or Apple Watch?", a: "No. Nintendo DS is on iPhone and iPad only. The Mac and Apple Watch apps play Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Do I need a DS BIOS or firmware file?", a: "No. Phosphor has its own built-in replacement, so you only need your own game file." },
  ],
  related: ["/nintendo-ds-emulator-iphone/", "/guides/play-ds-games/", "/iphone-duo-emulator/"],
  cta: { heading: "Two screens. No stylus to lose.", text: "Phosphor is free on the App Store. Bring your own DS games." },
};
