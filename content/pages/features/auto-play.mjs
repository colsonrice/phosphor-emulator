export default {
  path: "/features/auto-play/",
  section: "features",
  order: 14,
  schema: "software",
  kicker: "Feature",
  title: "Auto-play: let the emulator grind for you | Phosphor",
  description: "Auto-play lets Phosphor play your Game Boy or GBA game for a while, which is useful for grinding. Touch any control to take over. Free on iPhone and iPad.",
  h1: "Auto-play: hand over the grind",
  card: { title: "Auto-play", text: "Let the app play the repetitive part. Touch to take over." },
  lede: [
    "Some stretches of a game are the same battle, again and again, until your team is ready. Auto-play lets Phosphor play for you while you get through them.",
    "Touch any control and you're back in charge. That's the whole deal.",
  ],
  facts: [
    ["Where", "Menu, then Auto-play"],
    ["To take over", "Touch any control"],
    ["Systems", "Game Boy, Game Boy Color, GBA"],
    ["Devices", "iPhone and iPad"],
  ],
  sections: [
    {
      h2: "What Auto-play is for",
      blocks: [
        "Auto-play is for grinding: the leveling, the repeated battles, the part of the game you've already done a hundred times.",
        "It's a helper, not a replacement for playing. Use it to get through a dull stretch, then pick the controls back up for the parts worth your attention.",
      ],
    },
    {
      h2: "How to start and stop it",
      blocks: [
        { ol: [
          "Open your game and get to the spot where you want help.",
          "Open the menu and choose Auto-play.",
          "Watch, or look away. Phosphor plays.",
          "Touch any control when you want the game back. You take over right away.",
        ] },
        "There's no penalty for taking over early. If the app heads somewhere you don't like, touch a button and steer.",
        { note: "It's worth making a [save state](/features/save-states/) before you hand over the controls. If you don't like where things ended up, load it and you're back where you started." },
      ],
    },
    {
      h2: "Where Auto-play works",
      blocks: [
        { table: {
          head: ["Where", "Auto-play"],
          rows: [
            ["Game Boy and Game Boy Color games", "Yes"],
            ["Game Boy Advance games", "Yes"],
            ["Nintendo DS games", "No"],
            ["iPhone and iPad", "Yes"],
            ["Mac", "No"],
            ["RetroAchievements Hardcore Mode", "Off"],
          ],
        } },
        "Hardcore Mode is about playing the way the original hardware did, so it turns Auto-play off along with save states, rewind and cheats. [More about RetroAchievements](/features/retroachievements/).",
      ],
    },
    {
      h2: "AI Agents",
      blocks: [
        "In Settings you'll find a list called AI Agents. You can browse the agents there, import new ones, export the ones you have and delete the ones you don't want.",
        "That's as much as we'll say here. The best way to judge Auto-play is to try it on a stretch of grinding and see how it does.",
      ],
    },
    {
      h2: "Other ways to save time",
      blocks: [
        "Auto-play isn't the only way to shorten the slow parts.",
        { ul: [
          "[Fast-forward](/features/fast-forward/) speeds the whole game up, to as much as 15× on iPhone and iPad, while you keep playing.",
          "[Shiny Hunt](/features/shiny-hunt/) is the specialist: it looks for wild Pokémon, runs from the ordinary ones and stops when a shiny appears.",
          "[Rewind](/features/rewind/) takes back the last few seconds when a battle goes wrong.",
        ] },
      ],
    },
  ],
  faq: [
    { q: "How do I stop Auto-play?", a: "Touch any control. You take over the game from that moment." },
    { q: "Does Auto-play work with Nintendo DS games?", a: "No. Auto-play works with Game Boy, Game Boy Color and Game Boy Advance games." },
    { q: "Is Auto-play on the Mac?", a: "No. Auto-play is on iPhone and iPad. The Mac app has [fast-forward](/features/fast-forward/) at up to 15× for the slow parts." },
    { q: "Can I use Auto-play with RetroAchievements?", a: "Not in Hardcore Mode, which turns Auto-play off. Outside Hardcore Mode it's available." },
  ],
  related: ["/features/shiny-hunt/", "/features/fast-forward/", "/features/save-states/"],
  cta: { heading: "Let the app take a turn.", text: "Phosphor is free on the App Store, and Auto-play comes with it." },
};
