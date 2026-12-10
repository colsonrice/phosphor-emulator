export default {
  path: "/iphone-duo-emulator/",
  section: "emulators",
  order: 8,
  schema: "software",
  kicker: "Emulator",
  title: "Emulator for iPhone Duo: DS across the fold | Phosphor",
  description: "Phosphor is a free emulator for iPhone Duo. Nintendo DS games put one screen on each side of the fold, and closing the phone closes the DS lid.",
  h1: "A phone that folds was always going to be a DS",
  card: { title: "iPhone Duo", text: "A two-screen DS across the fold, and layouts for every way the Duo sits." },
  lede: [
    "Phosphor is a free emulator for iPhone Duo, Apple's foldable iPhone. Open a Nintendo DS game and it puts one screen on each side of the fold, the way the console did.",
    "Close the phone and the DS goes to sleep. Some ideas wait a long time for the right hardware.",
  ],
  facts: [
    ["Nintendo DS", "One screen on each side of the fold"],
    ["Game Boy and GBA", "Cover screen, open or stood up"],
    ["Closing the Duo", "Closes the DS lid"],
    ["Price", "Free, no ads"],
  ],
  sections: [
    {
      h2: "A DS emulator made for a foldable iPhone",
      blocks: [
        "On a flat phone, two DS screens share one piece of glass. On the Duo they each get their own half.",
        { ul: [
          "**One screen per side.** The DS's two screens sit on either side of the fold.",
          "**Controls beside the touch screen.** The buttons sit next to it, so the touch screen stays clear for your finger.",
          "**A real lid.** Close the Duo to close the DS lid. The game goes to sleep, as it would on the console.",
        ] },
        "Everything else about DS in Phosphor is here: touch input, the microphone, save states, about 15 seconds of rewind and fast-forward up to 3×. No BIOS or firmware file is needed. [More about DS in Phosphor](/features/nintendo-ds/).",
      ],
    },
    {
      h2: "Game Boy and GBA, three ways",
      blocks: [
        "Game Boy, Game Boy Color and Game Boy Advance games have one screen, so the Duo gives you a choice of how to hold them.",
        { table: {
          head: ["How the Duo sits", "What you get"],
          rows: [
            ["Closed, on the cover screen", "A centered layout with the controls arranged around your thumbs"],
            ["Open", "The same game with more room"],
            ["Stood up", "A clamshell layout"],
          ],
        } },
        "Change how the phone sits and the layout changes with it.",
      ],
    },
    {
      h2: "What comes with it",
      blocks: [
        "The Duo runs the same Phosphor as every other iPhone.",
        { ul: [
          "[Rewind](/features/rewind/) and [save states](/features/save-states/) for every system.",
          "23 [controller skins](/features/controller-skins/) and 6 display filters, previewed live over your game.",
          "Bluetooth [controllers](/features/controllers/), with every button remappable.",
          "Cheat codes, ROM hack patching and iCloud saves.",
        ] },
      ],
    },
    {
      h2: "How to start",
      blocks: [
        { ol: [
          "Get Phosphor from the [App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286). It's free.",
          "Add your own games. Tap Add in the library and choose a file from the Files app or iCloud Drive: `.nds` for DS, or `.gb`, `.gbc` and `.gba`. See the [guide to adding games](/guides/add-games/) for every way in.",
          "Open a DS game with the Duo unfolded, or start a Game Boy game on the cover screen and open up when you want more room.",
        ] },
        { note: "Phosphor doesn't include games. Bring your own legally obtained game files." },
      ],
    },
    {
      h2: "Good to know",
      blocks: [
        { ul: [
          "DS limits are the same on the Duo as anywhere else: no online play, no DS Download Play and no DSi features.",
          "DS Wireless Link runs a second DS game on the same device as a second console. It doesn't link two phones, and save states and rewind are off while it's connected.",
          "RetroAchievements covers Game Boy, Game Boy Color and GBA games, not DS.",
          "DS fast-forward tops out at 3×. Game Boy and GBA games can go faster.",
        ] },
        "New to DS on Phosphor? The [guide to playing DS games](/guides/play-ds-games/) covers screens, touch and the microphone.",
      ],
    },
  ],
  faq: [
    { q: "Is there a DS emulator for the foldable iPhone?", a: "Yes. Phosphor plays Nintendo DS games on iPhone Duo with one screen on each side of the fold and the controls beside the touch screen." },
    { q: "What happens when I close the iPhone Duo during a DS game?", a: "The DS lid closes and the game goes to sleep, as it would on the console." },
    { q: "Do Game Boy and GBA games work on the cover screen?", a: "Yes. They use a centered cover-screen layout with the controls arranged around your thumbs. Open the Duo for more room, or stand it up for a clamshell layout." },
    { q: "Do I need a BIOS file for DS games?", a: "No. DS games need no BIOS or firmware file in Phosphor, on the Duo or any other iPhone." },
  ],
  related: ["/nintendo-ds-emulator-iphone/", "/features/nintendo-ds/", "/gba-emulator-iphone/"],
  cta: { heading: "Open the phone. Open the game.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
