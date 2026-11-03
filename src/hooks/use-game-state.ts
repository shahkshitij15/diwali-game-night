import { useEffect, useState } from "react";
import { defaultPlayers } from "@/lib/slides";

export type Team = { name: string; score: number; players: string[] };
const KEY = "diwali-game-night-teams";
const DEFAULT: Team[] = [
  { name: "Team 1", score: 0, players: defaultPlayers[0] ?? [] },
  { name: "Team 2", score: 0, players: defaultPlayers[1] ?? [] },
];

export function useGameState() {
  const [teams, setTeams] = useState<Team[]>(DEFAULT);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Team>[];
        setTeams(DEFAULT.map((d, i) => ({ ...d, ...saved[i], players: saved[i]?.players ?? d.players })));
      }
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(teams));
  }, [teams, loaded]);

  const update = (i: number, f: (t: Team) => Team) => setTeams((t) => t.map((x, j) => (j === i ? f(x) : x)));
  const addScore = (i: number, d: number) => update(i, (x) => ({ ...x, score: x.score + d }));
  const rename = (i: number, name: string) => update(i, (x) => ({ ...x, name }));
  const renamePlayer = (i: number, p: number, name: string) =>
    update(i, (x) => ({ ...x, players: x.players.map((n, k) => (k === p ? name : n)) }));
  const resetScores = () => setTeams((t) => t.map((x) => ({ ...x, score: 0 })));
  return { teams, addScore, rename, renamePlayer, resetScores };
}
