export default {
  path: "/features/rom-patcher/",
  section: "features",
  order: 15,
  schema: "software",
  kicker: "Feature",
  title: "ROM patcher for iPhone and iPad: IPS, BPS, UPS | Phosphor",
  description: "Apply IPS, UPS, BPS, APS, BSP and xdelta patches on iPhone, iPad and Mac. Choose the patch, pick your game, and play the hack. Your original stays untouched.",
  h1: "A ROM hack patcher that lives in your library",
  card: { title: "ROM hack patcher", text: "Apply IPS, BPS, UPS and xdelta patches without leaving the app." },
  lede: [
    "You found a hack you want to play. It came as a small patch file, and now you need something to apply it. Phosphor does that on your iPhone, iPad or Mac: choose the patch, pick the game it was made for, and play.",
    "No computer, no second app, and your original game isn't changed.",
  ],
  facts: [
    ["Formats", "IPS, UPS, BPS, APS, BSP, xdelta"],
    ["Systems", "Game Boy, Game Boy Color, GBA, DS"],
    ["Your original", "Left untouched"],
    ["Devices", "iPhone, iPad and Mac"],
  ],
  sections: [
    {
      h2: "Patch formats Phosphor reads",
      blocks: [
        "A patch is a small file that holds only the changes a hack makes. Hack authors publish them in a handful of formats, and Phosphor reads the common ones.",
        { table: {
          head: ["Format", "What's covered"],
          rows: [
            ["IPS", "IPS and IPS32 patches"],
            ["UPS", "UPS patches"],
            ["BPS", "BPS patches"],
            ["APS", "APS patches"],
            ["BSP", "BSP patches"],
            ["xdelta", "xdelta, xdelta3 and VCDIFF patches"],
          ],
        } },
        "A patch inside a `.zip` archive is fine too.",
      ],
    },
    {
      h2: "How to apply an IPS or BPS patch on iOS",
      blocks: [
        "The steps are the same for every format.",
        { ol: [
          "Add the base game to your library, if it isn't there already.",
          "Tap Add and choose the patch file. Or open the patch from the Files app.",
          "Pick the game the patch was made for.",
          "Find the patched copy in your library, beside your original. Tap it to play.",
        ] },
        "You can also start from the game. Choose \"Apply ROM Patch…\" from the game's menu, or do the same from its Game Details.",
        "On the Mac, the command is \"Apply Patch…\". There's a longer walkthrough in the [guide to patching ROM hacks](/guides/patch-rom-hacks/).",
      ],
    },
    {
      h2: "The patch needs the right base game",
      blocks: [
        "This is the one part that trips people up. A patch only contains the changes, so it needs your own copy of the exact game the hack was made for. The hack's page usually says which one.",
        "If a patch won't apply, the base game is the first thing to check. A different region or revision of the same game is a different file.",
        { note: "Phosphor doesn't include games, and patches don't either. Use a game file from a cartridge you own. Here's [how to back up your cartridges](/guides/back-up-your-cartridges/)." },
      ],
    },
    {
      h2: "Your original stays as it was",
      blocks: [
        "Patching makes a new copy. The patched game is added to your [library](/features/library/) beside the original, and the original isn't changed. You can play both, and you can patch the same original again with a different hack.",
        "Patching works for Game Boy, Game Boy Color, Game Boy Advance and Nintendo DS games. DS games play on iPhone and iPad.",
      ],
    },
    {
      h2: "Where to find patches",
      blocks: [
        "Bring a patch you already have, or browse Discover inside the app on iPhone and iPad. Discover lists ROM hack patches alongside [mods](/features/mods/) for Gen1Recomp.",
      ],
    },
  ],
  faq: [
    { q: "Which patch formats does Phosphor support?", a: "IPS and IPS32, UPS, BPS, APS, BSP, and xdelta, xdelta3 and VCDIFF." },
    { q: "Does patching change my original game?", a: "No. The patched copy is added to your library beside the original, and the original isn't changed." },
    { q: "Why won't my patch apply?", a: "Most often the base game isn't the exact one the hack was made for. Check the hack's page for the game, region and revision it expects." },
    { q: "Can I patch Nintendo DS games?", a: "Yes. Patching works for Game Boy, Game Boy Color, Game Boy Advance and DS games. DS games play on iPhone and iPad." },
    { q: "Do I need a computer to patch a ROM hack?", a: "No. Phosphor applies the patch on your iPhone or iPad. The Mac app patches too." },
  ],
  related: ["/guides/patch-rom-hacks/", "/features/mods/", "/features/library/"],
  cta: { heading: "One patch, one tap, one new game.", text: "Phosphor is free on the App Store. Bring your own game and your favorite hack." },
};
