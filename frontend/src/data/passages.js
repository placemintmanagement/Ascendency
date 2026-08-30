// Original, Avengers-inspired mission text (no copyrighted movie dialogue).
// Categories are easy to extend. `random` pulls from all pools.

export const PASSAGE_CATEGORIES = [
  { id: "avengers", label: "Avengers" },
  { id: "shield", label: "S.H.I.E.L.D." },
  { id: "infinity", label: "Infinity War" },
  { id: "stark", label: "Stark Industries" },
  { id: "wakanda", label: "Wakanda" },
  { id: "random", label: "Random" },
];

const POOLS = {
  avengers: [
    "The world is changing and it is time to choose whether we stand together or fall apart. When the alarm sounds every hand must move as one. Speed alone will not save the team, but hesitation will doom it. Focus on the mission and let discipline guide every decision you make under pressure.",
    "A hero is not defined by strength but by the willingness to act when others freeze. Trust the training, trust the team, and remember that the smallest effort at the right moment can turn the entire battle. Keep your eyes forward and your hands steady as the storm approaches.",
    "Earth has faced countless threats, yet it endures because ordinary people choose to do extraordinary things. Stand your ground, hold the line, and never surrender the ones who cannot protect themselves. The initiative was built for moments exactly like this one.",
  ],
  shield: [
    "A threat has appeared on the eastern perimeter and all units must remain alert. The objective is simple: move quickly, communicate clearly, and protect the team at every cost. Report any anomaly to command and do not break formation until the area is fully secured.",
    "Agent, your clearance has been approved for this operation. Maintain radio silence until the signal arrives, then advance without hesitation. Intelligence suggests the target is fast and unpredictable, so trust your instincts and keep your reactions sharp throughout the mission.",
    "Surveillance confirms movement across three sectors. Deploy assets to the rooftops, lock down every exit, and wait for the command to engage. A calm mind moves faster than a panicked one, so breathe, focus, and execute the plan exactly as briefed.",
  ],
  infinity: [
    "When the sky splits and the ground trembles, only the prepared will remain standing. This is the moment the entire war has been building toward, and every second now carries the weight of a thousand tomorrows. Hold nothing back and give everything you have.",
    "The enemy believes the battle is already won, but they have not accounted for the courage of those who refuse to kneel. Rise together, strike as one, and prove that hope is a weapon sharper than any blade forged in the fires of the cosmos.",
    "Half a universe hangs in the balance and the smallest mistake could shatter everything. Yet within the chaos there is a plan, fragile but alive, waiting for hands quick enough and hearts brave enough to carry it across the finish line.",
  ],
  stark: [
    "Innovation begins the moment you stop asking permission and start building the future yourself. The reactor hums, the interface glows, and every calculation runs a thousand times before you even blink. Precision is not a luxury in this lab, it is the baseline expectation.",
    "The suit responds to thought as much as command, so clear your mind and let the system amplify your intent. Diagnostics are green across the board, power output is stable, and the only limit remaining is how fast your ideas can travel from mind to machine.",
    "Genius is not magic, it is relentless iteration performed faster than anyone thinks possible. Design, test, fail, refine, and repeat until the impossible becomes routine. In this workshop the future is not predicted, it is engineered one brilliant line at a time.",
  ],
  wakanda: [
    "Beneath the mountains lies a technology centuries ahead of the world above, guarded by those who understand that true power protects rather than conquers. The vibranium hums with quiet energy, waiting for hands wise enough to wield it responsibly.",
    "A nation hidden from the world has flourished in silence, blending ancient tradition with science that borders on the miraculous. Here the future and the past walk side by side, and every citizen carries the duty to guard the secret they have inherited.",
    "The heart of the kingdom beats in rhythm with its people, steady and unbreakable. When the call to defend comes, the warriors move with a grace that turns strength into art, proving that discipline and honor remain the deadliest weapons of all.",
  ],
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Build a passage long enough to keep flowing for the whole duration.
export function buildPassage(categoryId = "avengers", minChars = 1400) {
  const pools =
    categoryId === "random"
      ? Object.values(POOLS).flat()
      : POOLS[categoryId] || POOLS.avengers;
  const bag = shuffle(pools);
  let text = "";
  let i = 0;
  while (text.length < minChars) {
    text += (text ? " " : "") + bag[i % bag.length];
    i++;
    if (i > bag.length * 6) break;
  }
  return text;
}
