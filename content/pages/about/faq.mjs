export default {
  path: "/faq/",
  section: "about",
  schema: "page",
  kicker: "FAQ",
  crumb: "FAQ",
  title: "Phosphor Emulator FAQ: price, games, devices and saves",
  description: "Straight answers about Phosphor Emulator: what it costs (nothing), what it plays, whether you need a BIOS (no), how saves sync, and what works on each device.",
  h1: "Questions, answered",
  lede: [
    "The things people ask before they download, and the things they ask a week later. If your question isn't here, the [guides](/guides/) probably have it.",
  ],
  sections: [
    {
      h2: "The basics",
      blocks: [{ qa: [
        { q: "What is Phosphor?", a: "Phosphor is an emulator for Apple devices. It plays Game Boy, Game Boy Color and Game Boy Advance games on iPhone, iPad, Mac and Apple Watch, plus Nintendo DS games on iPhone and iPad." },
        { q: "How much does it cost?", a: "Nothing. Phosphor is free. There are no ads, no subscriptions and no in-app purchases. [More about free and private](/features/free-and-private/)." },
        { q: "Do I need an account?", a: "No. There's no Phosphor account. The only sign-in anywhere in the app is optional: [RetroAchievements](/features/retroachievements/), if you want achievements." },
        { q: "Does Phosphor collect my data?", a: "No. There's no analytics and no tracking, and the App Store privacy label reads Data Not Collected. The [privacy policy](/privacy.html) is short, because there isn't much to say." },
        { q: "Is Phosphor really on the App Store?", a: "Yes. Apple has allowed retro game emulators on the App Store worldwide since April 2024. [Get Phosphor on the App Store](https://apps.apple.com/us/app/phosphor-emulator/id6759676286)." },
      ] }],
    },
    {
      h2: "Games and files",
      blocks: [{ qa: [
        { q: "Does Phosphor come with games?", a: "No. Phosphor doesn't include games, ROMs or BIOS files. You bring your own legally obtained game files. [Here's how to add them](/guides/add-games/)." },
        { q: "Which files can I open?", a: "Game files ending in `.gb`, `.gbc` and `.gba`, plus `.nds` on iPhone and iPad. Phosphor also opens `.zip` archives, `.sav` saves and ROM hack patches. [Game file types, explained](/guides/game-file-types/)." },
        { q: "Do I need a BIOS file?", a: "No. Phosphor has its own built-in replacements, so there's nothing extra to find for any system, including Nintendo DS." },
        { q: "Can I play ROM hacks?", a: "Yes. Open the patch file, pick the game it was made for, and Phosphor adds the patched copy to your library. It reads IPS, UPS, BPS, APS, BSP and xdelta patches. [How to patch a ROM hack](/guides/patch-rom-hacks/)." },
        { q: "Are emulators legal?", a: "Emulators are software, and they're allowed on the App Store. The questions are about game files, and the law varies by country. Phosphor is built for playing games you own. [More on this](/guides/are-emulators-legal/)." },
      ] }],
    },
    {
      h2: "Devices",
      blocks: [{ qa: [
        { q: "Which devices does Phosphor run on?", a: "iPhone and iPad with iOS 17 or later, Mac with macOS 14 or later, and Apple Watch with watchOS 10 or later. [See what plays where](/emulators/)." },
        { q: "Is the Mac version a real Mac app?", a: "Yes. It's a native Mac app with its own extras, like Game Boy palettes and GIF clip recording. It plays Game Boy, Game Boy Color and Game Boy Advance. [More about Phosphor on Mac](/emulator-for-mac/)." },
        { q: "Can I really play on an Apple Watch?", a: "Yes. Send a game from your iPhone and it plays offline on your wrist. Game Boy and Game Boy Color feel most at home there. [More about Apple Watch](/apple-watch-emulator/)." },
        { q: "Does Nintendo DS work on Mac?", a: "Not today. Nintendo DS is on iPhone and iPad. [More about DS](/nintendo-ds-emulator-iphone/)." },
        { q: "Can I use a controller?", a: "Yes. MFi, Xbox, PlayStation and Nintendo Switch controllers work once they're paired, and you can remap every button. [How to connect a controller](/guides/connect-a-controller/)." },
      ] }],
    },
    {
      h2: "Saves",
      blocks: [{ qa: [
        { q: "How do save states work?", a: "You get 10 manual slots, a quick save and automatic saves, each with a screenshot so you can tell them apart. [More about save states](/features/save-states/)." },
        { q: "Do my saves sync between devices?", a: "They do when you turn on Sync Saves to iCloud. In-game saves and save states then follow you across devices on the same Apple Account. [How to sync saves](/guides/sync-saves-with-icloud/)." },
        { q: "Can I bring a save from another emulator?", a: "Yes. Standard `.sav` files import directly, and there's a Drop Saves Here folder in the Files app that hands a save to the game it's named after. [How to move saves](/guides/move-saves-from-another-emulator/)." },
        { q: "I reinstalled and my saves are gone. What happened?", a: "They're likely still there. Saves are matched to games by filename, so re-import your games with their original filenames and the saves reconnect. [Troubleshooting](/guides/troubleshooting/)." },
      ] }],
    },
    {
      h2: "Pokémon, trading and mods",
      blocks: [{ qa: [
        { q: "Can I trade Pokémon?", a: "Yes. Trade with a friend on the same Wi-Fi, or between two of your own games on one device, which is handy for trade evolutions. [How to trade](/guides/trade-pokemon/)." },
        { q: "Can I trade over the internet?", a: "No. Trading and Link Cable play work on the same Wi-Fi network only. There's no online play." },
        { q: "What is Gen1Recomp?", a: "It's a second way to run supported Pokémon games on iPhone and iPad: an engine that runs the game natively and supports community mods. [More about Gen1Recomp](/gen1recomp/)." },
        { q: "Where do mods come from?", a: "From their creators. Phosphor's mod browser, Discover, downloads each mod from the creator's own release and checks the file before it runs. [Browse the mod directory](/mods/)." },
        { q: "Does Phosphor have cheat codes built in?", a: "It has the cheat engine, not the codes. You add your own GameShark, Game Genie, Action Replay or CodeBreaker codes. [How to use cheat codes](/guides/use-cheat-codes/)." },
      ] }],
    },
  ],
  related: ["/guides/", "/features/", "/support/"],
  cta: { heading: "Still curious? Try it.", text: "It's free, so the fastest answer is to open it and look around." },
};
