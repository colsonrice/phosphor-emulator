import faq from "../content/home-faq.json";
import navigation from "../content/navigation.json";

const appStoreUrl = "https://apps.apple.com/us/app/phosphor-emulator/id6759676286";

const systems = [
  { href: "/game-boy-emulator-iphone/", kicker: "1989", title: "Game Boy", copy: "The gray brick, with 30 seconds of rewind it never had." },
  { href: "/game-boy-color-emulator-iphone/", kicker: "1998", title: "Game Boy Color", copy: "Real-time clocks keep ticking, so night still falls on time." },
  { href: "/gba-emulator-iphone/", kicker: "2001", title: "Game Boy Advance", copy: "Save states, cheat codes and up to 15× speed." },
  { href: "/nintendo-ds-emulator-iphone/", kicker: "2004 · iPhone and iPad", title: "Nintendo DS", copy: "Two screens, touch and microphone. No BIOS needed." },
];

const featureCards = [
  {
    number: "01",
    href: "/features/rewind/",
    kicker: "TIME CONTROL",
    title: "Missed it? Run it back.",
    copy: "Hold a button to rewind. Drop a save state anywhere. Skip the slow parts at up to 15× speed.",
    mark: "↤",
  },
  {
    number: "02",
    href: "/features/icloud-saves/",
    kicker: "iCLOUD SAVES",
    title: "Pick up on any screen.",
    copy: "Start on your iPhone and finish on your Mac. Your saves and save states follow you through iCloud.",
    mark: "⌁",
  },
  {
    number: "03",
    href: "/features/display-filters/",
    kicker: "CRT LOOK",
    title: "The glow is part of the game.",
    copy: "Six display filters, from pixel perfect to scanlines and phosphor glow. And 23 controller skins to match.",
    mark: "▥",
  },
  {
    number: "04",
    href: "/features/controllers/",
    kicker: "CONTROLLERS",
    title: "Bring your own controller.",
    copy: "MFi, Xbox, PlayStation and Switch controllers work once they're paired. Remap any button.",
    mark: "✛",
  },
  {
    number: "05",
    href: "/features/pokemon-trading/",
    kicker: "TRADING",
    title: "Trade without the cable.",
    copy: "Trade with a friend on the same Wi-Fi, or between two of your own games on one device.",
    mark: "⇄",
  },
  {
    number: "06",
    href: "/features/rom-patcher/",
    kicker: "PATCHER",
    title: "ROM hacks, patched on your phone.",
    copy: "Open an IPS, UPS, BPS or xdelta patch, pick the game it was made for, and play.",
    mark: "◇",
  },
  {
    number: "07",
    href: "/features/retroachievements/",
    kicker: "ACHIEVEMENTS",
    title: "Old games. New goals.",
    copy: "Sign in to RetroAchievements and earn achievements in Game Boy, Game Boy Color and GBA games.",
    mark: "★",
  },
  {
    number: "08",
    href: "/features/free-and-private/",
    kicker: "YOUR GAMES",
    title: "Your library stays yours.",
    copy: "Bring your own legally obtained games. No ads. No account. No tracking.",
    mark: "◎",
  },
];

const devices = [
  { href: "/gba-emulator-iphone/", title: "iPhone", copy: "Portrait, landscape and full screen." },
  { href: "/emulator-for-ipad/", title: "iPad", copy: "Split View, keyboards and 120 Hz." },
  { href: "/emulator-for-mac/", title: "Mac", copy: "A real Mac app, not a port." },
  { href: "/apple-watch-emulator/", title: "Apple Watch", copy: "Game Boy on your wrist." },
  { href: "/iphone-duo-emulator/", title: "iPhone Duo", copy: "Fold it, and a DS game gets two screens." },
];

const screenshots = [
  { src: "assets/phosphor/screenshot-1.webp", label: "Library", detail: "Every game, right where you left it.", alt: "Phosphor's game library on iPhone, with a resume button on the game in progress" },
  { src: "assets/phosphor/screenshot-3.webp", label: "Game mode", detail: "The game gets the whole screen.", alt: "A Game Boy Advance game running in Phosphor with on-screen controls and a 3× speed dial" },
  { src: "assets/phosphor/screenshot-ds-dual.webp", label: "Nintendo DS", detail: "Both screens, stacked like the real thing.", alt: "A Nintendo DS game in Phosphor on iPhone showing both screens above the touch controls" },
  { src: "assets/phosphor/screenshot-ds-single.webp", label: "DS, one screen", detail: "Focus on one screen. Swap when you need to.", alt: "A Nintendo DS game in Phosphor's single-screen layout with the second screen as a small preview" },
  { src: "assets/phosphor/screenshot-4.webp", label: "Skins", detail: "Pick a skin. Change the mood.", alt: "Phosphor's controller skin picker showing several skin designs" },
  { src: "assets/phosphor/screenshot-5.webp", label: "Trade", detail: "Move a Pokémon between your own saves.", alt: "Phosphor's Trade With Your Own Game screen asking which save to trade with" },
  // The screenshot is a Game Boy game, and link cable is a Game Boy and Game
  // Boy Color feature first: the GBA's own protocol needs each exchange to
  // finish in under two milliseconds, which Wi-Fi cannot do, so only the five
  // Gen 3 Pokémon games link on GBA. Saying only "host or join a nearby
  // player" sent players of other GBA games hunting for a screen that was
  // never meant for them.
  { src: "assets/phosphor/screenshot-6.webp", label: "Link Cable", detail: "Host a game, or join one nearby.", alt: "Phosphor's Link Cable screen with Host Game and Join Game options" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function HomeApp() {
  return (
    <div className="home-site" id="top">
      <div className="ambient-grid" aria-hidden="true" />

      <header className="home-header">
        <a className="home-brand" href="#top" aria-label="Phosphor Emulator home">
          <img src="assets/phosphor/app-icon-96.webp" alt="" width="38" height="38" />
          <span>phosphor<i>_</i></span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.nav.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <a className="mini-download" href={appStoreUrl} target="_blank" rel="noreferrer">
          Get the app <Arrow />
        </a>
      </header>

      <main>
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-signal" aria-hidden="true">
            <span><i /> ON · CH 03</span>
            <span>SIG ▮▮▮▯ · SCAN ON</span>
          </div>

          <div className="home-hero-copy">
            <h1 id="home-title">
              <span className="home-eyebrow hero-keywords">Game Boy, GBA and Nintendo DS emulator for iPhone, iPad and Mac</span>{" "}
              <span className="hero-line">Classic games.</span>{" "}
              <span className="power-line">Dialed in<span className="power-cursor" aria-hidden="true">_</span></span>
            </h1>
            <p className="home-deck">
              Phosphor plays your Game Boy, Game Boy Color and Game Boy Advance games on iPhone, iPad, Mac and Apple Watch, plus Nintendo DS on iPhone and iPad. Rewind a bad jump, speed through the grind, and pick up on any device. It&apos;s free.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href={appStoreUrl} target="_blank" rel="noreferrer">
                <span className="apple-mark" aria-hidden="true">●</span>
                <span><small>DOWNLOAD ON THE</small>App Store</span>
                <Arrow />
              </a>
              <a className="secondary-action" href="/features/">See what it does <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-badges" aria-label="Highlights">
              <span><b>FREE</b> · NO ADS</span>
              <span><b>NO ACCOUNT</b> · NO TRACKING</span>
              <span><b>NO BIOS</b> NEEDED</span>
            </div>
          </div>

          <div className="hero-device">
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
            <div className="phone-shell">
              <span className="phone-button phone-button-a" aria-hidden="true" />
              <span className="phone-button phone-button-b" aria-hidden="true" />
              <div className="phone-screen">
                <img src="assets/phosphor/screenshot-1.webp" width="600" height="1299" fetchPriority="high" alt="Phosphor Emulator's library on iPhone, with import, skins and resume controls" />
              </div>
            </div>
            <div className="floating-card speed-card" aria-hidden="true">
              <span>FAST FORWARD</span><strong>15×</strong><i>MAX SPEED</i>
            </div>
            <div className="floating-card live-card" aria-hidden="true">
              <span><i /> SYSTEM</span><strong>READY_</strong>
            </div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Core features">
          <a href="/features/rewind/"><span>01</span><strong>LIVE REWIND</strong><small>ROLL IT BACK</small></a>
          <a href="/features/icloud-saves/"><span>02</span><strong>iCLOUD SAVES</strong><small>PICK UP ANYWHERE</small></a>
          <a href="/features/fast-forward/"><span>03</span><strong>15× SPEED</strong><small>SKIP THE GRIND</small></a>
          <a href="/features/free-and-private/"><span>04</span><strong>ZERO TRACKING</strong><small>YOUR PLAY STAYS YOURS</small></a>
        </section>

        <section className="systems-section section-shell" id="systems" aria-labelledby="systems-title">
          <div className="section-label"><span>01</span> WHAT IT PLAYS</div>
          <div className="manifesto-grid">
            <h2 id="systems-title">Four handhelds.<br /><span>One app.</span></h2>
            <p>
              Add the games you own and Phosphor sorts out the rest. There&apos;s no BIOS to find and nothing to configure.
            </p>
          </div>
          <div className="link-grid">
            {systems.map((system) => (
              <a className="link-card" href={system.href} key={system.href}>
                <p>{system.kicker}</p>
                <h3>{system.title}</h3>
                <p>{system.copy}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="manifesto section-shell" id="features" aria-labelledby="features-title">
          <div className="section-label"><span>02</span> WHY PHOSPHOR</div>
          <div className="manifesto-grid">
            <h2 id="features-title">It plays like an emulator.<br /><span>It feels like hardware.</span></h2>
            <p>
              Every control and screen effect is tuned so the app disappears and the game takes over. Familiar where it matters. Faster where it helps.
            </p>
          </div>
          <div className="feature-grid">
            {featureCards.map((feature) => (
              <a className="feature-card" href={feature.href} key={feature.number}>
                <div className="feature-card-top"><span>{feature.number}</span><i>{feature.mark}</i></div>
                <p>{feature.kicker}</p>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </a>
            ))}
          </div>
          <a className="text-action grid-more" href="/features/">See every feature <span aria-hidden="true">→</span></a>
        </section>

        <section className="mods-feature section-shell" aria-labelledby="mods-title">
          <div className="mods-console">
            <div className="console-top"><span><i /> MOD CHANNEL</span><span>GEN 1 · GEN 2 · GEN 3</span></div>
            <div className="console-grid" aria-hidden="true">
              {Array.from({ length: 48 }, (_, index) => <i className={[2, 3, 9, 14, 19, 20, 21, 27, 28, 35, 43].includes(index) ? "lit" : ""} key={index} />)}
            </div>
            <div className="console-readout">
              <p>INDEX ONLINE · COMMUNITY PROJECTS</p>
              <strong>{__PROJECT_COUNT__}<span>_</span></strong>
            </div>
            <div className="console-foot"><span>{__ROM_HACK_COUNT__} ROM HACKS</span><span>{__MOD_COUNT__} RECOMP MODS</span><span>NEVER ROMS</span></div>
          </div>
          <div className="mods-copy">
            <div className="section-label"><span>03</span> MODS</div>
            <h2 id="mods-title">Mods, right where you play.</h2>
            <p>
              On iPhone and iPad, Phosphor can open your Pokémon games with <a href="/gen1recomp/">Gen1Recomp</a>, an engine that runs community mods: new rules, new interfaces, even the whole world redrawn in 3D. Browse them in the app and install the ones you like.
            </p>
            <ul>
              <li><span>✓</span> Red, Blue and Yellow through Emerald</li>
              <li><span>✓</span> Mods and patches only. Never games.</li>
              <li><span>✓</span> Every file checked before it runs</li>
            </ul>
            <a className="text-action" href="/mods/">Browse the mod directory <Arrow /></a>
            <p className="engine-credit">
              Based on the Pokemon Gen 1 Recompilation Project by BOIS CLUB GAMES, LLC (<a href="https://github.com/bryanthaboi/gen1recomp">https://github.com/bryanthaboi/gen1recomp</a>). Phosphor integrates it independently. It isn&apos;t an official build and isn&apos;t endorsed by its authors.
            </p>
          </div>
        </section>

        <section className="screens-section" id="screens" aria-labelledby="screens-title">
          <div className="screens-heading section-shell">
            <div>
              <div className="section-label"><span>04</span> INSIDE THE CABINET</div>
              <h2 id="screens-title">See it in action.<br /><span>Glow and all.</span></h2>
            </div>
            <p>Real screens from the app. Swipe through them on mobile.</p>
          </div>
          <div className="screenshot-rail" role="list" aria-label="Phosphor app screenshots">
            {screenshots.map((shot, index) => (
              <figure className={index === 0 ? "screen-card screen-card-featured" : "screen-card"} role="listitem" key={shot.src}>
                <div><img src={shot.src} alt={shot.alt} width="600" height="1299" loading="lazy" decoding="async" /></div>
                <figcaption><span>0{index + 1}</span><strong>{shot.label}</strong><small>{shot.detail}</small></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="devices-section section-shell" id="devices" aria-labelledby="devices-title">
          <div className="section-label"><span>05</span> WHERE IT RUNS</div>
          <div className="manifesto-grid">
            <h2 id="devices-title">One app.<br /><span>Every Apple screen.</span></h2>
            <p>
              The same free app runs on iPhone, iPad, Mac and Apple Watch. Turn on iCloud and your saves come with you.
            </p>
          </div>
          <div className="link-grid link-grid-five">
            {devices.map((device) => (
              <a className="link-card link-card-small" href={device.href} key={device.title}>
                <h3>{device.title}</h3>
                <p>{device.copy}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="how-section section-shell" id="how-it-works" aria-labelledby="how-title">
          <div className="how-copy">
            <div className="section-label"><span>06</span> THREE STEPS</div>
            <h2 id="how-title">Three steps.<br />Then game on.</h2>
            <p>Phosphor doesn&apos;t include games. Start with files from your own legally obtained collection.</p>
            <a className="text-action" href="/guides/add-games/">Read the full guide <span aria-hidden="true">→</span></a>
          </div>
          <ol className="how-steps">
            <li><span>01</span><div><strong>Get Phosphor</strong><p>It&apos;s free on the App Store, for iPhone, iPad, Mac and Apple Watch.</p></div></li>
            <li><span>02</span><div><strong>Add your games</strong><p>Import .gb, .gbc, .gba or .nds files with Files, iCloud Drive or AirDrop.</p></div></li>
            <li><span>03</span><div><strong>Press start</strong><p>Pick a game and play. Your saves sync when you turn on iCloud.</p></div></li>
          </ol>
        </section>

        <section className="faq-section section-shell" id="questions" aria-labelledby="faq-title">
          <div className="how-copy">
            <div className="section-label"><span>07</span> GOOD QUESTIONS</div>
            <h2 id="faq-title">Asked<br />and answered.</h2>
            <p>The short version. There&apos;s more where these came from.</p>
            <a className="text-action" href="/faq/">Read every answer <span aria-hidden="true">→</span></a>
          </div>
          <dl className="faq-list">
            {faq.map((entry) => (
              <div key={entry.q}><dt>{entry.q}</dt><dd>{entry.a}</dd></div>
            ))}
          </dl>
        </section>

        <section className="final-cta section-shell" aria-labelledby="cta-title">
          <img src="assets/phosphor/app-icon-192.webp" width="130" height="130" loading="lazy" alt="Phosphor Emulator app icon" />
          <div>
            <p className="home-eyebrow">FREE ON THE APP STORE</p>
            <h2 id="cta-title">Your old favorites<br /><span>look good in this light.</span></h2>
          </div>
          <a className="primary-action" href={appStoreUrl} target="_blank" rel="noreferrer">
            <span><small>DOWNLOAD ON THE</small>App Store</span><Arrow />
          </a>
        </section>
      </main>

      <footer className="home-footer section-shell">
        <div className="home-footer-top home-footer-lead">
          <a className="home-brand" href="#top"><img src="assets/phosphor/app-icon-96.webp" alt="" width="38" height="38" loading="lazy" /><span>phosphor<i>_</i></span></a>
          <p>Game Boy, GBA and DS on Apple, with better controls and enough glow.</p>
        </div>
        <nav className="home-footer-links" aria-label="Site">
          {navigation.footer.map((column) => (
            <div key={column.heading}>
              <h2>{column.heading}</h2>
              <ul>
                {column.links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
        <div className="home-footer-bottom">
          <span>© 2026 <a href="https://www.squatchcraft.com/phosphor.html">SquatchCraft LLC</a></span>
          <p>Phosphor doesn&apos;t include games, ROMs or BIOS files. Bring your own legally obtained files. Game Boy and Nintendo DS are trademarks of Nintendo. Phosphor isn&apos;t affiliated with or endorsed by Nintendo.</p>
          <span><a href="logo.html">Logo</a></span>
        </div>
      </footer>
    </div>
  );
}

export default HomeApp;
