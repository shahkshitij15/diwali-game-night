// All slide content lives here. Edit text, order, or timers freely.

export type Slide =
  | { kind: "title"; group: string; label: string; title: string; subtitle: string }
  | { kind: "agenda"; group: string; label: string; title: string; items: string[] }
  | { kind: "teams"; group: string; label: string; title: string }
  | { kind: "rules"; group: string; label: string; title: string; rules: { icon: string; text: string }[] }
  | { kind: "section"; group: string; label: string; round: string; title: string; text: string; icons: string[]; timer?: number }
  | { kind: "question"; group: string; label: string; heading: string; round?: string; text: string; options?: string[]; scoring?: number[]; scoringText?: string; hints?: string[]; answer?: string; timer?: number }
  | { kind: "emoji"; group: string; label: string; heading: string; emoji: string; answer?: string; timer?: number }
  | { kind: "song"; group: string; label: string; heading: string; theme: string; timer?: number }
  | { kind: "round"; group: string; label: string; text: string }
  | { kind: "thanks"; group: string; label: string; title: string; subtitle: string };

// Players per team (edit names here). Shown on the Teams slide.
export const defaultPlayers: string[][] = [
  ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6", "Player 7", "Player 8"],
  ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6", "Player 7", "Player 8"],
];

// Mix timed, opinion, factual and hint-based questions for variety.
// `hints` reveal one at a time with Next / arrow / space.
const trivia: { text: string; options?: string[]; scoring?: number[]; scoringText?: string; hints?: string[]; answer?: string; timer?: number }[] = [
  { text: "In 60 seconds, write down as many Indian mithais as you can.", timer: 60 },
  {
    text: "According to the Baymisal people, name their top 3 favourite Bollywood actors.",
    hints: ["It's a tie for second and third place."],
    scoring: [1, 2, 2],
    answer: "1. Ranveer Singh\n2. Hrithik Roshan\n3. SRK",
  },
  { text: "Put these cities in order from least to most populated:", options: ["Ahmedabad", "Pune", "Gurugram", "Hyderabad", "Lucknow"], answer: "Gurugram → Lucknow → Pune → Ahmedabad → Hyderabad" },
  {
    text: "According to the Baymisal people, if they could swap lives with anyone, who would it be? Guess the top 3 answers.",
    hints: ["It was a tie, with each of them receiving 3 votes."],
    scoringText: "1 point for each right guess",
    answer: "1. Akshay\n2. Meghna\n3. Tirth",
  },
  { text: "According to Meghna, which is her best dessert?", options: ["Tres Leches", "Matcha Cheesecake", "Orange Cheesecake", "Apple Pie", "Banana Bread", "Chocolate Brownie"], answer: "Chocolate Brownie" },
  {
    text: "According to the Baymisal people, who could survive a zombie apocalypse? Guess the top 2.",
    scoring: [1, 2],
    answer: "1. Priyal\n2. Akshay",
  },
  {
    text: "Guess who am I",
    hints: ["I love long walks on the beach.", "I have a high thread count.", "I am the original Salt Bae.", "I conducted many social experiments.", "I was one of the first to do intermittent fasting."],
    answer: "Mahatma Gandhi",
  },
  {
    text: "Palo Alto and San Francisco are everyone's favourite two cities. During voting the difference in votes was 1. Can you guess how many votes each city got?",
    answer: "San Francisco: 6 votes\nPalo Alto: 5 votes",
  },
  {
    text: "Guess who am I",
    hints: ["I am very busy on Raksha Bandhan.", "I wish my brothers did something except divorce.", "There is no guardian for my galaxy."],
    answer: "Salman Khan",
  },
];

const emojis: { emoji: string; answer: string }[] = [
  { emoji: "😀😢😡🤢😨", answer: "Inside Out" },
  { emoji: "🙋‍♂️✅🫂", answer: "Main Hoon Na" },
  { emoji: "🍎⬇️👨‍🚀", answer: "Gravity" },
  { emoji: "1️⃣🐯", answer: "Ek Tha Tiger" },
  { emoji: "💨😡", answer: "Fast & Furious" },
  { emoji: "🕛😀🕛😭👨‍👩‍👧‍👦", answer: "Kabhi Khushi Kabhie Gham" },
  { emoji: "☀️⬆️👱", answer: "Wake Up Sid" },
  { emoji: "♾️☀️🧼🧠", answer: "Eternal Sunshine of the Spotless Mind" },
];

const songs = ["Party", "A colour", "A city", "A food item", "A piece of clothing", "A family member"];

export const slides: Slide[] = [
  { kind: "title", group: "Welcome", label: "Title", title: "Diwali Game Night", subtitle: "Happy Diwali!" },
  {
    kind: "agenda", group: "Welcome", label: "Rounds", title: "Rounds",
    items: ["Trivia", "Guess the Movie", "Sing a Song", "Hook Step", "Dumb Charades (Food Edition)"],
  },
  { kind: "teams", group: "Welcome", label: "Teams", title: "vs" },
  {
    kind: "rules", group: "Welcome", label: "Rules", title: "Rules",
    rules: [
      { icon: "🤝", text: "Teams huddle and answer together" },
      { icon: "⭐", text: "Points for every correct answer" },
      { icon: "🔔", text: "Buzz before answering. Wait till I point at you, no shouting out!" },
      { icon: "⚖️", text: "Host's decision is final" },
    ],
  },
  { kind: "section", group: "Round 1: Trivia", label: "Trivia", round: "Round 1", title: "Trivia", text: "Huddle with your team and answer together.", icons: ["🧠", "❓", "🪔"] },
  ...trivia.map((q, i): Slide => ({
    kind: "question", group: "Round 1: Trivia", label: `Question ${i + 1}`, heading: `Question ${i + 1}`, round: "Round 1 · Trivia", ...q,
  })),
  { kind: "section", group: "Round 2: Guess the Movie", label: "Guess the Movie", round: "Round 2", title: "Guess the Movie", text: "Guess the movie from the emojis.", icons: ["🎬", "🍿", "🎥"] },
  ...emojis.map(({ emoji, answer }, i): Slide => ({
    kind: "emoji", group: "Round 2: Guess the Movie", label: `Puzzle ${i + 1}`, heading: `Puzzle ${i + 1}`, emoji, answer,
  })),
  { kind: "section", group: "Round 3: Sing a Song", label: "Sing a Song", round: "Round 3", title: "Sing a Song", text: "Sing at least 2 lines. 15 seconds to start. No repeats.", icons: ["🎤", "🎶", "🎵"] },
  ...songs.map((theme, i): Slide => ({
    kind: "song", group: "Round 3: Sing a Song", label: `Theme ${i + 1}: ${theme}`, heading: `Theme ${i + 1}`, theme, timer: 15,
  })),
  { kind: "section", group: "Round 4: Do the Hook Step", label: "Do the Hook Step", round: "Round 4", title: "Do the Hook Step", text: "I'll play the song, you dance the hook step. Number of people dancing = number of points!", icons: ["💃", "🕺", "🎶"] },
  ...[1, 2, 3, 4, 5, 6, 7].map((n): Slide => ({
    kind: "round", group: "Round 4: Do the Hook Step", label: `Hook Step · Round ${n}`, text: `Round ${n}`,
  })),
  { kind: "section", group: "Round 5: Dumb Charades", label: "Dumb Charades", round: "Round 5", title: "Dumb Charades: Food Edition", text: "Act out the dish. No talking. 60 seconds.", icons: ["🍛", "🪔", "🥘"], timer: 60 },
  ...[1, 2, 3, 4, 5, 6].map((n): Slide => ({
    kind: "round", group: "Round 5: Dumb Charades", label: `Dumb Charades · Round ${n}`, text: `Round ${n}`,
  })),
  { kind: "thanks", group: "Finale", label: "Thank you", title: "Thank You", subtitle: "Happy Diwali" },
];
