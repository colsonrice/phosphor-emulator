export default {
  path: "/features/rewind/",
  section: "features",
  order: 1,
  schema: "software",
  kicker: "Feature",
  title: "Rewind for Game Boy and GBA games on iPhone | Phosphor",
  description: "Missed the jump? Hold one button and Phosphor rewinds your game: about 15 seconds on Game Boy Advance and DS, 30 on Game Boy. Free on iPhone, iPad and Mac.",
  h1: "Rewind: take that back",
  card: { title: "Rewind", text: "Hold one button to undo the last few seconds." },
  lede: [
    "You mistimed the jump. The critical hit landed on you, not them. Hold the rewind button and Phosphor runs the game backward until you let go.",
    "It's always on, there's nothing to set up, and it works in every game on Phosphor's standard emulator.",
  ],
  facts: [
    ["Game Boy and Game Boy Color", "About 30 seconds"],
    ["Game Boy Advance", "About 15 seconds"],
    ["Nintendo DS", "About 15 seconds"],
    ["Setup", "None"],
  ],
  sections: [
    {
      h2: "How rewind works",
      blocks: [
        "While you play, Phosphor quietly keeps a rolling record of the last few seconds. Nothing is written to your save file, and nothing changes in the game.",
        { ol: [
          "Press and hold the rewind button under the screen. Hold it, don't tap it.",
          "Watch the game run backward.",
          "Let go when you're back where you want to be. The game carries on from that moment.",
        ] },
        "That's the whole feature. There's no menu to open and no slot to pick.",
      ],
    },
    {
      h2: "How far back you can go",
      blocks: [
        "It depends on the system, because bigger systems take more memory to remember.",
        { table: {
          head: ["System", "Rewind length"],
          rows: [
            ["Game Boy and Game Boy Color", "About 30 seconds"],
            ["Game Boy Advance", "About 15 seconds"],
            ["Nintendo DS", "About 15 seconds, depending on the game"],
          ],
        } },
        "Need to go back further than that? That's what [save states](/features/save-states/) are for. Save before the boss, and you can return to that exact moment tomorrow.",
      ],
    },
    {
      h2: "When rewind takes a break",
      blocks: [
        "Rewind steps aside in a few situations, and each one has a reason.",
        { ul: [
          "**RetroAchievements Hardcore Mode.** Hardcore means playing the way the original hardware did, so rewind, save states and cheats are off. [More about RetroAchievements](/features/retroachievements/).",
          "**DS Wireless Link.** Two linked games have to stay in step, so rewind and save states wait until you disconnect.",
          "**Gen1Recomp.** Rewind is part of Phosphor's standard emulator. Games you open in [Gen1Recomp](/gen1recomp/) save the way the engine does.",
        ] },
      ],
    },
    {
      h2: "Rewind and battery life",
      blocks: [
        "Rewind is light, but it isn't free. If your device is warm or low on power, Performance Mode records rewind half as often. You get the same length of rewind in slightly bigger steps, and the game stays smooth.",
      ],
    },
  ],
  faq: [
    { q: "Do I need to turn rewind on?", a: "No. Rewind is always ready. Hold the rewind button and it starts." },
    { q: "Does rewinding change my save file?", a: "No. Rewind only moves the running game back in time. Your in-game save changes only when you save in the game." },
    { q: "Can I rewind on Apple Watch?", a: "The watch app keeps things simple: save states, quick save and speed controls. Rewind is on iPhone, iPad and Mac." },
    { q: "Is rewind free?", a: "Yes. Everything in Phosphor is free. There are no ads, subscriptions or in-app purchases." },
  ],
  related: ["/features/save-states/", "/features/fast-forward/", "/gba-emulator-iphone/"],
  cta: { heading: "Go on, try the jump again.", text: "Phosphor is free on the App Store. No ads, no account, no tracking." },
};
