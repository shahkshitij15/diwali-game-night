// All slide content lives here. Edit text, order, or timers freely.

export type Slide =
  | { kind: "title"; group: string; label: string; title: string; subtitle: string }
  | { kind: "agenda"; group: string; label: string; title: string; items: string[] }
  | { kind: "teams"; group: string; label: string; title: string }
  | { kind: "rules"; group: string; label: string; title: string; rules: { icon: string; text: string }[] }
  | { kind: "section"; group: string; label: string; round: string; title: string; text: string; icons: string[]; timer?: number }
  | { kind: "question"; group: string; label: string; heading: string; round?: string; text: string; options?: string[]; hints?: string[]; timer?: number }
  | { kind: "emoji"; group: string; label: string; heading: string; emoji: string; timer?: number }
  | { kind: "song"; group: string; label: string; heading: string; theme: string; timer?: number }
  | { kind: "thanks"; group: string; label: string; title: string; subtitle: string };

// Players per team (edit names here). Shown on the Teams slide.
export const defaultPlayers: string[][] = [
  ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6", "Player 7", "Player 8"],
  ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6", "Player 7", "Player 8"],
];

// Order: quick warm-up → opinions → Meghna specials → Guess Who finale.
// `hints` reveal one at a time with Next / arrow / space.
const trivia: { text: string; options?: string[]; hints?: string[]; timer?: number }[] = [
  { text: "In 60 seconds, write down as many mithais as you can.", timer: 60 },
  { text: "Top 3 favourite Bollywood actors?" },
  { text: "If you could swap bodies with anyone, who would it be?" },
  { text: "Who could survive a zombie apocalypse, according to you?" },
  { text: "Put these cities in order from least to most populated:", options: ["Ahmedabad", "Pune", "Gurugram", "Hyderabad", "Lucknow"] },
  { text: "According to Meghna, which is her best dessert?", options: ["Tres Leches", "Matcha Cheesecake", "Orange Cheesecake", "Apple Pie", "Banana Bread", "Chocolate Brownie"] },
  { text: "If I were to drive from Meghna's place to Salesforce Tower right now, how long would it take?" },
  {
    text: "Guess who I am",
    hints: ["I love long walks on the beach.", "I have a high thread count.", "I am the original Salt Bae.", "I conducted many social experiments.", "I was one of the first to do intermittent fasting."],
  },
  {
    text: "Guess who I am",
    hints: ["I am very busy on Raksha Bandhan.", "I wish my brothers did something except divorce.", "There is no guardian for my galaxy."],
  },
];

const emojis = ["😀😢😡🤢😨", "🙋‍♂️✅🫂", "🍎⬇️🧑‍🚀", "1️⃣🐯", "💨😡", "🕐😀🕐😭👨‍👩‍👧‍👦", "☀️⬆️👦", "♾️☀️🧼🧠"];

const songs = ["Party", "A colour", "A city", "A food item", "A piece of clothing", "A family member"];

export const slides: Slide[] = [
  { kind: "title", group: "Welcome", label: "Title", title: "Diwali Game Night", subtitle: "Happy Diwali!" },
  {
    kind: "agenda", group: "Welcome", label: "Agenda", title: "Agenda",
    items: ["Teams", "Rules", "Trivia", "Guess the Movie", "Sing a Song", "Do the Hook Step", "Dumb Charades (Food Edition)"],
  },
  { kind: "teams", group: "Welcome", label: "Teams", title: "vs" },
  {
    kind: "rules", group: "Welcome", label: "Rules", title: "Rules",
    rules: [
      { icon: "🤝", text: "Teams huddle and answer together" },
      { icon: "⭐", text: "Points for every correct answer" },
      { icon: "⚖️", text: "Host's decision is final" },
    ],
  },
  { kind: "section", group: "Round 1: Trivia", label: "Trivia", round: "Round 1", title: "Trivia", text: "Huddle with your team and answer together.", icons: ["🧠", "❓", "🪔"] },
  ...(trivia as { text: string; options?: string[]; timer?: number }[]).map((q, i): Slide => ({
    kind: "question", group: "Round 1: Trivia", label: `Question ${i + 1}`, heading: `Question ${i + 1}`, round: "Round 1 · Trivia", ...q,
  })),
  { kind: "section", group: "Round 2: Guess the Movie", label: "Guess the Movie", round: "Round 2", title: "Guess the Movie", text: "Guess the movie from the emojis.", icons: ["🎬", "🍿", "🎥"] },
  ...emojis.map((emoji, i): Slide => ({
    kind: "emoji", group: "Round 2: Guess the Movie", label: `Puzzle ${i + 1}`, heading: `Puzzle ${i + 1}`, emoji, timer: 30,
  })),
  { kind: "section", group: "Round 3: Sing a Song", label: "Sing a Song", round: "Round 3", title: "Sing a Song", text: "Sing at least 2 lines. 15 seconds to start. No repeats.", icons: ["🎤", "🎶", "🎵"] },
  ...songs.map((theme, i): Slide => ({
    kind: "song", group: "Round 3: Sing a Song", label: `Theme ${i + 1}: ${theme}`, heading: `Theme ${i + 1}`, theme, timer: 15,
  })),
  { kind: "section", group: "Round 4: Do the Hook Step", label: "Do the Hook Step", round: "Round 4", title: "Do the Hook Step", text: "Dance the hook step. No sound. Your team guesses the song.", icons: ["💃", "🕺", "🎶"] },
  { kind: "section", group: "Round 5: Dumb Charades", label: "Dumb Charades", round: "Round 5", title: "Dumb Charades: Food Edition", text: "Act out the dish. No talking. 60 seconds.", icons: ["🍛", "🪔", "🥘"], timer: 60 },
  { kind: "thanks", group: "Finale", label: "Thank you", title: "Thank You", subtitle: "Happy Diwali" },
];
