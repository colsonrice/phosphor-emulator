export default {
  path: "/guides/troubleshooting/",
  section: "guides",
  order: 20,
  schema: "article",
  kicker: "Guide",
  title: "Emulator not working on iPhone? Troubleshooting | Phosphor",
  description: "Game won't import? Save not loading? Cheat not working? Fixes for the usual problems in Phosphor on iPhone, iPad, Mac and Apple Watch, one problem at a time.",
  h1: "Troubleshooting",
  card: { title: "Troubleshooting", text: "Fixes for imports, saves, sync, cheats, trading and controllers." },
  lede: [
    "Something isn't working. Here are the usual problems and what fixes each one.",
    "If yours isn't here, there's a link to support at the bottom.",
  ],
  sections: [
    {
      h2: "Games and patches",
      blocks: [
        { h3: "A game won't import" },
        { ol: [
          "Check the extension. Phosphor opens `.gb`, `.gbc`, `.gba`, `.sgb`, `.agb` and `.nds` files.",
          "If the game is inside a `.zip`, import the zip as it is, or unzip it in the Files app and import the game file.",
          "If it's a `.nds` file, check your device. DS games play on iPhone and iPad only, not on Mac or Apple Watch.",
        ] },
        "Not sure what a file is? See [game file types](/guides/game-file-types/).",
        { h3: "A patch won't apply" },
        "A patch only contains the changes, so it needs the exact base game the hack was made for. Check the hack's own notes for which game that is, then choose that game when Phosphor asks. More in [how to patch ROM hacks](/guides/patch-rom-hacks/).",
        { h3: "A Gen 3 game misbehaves in Gen1Recomp" },
        "FireRed, LeafGreen, Ruby, Sapphire and Emerald are experimental in Gen1Recomp. Scripted scenes and events can misbehave. If one does, choose **Play in emulator**. For these 5 games Gen1Recomp keeps its own separate save, so your emulator save is a different one.",
      ],
    },
    {
      h2: "Saves",
      blocks: [
        { h3: "Saves are missing after reinstalling" },
        "Game files aren't backed up to iCloud, so a reinstall means adding your games again. Re-import each game with its original filename to reconnect its save. If you renamed a file along the way, change it back first.",
        { h3: "Saves aren't syncing between devices" },
        { ol: [
          "Check that every device is signed in to the same Apple Account.",
          "Check that **Sync Saves to iCloud** is on. It has to be on for each device.",
          "Check that the game file has the same filename on each device. Game files don't sync, so each device needs its own copy.",
          "If a **Sync Conflict** prompt appears, choose **Keep iCloud** or **Keep This Device**, whichever has the progress you want.",
        ] },
        "[How to sync saves with iCloud](/guides/sync-saves-with-icloud/) walks through the setup.",
      ],
    },
    {
      h2: "Cheats, rewind and save states",
      blocks: [
        { h3: "A cheat doesn't work" },
        { ul: [
          "**Check the format.** Game Boy and Game Boy Color games take GameShark and Game Genie codes. GBA games take GameShark, Action Replay and CodeBreaker codes. DS games take Action Replay DS codes.",
          "**Check the version.** Codes are written for one particular release of a game.",
          "**Check Hardcore Mode.** Cheats are off in RetroAchievements Hardcore Mode.",
          "**Check where you're playing.** Cheats aren't available in Gen1Recomp.",
        ] },
        { h3: "Rewind or save states are unavailable" },
        { ul: [
          "**Hardcore Mode is on.** RetroAchievements Hardcore Mode turns off rewind and save states.",
          "**DS Wireless Link is connected.** Save states and rewind are off while 2 games are linked. Disconnect and they come back.",
          "**You're in Gen1Recomp.** Rewind is part of the standard emulator. Choose **Play in emulator** to use it.",
          "**You're on Apple Watch.** The watch has save states, but not rewind.",
        ] },
      ],
    },
    {
      h2: "Link Cable and Friend Trade",
      blocks: [
        { h3: "The other player doesn't show up" },
        { ol: [
          "Put both devices on the same Wi-Fi network. Linking is local only, never over the internet.",
          "Make sure both of you are running Phosphor.",
          "Check the game. Link Cable works for Game Boy and Game Boy Color games, and on GBA for Pokémon Ruby, Sapphire, Emerald, FireRed and LeafGreen. Other GBA games don't support link play.",
          "For Friend Trade, check the release. It works with English and Japanese releases of the supported Pokémon games.",
          "Check Hardcore Mode. It turns trades off.",
        ] },
        "Step-by-step trading is in [how to trade Pokémon](/guides/trade-pokemon/).",
      ],
    },
    {
      h2: "Apple Watch and controllers",
      blocks: [
        { h3: "GBA games are slow on Apple Watch" },
        "That's expected. GBA games are heavy for a watch. Try **Stream from Phone**, which runs the game on your iPhone and sends the picture to the watch.",
        { h3: "A controller isn't responding" },
        "Pair it first, in iOS Settings under Bluetooth. MFi, Xbox, PlayStation and Nintendo Switch controllers work once they're paired. See [how to connect a controller](/guides/connect-a-controller/).",
      ],
    },
    {
      h2: "Still stuck?",
      blocks: [
        "If none of this helped, head to the [support page](/support/).",
      ],
    },
  ],
  faq: [
    { q: "Why won't my game import?", a: "Check the file extension, and remember that DS games import on iPhone and iPad only. A game inside a `.zip` can be imported as the zip, or unzipped first." },
    { q: "Why isn't my save loading after I reinstalled?", a: "Re-import the game with its original filename. That reconnects the save to its game." },
    { q: "Why aren't my cheats working?", a: "Check the code's format and the game version it was written for. Cheats are also off in RetroAchievements Hardcore Mode." },
  ],
  related: ["/support/", "/faq/", "/guides/add-games/"],
  cta: { heading: "Back to the game, then.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
