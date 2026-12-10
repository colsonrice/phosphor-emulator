export default {
  path: "/guides/sync-saves-with-icloud/",
  section: "guides",
  order: 13,
  schema: "article",
  kicker: "Guide",
  title: "Sync emulator saves between iPhone, iPad and Mac | Phosphor",
  description: "Turn on Sync Saves to iCloud in Phosphor and your saves follow you between iPhone, iPad and Mac. Here's the setup, and what to do when two devices disagree.",
  h1: "How to sync your saves with iCloud",
  card: { title: "Sync saves with iCloud", text: "Save on one device, pick up on another." },
  lede: [
    "By the end of this guide, you'll save on your iPhone at lunch and pick up from the same spot on your iPad or Mac that evening.",
    "It takes one setting on each device, and the same game file on each.",
  ],
  facts: [
    ["Setting", "Sync Saves to iCloud"],
    ["What syncs", "In-game saves, quick saves and save-state slots"],
    ["What doesn't", "Game files"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "Before you start",
      blocks: [
        "Three things need to be true on every device you want to play on.",
        { ul: [
          "Phosphor is installed. It's one free download for iPhone, iPad and Mac.",
          "You're signed in to the same Apple Account. Sync runs through iCloud Drive, so iCloud Drive needs to be on.",
          "You have a copy of the game file you can put on each device. Game files don't sync.",
        ] },
      ],
    },
    {
      h2: "Turn on sync on every device",
      blocks: [
        { ol: [
          "On your first device, open Phosphor's settings.",
          "Turn on **Sync Saves to iCloud**.",
          "Do the same on every other device. The setting has to be on everywhere you play.",
        ] },
        "From here on, Phosphor syncs 3 things: your in-game saves (the `.sav` files), your quick saves, and your save-state slots.",
      ],
    },
    {
      h2: "Add the same game on each device",
      blocks: [
        "iCloud carries your saves, not your games. Each device needs its own copy of the game.",
        { ol: [
          "Copy the game file to the second device with the Files app, iCloud Drive or AirDrop.",
          "Add it to Phosphor. Keep the filename exactly the same as on the first device, so the save finds its game.",
          "Open the game. Once iCloud has caught up, your progress from the first device is there.",
        ] },
        "Need a refresher on importing? See [how to add games](/guides/add-games/).",
        { note: "DS games play on iPhone and iPad only, so DS saves sync between those two. Game Boy, Game Boy Color and GBA saves sync with the Mac as well." },
      ],
    },
    {
      h2: "When two devices disagree",
      blocks: [
        "Sometimes two devices each have a different save for the same game. Phosphor doesn't guess. It shows a **Sync Conflict** prompt and lets you choose.",
        { specs: [
          ["Keep iCloud", "Use the save that's in iCloud."],
          ["Keep This Device", "Use the save on the device in your hands."],
        ] },
        "Pick the one with the progress you want to keep. If you're not sure, think about which device you played on last.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**Your save doesn't show up on the other device.** Check that **Sync Saves to iCloud** is on for both devices, and that both use the same Apple Account.",
          "**Sync is on, but the game starts fresh.** Compare the filenames. The game file needs the same name on each device.",
          "**The game itself is missing.** That's expected. Game files don't sync, so add the game to each device yourself.",
          "**You chose the wrong side of a Sync Conflict.** Long-press the game in your library and open **Earlier Saves…**. Phosphor keeps automatic backups there, and the save you wanted may be one of them.",
        ] },
        "iCloud sync is a good second copy, but it isn't the only way to protect a save. See [how to back up and restore saves](/guides/back-up-and-restore-saves/), or read more about [iCloud saves](/features/icloud-saves/).",
      ],
    },
  ],
  faq: [
    { q: "Do my games sync through iCloud too?", a: "No. Phosphor syncs saves, not game files. Add the same game file to each device, with the same filename." },
    { q: "Can I sync emulator saves between iPhone and Mac?", a: "Yes. Turn on Sync Saves to iCloud on both, and your Game Boy, Game Boy Color and GBA saves sync between them." },
    { q: "Do save states sync, or only in-game saves?", a: "Both. Phosphor syncs in-game saves, quick saves and save-state slots." },
    { q: "Do I need to create an account?", a: "No. Phosphor has no accounts of its own. Sync uses iCloud Drive on the Apple Account you already have." },
  ],
  related: ["/features/icloud-saves/", "/guides/back-up-and-restore-saves/", "/features/save-states/"],
  cta: { heading: "Start here. Finish over there.", text: "Phosphor is free on the App Store for iPhone, iPad and Mac. No ads, no account, no tracking." },
};
