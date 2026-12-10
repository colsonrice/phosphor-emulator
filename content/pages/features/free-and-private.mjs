export default {
  path: "/features/free-and-private/",
  section: "features",
  order: 18,
  schema: "software",
  kicker: "Feature",
  title: "A free emulator with no ads and no tracking | Phosphor",
  description: "Phosphor is a free GBA, Game Boy and DS emulator for iPhone with no ads, no subscriptions, no in-app purchases, no account and no tracking.",
  h1: "Free, and it stays out of your business",
  card: { title: "Free and private", text: "No ads, no purchases, no account, no tracking." },
  lede: [
    "You're looking for a free GBA emulator for iPhone with no ads, and you've learned to read the small print. Here it is: Phosphor is free, and it doesn't collect your data.",
    "No ads. No subscriptions. No in-app purchases. No account. No analytics. No tracking.",
  ],
  facts: [
    ["Price", "Free"],
    ["Ads", "None"],
    ["Account", "Not needed"],
    ["App Store privacy label", "Data Not Collected"],
  ],
  sections: [
    {
      h2: "What free means here",
      blocks: [
        "Free can mean a lot of things. In Phosphor it means the plain version.",
        { table: {
          head: ["Question", "Answer"],
          rows: [
            ["Does it cost anything?", "No"],
            ["Are there ads?", "No"],
            ["Is there a subscription?", "No"],
            ["Are there in-app purchases?", "No"],
            ["Are any features locked?", "No. Everything in the app is free"],
            ["Do I need an account?", "No"],
          ],
        } },
        "One download covers iPhone, iPad, Mac and Apple Watch. [Rewind](/features/rewind/), [save states](/features/save-states/), controller skins, trading and the rest are all included.",
      ],
    },
    {
      h2: "An emulator with no tracking",
      blocks: [
        "Phosphor has no analytics and no tracking. Its App Store privacy label reads \"Data Not Collected\".",
        "There's no account to create, so there's no profile of you to keep. Your games and your saves are files on your device.",
        "The full details are in the [privacy policy](/privacy.html).",
      ],
    },
    {
      h2: "When Phosphor uses the network",
      blocks: [
        "Private doesn't mean offline-only. A few features reach beyond your device. These are the main ones.",
        { ul: [
          "**iCloud saves.** If you turn on Sync Saves to iCloud, your saves travel through your own iCloud Drive to your other devices. [More about iCloud saves](/features/icloud-saves/).",
          "**RetroAchievements.** This is optional, and it's a separate free service with its own terms. If you sign in, Phosphor keeps a sign-in token in the Keychain, not your password.",
          "**Mods.** A mod you install from Discover downloads from its creator's own release.",
          "**Link Cable and trading.** These connect devices on the same Wi-Fi network. They're local only, never over the internet.",
        ] },
      ],
    },
    {
      h2: "What isn't in the download",
      blocks: [
        "Phosphor doesn't include games. There are no ROMs, no BIOS files and no firmware in the app, and you don't need a BIOS file for any system.",
        "You bring your own legally obtained game files, from cartridges you own. The [guide to adding games](/guides/add-games/) shows how.",
        { note: "Phosphor is built on some open-source work, and the credits are public. See the [licenses page](/licenses.html)." },
      ],
    },
  ],
  faq: [
    { q: "Is Phosphor really free?", a: "Yes. There are no ads, no subscriptions and no in-app purchases, and no features are held back." },
    { q: "Does Phosphor collect my data?", a: "No. Phosphor has no analytics and no tracking, and its App Store privacy label is \"Data Not Collected\". See the [privacy policy](/privacy.html)." },
    { q: "Do I need to create an account?", a: "No. Phosphor has no accounts. RetroAchievements is optional and uses your account with that separate service." },
    { q: "Does Phosphor come with games?", a: "No. Phosphor doesn't include games, BIOS files or firmware. You bring your own legally obtained game files." },
    { q: "Do I pay again for the iPad or Mac app?", a: "No. One free download covers iPhone, iPad, Mac and Apple Watch." },
  ],
  related: ["/about/", "/gba-emulator-iphone/", "/guides/are-emulators-legal/"],
  cta: { heading: "The price: nothing.", text: "Phosphor is free on the App Store for iPhone, iPad, Mac and Apple Watch." },
};
