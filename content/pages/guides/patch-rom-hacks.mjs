export default {
  path: "/guides/patch-rom-hacks/",
  section: "guides",
  order: 3,
  schema: "article",
  kicker: "Guide",
  title: "How to patch a ROM hack on iPhone (IPS, UPS, BPS) | Phosphor",
  description: "Apply an IPS, UPS, BPS or xdelta patch to your own game file on iPhone or iPad. Phosphor patches it in the app and leaves your original unchanged.",
  h1: "How to patch a ROM hack on iPhone",
  card: { title: "Patch a ROM hack", text: "Apply an IPS, UPS, BPS or xdelta patch to your own game, in the app." },
  lede: [
    "By the end of this guide, the ROM hack you've been reading about will be in your library, next to your unchanged original. It takes about 2 minutes, and the patching happens inside Phosphor.",
    "A patch only contains the changes someone made. You supply your own copy of the exact game it was made for, and Phosphor puts the two together.",
  ],
  facts: [
    ["Time", "About 2 minutes"],
    ["Formats", "IPS, UPS, BPS, APS, BSP and xdelta"],
    ["Systems", "Game Boy, Game Boy Color, GBA and DS"],
    ["Your original", "Not changed"],
  ],
  sections: [
    {
      h2: "Before you start",
      blocks: [
        "You need 2 files.",
        { ul: [
          "**The base game.** Your own legally obtained copy of the exact game the hack was made for, already [added to Phosphor](/guides/add-games/).",
          "**The patch.** Phosphor reads IPS, IPS32, UPS, BPS, APS, BSP, xdelta, xdelta3 and VCDIFF patches. A `.zip` with the patch inside works too.",
        ] },
        "Hack creators usually say which version of the game their patch needs. Read that note carefully. A mismatch there is the usual reason a patched game won't start.",
      ],
    },
    {
      h2: "Apply an IPS, UPS or BPS patch on iOS",
      blocks: [
        "The steps are the same for every patch format.",
        { ol: [
          "Save the patch somewhere the Files app can see it, such as iCloud Drive.",
          "Open Phosphor and tap **Add** in the library.",
          "Choose the patch file.",
          "Pick the game the patch was made for.",
          "Find the patched copy in your library, beside your original. Tap it to play.",
        ] },
        "You can also begin in the Files app. Tap the patch there, it opens in Phosphor, and you pick the game.",
      ],
    },
    {
      h2: "Or start from the game",
      blocks: [
        "Already looking at the game you'd like to patch? Start there instead.",
        { ol: [
          "Open the game's menu and choose **Apply ROM Patch…**. The same option is in its **Game Details**.",
          "Choose the patch file.",
          "Play the patched copy from your library.",
        ] },
        "On a Mac, the option is called **Apply Patch…**. [More about Phosphor on Mac](/emulator-for-mac/).",
      ],
    },
    {
      h2: "What happens to your original",
      blocks: [
        "Nothing. Phosphor adds the patched copy to your library beside your original, and the original isn't changed. You can keep both and play either.",
        "Looking for something to patch? **Discover**, Phosphor's in-app browser, lists ROM hack patches alongside [mods for Gen1Recomp](/features/mods/). The [ROM patcher page](/features/rom-patcher/) has more on how patching works.",
      ],
    },
    {
      h2: "If something goes wrong",
      blocks: [
        { ul: [
          "**The patched game won't start, or glitches early on.** The base game is probably a different version or region from the one the hack expects. Check the creator's notes and patch the right copy.",
          "**You picked the wrong game.** Run the patch again and pick the right one. Your original is still there, unchanged.",
          "**The patch is inside a zip.** That's fine. Phosphor opens `.zip` archives that contain a patch.",
          "**You only have the patch.** A patch isn't a game. You need your own copy of the base game too.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "Do I need a computer to patch a ROM hack?", a: "No. Phosphor applies the patch on your iPhone or iPad. The Mac app can patch too." },
    { q: "Which patch formats does Phosphor support?", a: "IPS, IPS32, UPS, BPS, APS, BSP, xdelta, xdelta3 and VCDIFF." },
    { q: "Does patching change my original game?", a: "No. Phosphor adds the patched copy to your library beside your original, which stays as it was." },
    { q: "Can I patch Nintendo DS games?", a: "Yes. Patching works for Game Boy, Game Boy Color, GBA and DS games. DS games play on iPhone and iPad." },
    { q: "Does Phosphor include ROM hacks or games?", a: "No. Phosphor doesn't include games. A patch only holds a creator's changes, and you bring your own copy of the base game." },
  ],
  related: ["/features/rom-patcher/", "/guides/add-games/", "/features/mods/"],
  cta: { heading: "Same cartridge, new adventure.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
