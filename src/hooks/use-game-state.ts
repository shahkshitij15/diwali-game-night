import { useEffect, useState } from "react";

export type Team = { name: string; score: number };
const KEY = "diwali-game-night-teams";
const DEFAULT: Team[] = [{ name: "Team 1", score: 0 }, { name: "Team 2", score: 0 }];

export function useGameState() {
  const [teams, setTeams] = useState<Team[]>(DEFAULT);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setTeams(JSON.parse(raw));
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(teams));
  }, [teams, loaded]);

  const addScore = (i: number, d: number) => setTeams((t) => t.map((x, j) => (j === i ? { ...x, score: x.score + d } : x)));
  const rename = (i: number, name: string) => setTeams((t) => t.map((x, j) => (j === i ? { ...x, name } : x)));
  const resetScores = () => setTeams((t) => t.map((x) => ({ ...x, score: 0 })));
  return { teams, addScore, rename, resetScores };
}
