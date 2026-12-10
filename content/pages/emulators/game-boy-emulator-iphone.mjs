export default {
  path: "/game-boy-emulator-iphone/",
  section: "emulators",
  order: 2,
  schema: "software",
  kicker: "Emulator",
  title: "Game Boy emulator for iPhone, free | Phosphor",
  description: "Play original Game Boy games on iPhone with Phosphor: about 30 seconds of rewind, Game Genie codes, the Game Boy Camera and Link Cable. Free, no ads.",
  h1: "The original Game Boy, minus the AA batteries",
  card: { title: "Game Boy", text: "The original Game Boy on iPhone, with the Camera, Printer and Link Cable." },
  lede: [
    "Phosphor is a free Game Boy emulator for iPhone. It plays your own `.gb` files, and it remembers the accessories too: the Link Cable, the Game Boy Camera and the Game Boy Printer.",
    "Rewind reaches back about 30 seconds here, about twice as far as on Game Boy Advance.",
  ],
  facts: [
    ["Rewind", "About 30 seconds"],
    ["Cheat codes", "Game Genie and GameShark"],
    ["Game files", "`.gb`, `.sgb` and `.zip`"],
    ["Price", "Free, no ads"],
  ],
  sections: [
    {
      h2: "Playing Game Boy games on iPhone",
      blocks: [
        "You add a game, tap it, and you're at the title screen. There's no BIOS or boot file to find first.",
        "From there, the things the original handheld couldn't do are one tap or one hold away.",
        { specs: [
          ["Rewind", "Hold the rewind button and the last 30 seconds or so run backward. Let go and carry on. [How rewind works](/features/rewind/)."],
          ["Save states", "10 manual slots, a quick save and two rotating automatic saves, each with a screenshot so you can tell them apart. [More about save states](/features/save-states/)."],
          ["Fast-forward", "Speed through the slow parts at up to 15×, depending on the game and your iPhone."],
          ["Cheat codes", "Enter Game Genie or GameShark codes from the in-game menu. [How cheats work](/features/cheats/)."],
          ["LCD Grid", "One of 6 [display filters](/features/display-filters/), for the look of a handheld LCD. Filters preview live over your game."],
        ] },
      ],
    },
    {
      h2: "The accessories came along",
      blocks: [
        { h3: "Link Cable" },
        "Two devices running Phosphor on the same Wi-Fi network can link up, the way two Game Boys did with a cable. Connect to a nearby player from the in-game menu, then start the link mode inside the game. [More about the Link Cable](/features/link-cable/).",
        { h3: "Game Boy Camera" },
        "The Game Boy Camera uses your iPhone's camera in place of the cartridge's lens. [See how it works](/features/game-boy-camera/).",
        { h3: "Game Boy Printer" },
        "When a game prints, the Game Boy Printer output saves to Photos. No thermal paper to buy.",
      ],
    },
    {
      h2: "How to start",
      blocks: [
        { ol: [
          "Download Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It's free.",
          "Add games from cartridges you own. Tap Add in the library and pick a `.gb` file from the Files app, or open one from AirDrop or Mail. There's a [step-by-step guide to adding games](/guides/add-games/) if you'd like one.",
          "Tap the game. Want a different look? Open the menu and choose Skin. There are 23 controller skins, and each one previews live over your game.",
        ] },
        { note: "Phosphor doesn't include games. Bring your own legally obtained game files." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        { ul: [
          "The Game Boy palettes, such as DMG Green and Pocket Gray, are in the Mac app. On iPhone you choose from the 6 display filters.",
          "The Link Cable is local. Both devices need Phosphor and the same Wi-Fi network, and it never connects over the internet.",
          "There's no built-in cheat database. You add the codes yourself.",
          "Shiny Hunt doesn't cover Pokémon Red, Blue or Yellow, because those games have no shinies to find.",
          "Playing Red, Blue or Yellow? You can trade with a friend's phone, or open your cartridge file in [Gen1Recomp](/gen1recomp/red-blue-yellow/) to play with mods.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Can I play Game Boy games on an iPhone?", a: "Yes. Phosphor is on the App Store and plays `.gb` files from cartridges you own. It needs iOS 17 or later." },
    { q: "Do Game Genie codes work?", a: "Yes. Game Boy games accept both Game Genie and GameShark codes. You enter your own codes from the in-game menu." },
    { q: "Does the Game Boy Camera work on iPhone?", a: "Yes. It uses your iPhone's camera in place of the cartridge's lens, and Game Boy Printer output saves to Photos." },
    { q: "Can I get the green Game Boy screen?", a: "On Mac, yes: the Mac app has Game Boy palettes including DMG Green. The iPhone app doesn't have palettes, but it has 6 display filters, LCD Grid among them." },
    { q: "Does it play Game Boy Color games too?", a: "Yes. The same app plays Game Boy Color, Game Boy Advance and Nintendo DS games. [See the Game Boy Color page](/game-boy-color-emulator-iphone/)." },
  ],
  related: ["/game-boy-color-emulator-iphone/", "/features/game-boy-camera/", "/apple-watch-emulator/"],
  cta: { heading: "No batteries required.", text: "Phosphor is free on the App Store, with no ads, no account and nothing to subscribe to." },
};
