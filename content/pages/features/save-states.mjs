export default {
  path: "/features/save-states/",
  section: "features",
  order: 2,
  schema: "software",
  kicker: "Feature",
  title: "Save states for GBA games on iPhone and iPad | Phosphor",
  description: "Save at any moment. Phosphor has 10 save-state slots, a quick save and automatic saves for Game Boy, GBA and DS games. Free on iPhone, iPad and Mac.",
  h1: "Save states: bookmark any moment",
  card: { title: "Save states", text: "Save anywhere, with 10 slots, a quick save and automatic saves." },
  lede: [
    "The next save point is two dungeons away and you have to put the phone down now. A save state captures the exact moment you're in, mid-battle or mid-jump, so you can stop here and come back to it later.",
    "Phosphor gives you 10 manual slots, a quick save, and automatic saves it takes for you.",
  ],
  facts: [
    ["Manual slots", "10"],
    ["Quick save", "Menu, then Save"],
    ["Automatic saves", "2, about every 5 minutes"],
    ["Devices", "iPhone, iPad, Mac and Apple Watch"],
  ],
  sections: [
    {
      h2: "Save states and in-game saves are different things",
      blocks: [
        "Your game already has a save feature: the one that asks whether you'd like to save, then writes a `.sav` file. That's the in-game save, and it only works when the game allows it.",
        "A save state is a snapshot of the whole game at one instant, taken by Phosphor and not by the game. Load it and you're back in that instant.",
        "Use both. Save states are for convenience. The in-game save is the one that travels: `.sav` files work across most emulators, and save states don't transfer between different emulators. If you're switching apps, [move your in-game save](/guides/move-saves-from-another-emulator/).",
      ],
    },
    {
      h2: "How to use save states in a GBA emulator on iPhone",
      blocks: [
        { ol: [
          "Open the menu while you're playing.",
          "Tap **Save** to make a quick save. It's the fastest way to mark your spot.",
          "Tap **Load** to jump back to that quick save.",
          "For a moment you want to keep longer, open the **Saves** screen and put it in one of the 10 slots.",
        ] },
        "Every state gets a screenshot thumbnail, so you can tell the gym battle from the bike ride without loading either.",
      ],
    },
    {
      h2: "The saves you didn't have to make",
      blocks: [
        "Forgot to save? Phosphor probably didn't.",
        { ul: [
          "**Automatic saves.** Phosphor saves about every 5 minutes and again when you leave the game. It keeps 2 of these and rotates them, so the newest replaces the oldest.",
          "**A quick-resume point.** Phosphor also remembers where you stopped, so you can pick the game back up from there.",
        ] },
        "Only need to undo the last few seconds? [Rewind](/features/rewind/) is quicker than loading a state.",
      ],
    },
    {
      h2: "Where save states work",
      blocks: [
        { table: {
          head: ["Device", "What you get"],
          rows: [
            ["iPhone and iPad", "Save states for Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games"],
            ["Mac", "Save states for Game Boy, Game Boy Color and Game Boy Advance games"],
            ["Apple Watch", "Save states and quick save, from the watch menu"],
          ],
        } },
        "Save states step aside in two situations.",
        { ul: [
          "**RetroAchievements Hardcore Mode.** Hardcore Mode turns off save states, rewind and cheats. [More about RetroAchievements](/features/retroachievements/).",
          "**DS Wireless Link.** Save states and rewind are off while two DS games are linked. They come back when you disconnect.",
        ] },
      ],
    },
    {
      h2: "Sync them or export them",
      blocks: [
        "Turn on [Sync Saves to iCloud](/features/icloud-saves/) and your quick saves and save-state slots follow you to your other devices, along with your in-game saves.",
        "You can also export a state when you want a copy outside the app. For in-game saves, [save management](/features/save-management/) covers importing, exporting and restoring earlier saves.",
      ],
    },
  ],
  faq: [
    { q: "How many save states can I have?", a: "Phosphor has 10 manual slots for each game. On top of those you get a quick save, 2 rotating automatic saves and a quick-resume point." },
    { q: "Can I use save states in DS games on iPhone?", a: "Yes. Save states work for Nintendo DS games on iPhone and iPad. They're off while DS Wireless Link is connected." },
    { q: "Do save states sync between my iPhone, iPad and Mac?", a: "Yes, when Sync Saves to iCloud is on. Quick saves and save-state slots sync through iCloud Drive across devices on the same Apple Account." },
    { q: "Can I load a save state from another emulator?", a: "No. Save states don't transfer between different emulators. Standard `.sav` in-game saves do work across most emulators, so bring those over." },
    { q: "Why can't I save or load a state in Hardcore Mode?", a: "RetroAchievements Hardcore Mode turns off save states, rewind and cheats. Turn Hardcore Mode off to use them again." },
  ],
  related: ["/features/rewind/", "/features/icloud-saves/", "/features/save-management/"],
  cta: { heading: "Save now. Be brave later.", text: "Phosphor is free on the App Store, with no ads, no subscriptions and no account." },
};
