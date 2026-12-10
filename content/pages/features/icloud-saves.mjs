export default {
  path: "/features/icloud-saves/",
  section: "features",
  order: 4,
  schema: "software",
  kicker: "Feature",
  title: "iCloud save sync for iPhone, iPad and Mac | Phosphor",
  description: "Play on your iPhone, carry on with your iPad or Mac. Phosphor syncs in-game saves, quick saves and save states through iCloud Drive. One setting, free.",
  h1: "iCloud saves: your progress follows you",
  card: { title: "iCloud saves", text: "Sync saves and save states across your iPhone, iPad and Mac." },
  lede: [
    "You played on your phone on the way home. Now you're on the couch with the iPad, and the save you need is in your pocket.",
    "Turn on one setting and Phosphor syncs your saves through iCloud Drive, so the game is waiting on whichever device you pick up.",
  ],
  facts: [
    ["Setting", "Sync Saves to iCloud"],
    ["What syncs", "In-game saves, quick saves, save states"],
    ["Devices", "iPhone, iPad and Mac"],
    ["Game files", "Don't sync"],
  ],
  sections: [
    {
      h2: "How to sync GBA saves between iPhone, iPad and Mac",
      blocks: [
        { ol: [
          "On your first device, open Phosphor's settings and turn on **Sync Saves to iCloud**.",
          "Do the same on your other devices. They all need to be signed in to the same Apple Account.",
          "Add your games to each device, with the same filenames. Game files don't sync, only saves do, and saves are matched to games by filename.",
          "Play. Your saves travel through iCloud Drive to your other devices.",
        ] },
        "Want it step by step? Read the [iCloud sync guide](/guides/sync-saves-with-icloud/).",
      ],
    },
    {
      h2: "What syncs and what doesn't",
      blocks: [
        { specs: [
          ["In-game saves", "Yes. These are the `.sav` files your game writes when you save inside it."],
          ["Quick saves", "Yes."],
          ["Save-state slots", "Yes. See [save states](/features/save-states/) for what those are."],
          ["Game files", "No. Phosphor doesn't put your games in iCloud. Add them to each device yourself."],
        ] },
        "Sync covers every system Phosphor plays. Keep in mind that Nintendo DS games run on iPhone and iPad only, so a DS save has nowhere to open on a Mac.",
        { note: "Game files aren't backed up to iCloud either. If you reinstall Phosphor, import your games again with their original filenames to reconnect your saves." },
      ],
    },
    {
      h2: "When two devices disagree",
      blocks: [
        "Say you played on a plane with your phone offline, then played the same game on your Mac at home. Now there are two different saves, and Phosphor won't guess which one you want.",
        "You'll see a **Sync Conflict** prompt with two choices: **Keep iCloud** or **Keep This Device**. Pick the one with the progress you want to keep.",
        "Not sure which is newer? Think about where you played last. The device in your hand is \"This Device\".",
      ],
    },
    {
      h2: "Sync is not your only safety net",
      blocks: [
        "Syncing keeps your devices in step. A backup is a separate thing, and Phosphor has those too.",
        { ul: [
          "**Earlier Saves.** Phosphor keeps automatic backups of your in-game save that you can restore.",
          "**Export .sav.** Make a copy of your save file to keep outside the app.",
        ] },
        "Both live in [save management](/features/save-management/), and the [backup guide](/guides/back-up-and-restore-saves/) walks through restoring one.",
        "Playing on your wrist? Apple Watch works a little differently: games are sent from your iPhone, and progress made on the watch can be brought back to the phone. See [playing on Apple Watch](/guides/play-on-apple-watch/).",
      ],
    },
  ],
  faq: [
    { q: "Do my games sync through iCloud too?", a: "No. Only saves sync: in-game saves, quick saves and save-state slots. Add your game files to each device yourself." },
    { q: "Does iCloud sync work between iPhone and Mac?", a: "Yes. Saves sync across devices on the same Apple Account, including the Mac. The Mac app plays Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "What happens if I played the same game on two devices?", a: "Phosphor shows a Sync Conflict prompt and lets you choose Keep iCloud or Keep This Device. Nothing is picked for you." },
    { q: "Do I need a Phosphor account to sync?", a: "No. Phosphor has no accounts. Sync uses iCloud Drive on the Apple Account your devices are already signed in to." },
    { q: "How does Phosphor know which save belongs to which game?", a: "By filename. Saves are matched to games by filename, so keep each game's filename the same on every device." },
  ],
  related: ["/guides/sync-saves-with-icloud/", "/features/save-states/", "/features/save-management/"],
  cta: { heading: "Pick up where you left off.", text: "Phosphor is free on the App Store. Turn on one setting and your saves follow you." },
};
