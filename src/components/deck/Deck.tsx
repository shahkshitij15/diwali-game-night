import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { slides, type Slide } from "@/lib/slides";
import { useGameState, type Team } from "@/hooks/use-game-state";
import { Diya, Fireworks, Garland, Rangoli, Sparkles } from "./Decor";

function useStageScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const f = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return scale;
}

function Timer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null || left <= 0) return;
    const id = setTimeout(() => setLeft((l) => (l ?? 1) - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  const running = left !== null;
  return (
    <div className="flex items-center gap-6" onClick={(e) => e.stopPropagation()}>
      {running ? (
        <>
          <div className={`font-display text-[120px] font-bold leading-none ${left === 0 ? "text-destructive" : left! <= 5 ? "text-saffron" : "text-gold-gradient"}`}>
            {left === 0 ? "Time!" : left}
          </div>
          <button onClick={() => setLeft(null)} className="rounded-full border-2 border-gold/60 px-8 py-3 text-3xl text-gold hover:bg-gold/10">Reset</button>
        </>
      ) : (
        <button onClick={() => setLeft(seconds)} className="rounded-full bg-primary px-12 py-5 text-4xl font-semibold text-primary-foreground glow-gold transition hover:scale-105">
          ⏱ Start {seconds}s timer
        </button>
      )}
    </div>
  );
}

function Scoreboard({ teams, addScore, rename, resetScores, onMenu }: ReturnType<typeof useGameState> & { onMenu: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute inset-x-0 bottom-8 z-30 flex items-center justify-center gap-6" onClick={(e) => e.stopPropagation()}>
      {teams.map((t, i) => (
        <div key={i} className="flex items-center gap-4 rounded-full border-2 border-gold/50 bg-card px-6 py-2 backdrop-blur">
          <input value={t.name} onChange={(e) => rename(i, e.target.value)} onKeyDown={(e) => e.stopPropagation()}
            className="w-56 bg-transparent text-center text-3xl font-semibold text-gold outline-none" aria-label={`Team ${i + 1} name`} />
          <button onClick={() => addScore(i, -1)} className="h-12 w-12 rounded-full border border-gold/50 text-3xl text-gold hover:bg-gold/10" aria-label="Minus">−</button>
          <span className="w-20 text-center font-display text-5xl font-bold text-foreground">{t.score}</span>
          <button onClick={() => addScore(i, 1)} className="h-12 w-12 rounded-full bg-primary text-3xl text-primary-foreground hover:scale-110" aria-label="Plus">+</button>
        </div>
      ))}
      <div className="relative">
        <button onClick={() => setOpen((o) => !o)} className="h-12 w-12 rounded-full text-3xl text-muted-foreground hover:text-gold" aria-label="Options">⋯</button>
        {open && (
          <div className="absolute bottom-16 right-0 w-64 rounded-xl border border-gold/40 bg-popover p-2 text-2xl">
            <button className="w-full rounded-lg px-4 py-3 text-left hover:bg-muted" onClick={() => { onMenu(); setOpen(false); }}>Slide menu (M)</button>
            <button className="w-full rounded-lg px-4 py-3 text-left text-destructive hover:bg-muted" onClick={() => { if (confirm("Reset both scores to 0?")) resetScores(); setOpen(false); }}>Reset scores</button>
          </div>
        )}
      </div>
    </div>
  );
}

const Title = ({ children }: { children: ReactNode }) => (
  <h1 className="font-display text-gold-gradient text-[120px] font-black leading-tight">{children}</h1>
);

function SlideBody({ slide, step, teams, rename, renamePlayer }: {
  slide: Slide; step: number; teams: Team[]; rename: (i: number, n: string) => void; renamePlayer: (i: number, p: number, n: string) => void;
}) {
  switch (slide.kind) {
    case "title":
      return (
        <div className="flex flex-col items-center gap-10 text-center">
          <div className="text-6xl tracking-[0.3em] text-saffron">✦ {slide.subtitle} ✦</div>
          <h1 className="font-display text-gold-gradient text-[170px] font-black leading-[1.05]">{slide.title}</h1>
          <div className="mt-6 flex gap-16">{[0, 1, 2, 3, 4].map((i) => <motion.div key={i} animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.3 }}><Diya size={150} /></motion.div>)}</div>
        </div>
      );
    case "agenda":
      return (
        <div className="flex w-full max-w-[1500px] flex-col items-center gap-12">
          <Title>{slide.title}</Title>
          <ol className="grid grid-cols-2 gap-x-20 gap-y-7">
            {slide.items.map((it, i) => (
              <motion.li key={it} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }}
                className={`flex items-center gap-6 text-5xl font-medium ${i === slide.items.length - 1 ? "col-span-2 justify-center" : ""}`}>
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary font-display text-4xl font-bold text-primary-foreground glow-gold">{i + 1}</span>
                {it}
              </motion.li>
            ))}
          </ol>
        </div>
      );
    case "teams":
      return (
        <div className="flex items-center gap-14">
          {teams.map((t, i) => (
            <div key={i} className="contents">
              {i === 1 && <div className="font-display text-gold-gradient text-[130px] font-black">{slide.title}</div>}
              <div className="flex w-[680px] flex-col items-center gap-6 rounded-[3rem] border-4 border-gold/60 bg-card px-12 py-10 glow-gold">
                <input value={t.name} onChange={(e) => rename(i, e.target.value)} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}
                  className="w-full border-b-4 border-dashed border-gold/40 bg-transparent text-center font-display text-7xl font-bold text-gold outline-none focus:border-gold" aria-label={`Team ${i + 1} name`} />
                <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-3">
                  {t.players.map((p, k) => (
                    <li key={k}>
                      <input value={p} onChange={(e) => renamePlayer(i, k, e.target.value)} onKeyDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}
                        className="w-full rounded-xl bg-transparent px-3 py-1 text-center text-4xl outline-none focus:bg-muted" aria-label={`Team ${i + 1} player ${k + 1}`} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      );
    case "rules":
      return (
        <div className="flex flex-col items-center gap-16">
          <Title>{slide.title}</Title>
          <div className="flex gap-12">
            {slide.rules.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.15 }}
                className="flex w-[480px] flex-col items-center gap-8 rounded-[2.5rem] border-2 border-gold/50 bg-card p-12 text-center">
                <div className="emoji text-[130px]">{r.icon}</div>
                <div className="text-5xl font-medium leading-tight">{r.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      );
    case "section":
      return (
        <div className="flex flex-col items-center gap-10 text-center">
          <div className="rounded-full border-2 border-saffron px-10 py-3 text-4xl uppercase tracking-[0.3em] text-saffron">{slide.round}</div>
          <h1 className="font-display text-gold-gradient max-w-[1600px] text-[130px] font-black leading-tight">{slide.title}</h1>
          <p className="max-w-[1400px] text-6xl leading-snug">{slide.text}</p>
          <div className="flex gap-14">
            {slide.icons.map((ic, i) => (
              <motion.div key={i} className="emoji text-[120px]" animate={{ y: [0, -24, 0], rotate: [0, i % 2 ? 10 : -10, 0] }} transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.25 }}>{ic}</motion.div>
            ))}
          </div>
          {slide.timer && <Timer seconds={slide.timer} />}
        </div>
      );
    case "question":
      return (
        <div className="flex w-full max-w-[1650px] flex-col items-center gap-10 text-center">
          {slide.round && <div className="rounded-full border-2 border-saffron/70 px-8 py-2 text-3xl uppercase tracking-[0.25em] text-saffron">{slide.round}</div>}
          <div className="font-display text-6xl font-bold text-gold">{slide.heading}</div>
          <p className={`font-medium leading-snug ${slide.text.length > 140 ? "text-6xl" : "text-8xl"}`}>{slide.text}</p>
          {slide.options && (
            <div className="flex flex-wrap justify-center gap-6">
              {slide.options.map((o) => <span key={o} className="rounded-full border-2 border-gold/60 bg-card px-10 py-4 text-5xl text-gold">{o}</span>)}
            </div>
          )}
          {slide.hints && (
            <ol className="flex flex-col gap-5">
              {slide.hints.slice(0, step).map((h, i) => (
                <motion.li key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-6xl leading-tight">
                  <span className="mr-4 font-display text-gold">{i + 1}.</span>{h}
                </motion.li>
              ))}
            </ol>
          )}
          {slide.timer && <Timer seconds={slide.timer} />}
        </div>
      );
    case "emoji":
      return (
        <div className="flex flex-col items-center gap-12">
          <div className="font-display text-7xl font-bold text-saffron">{slide.heading}</div>
          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.2 }} className="emoji text-[230px]">{slide.emoji}</motion.div>
          {slide.timer && <Timer seconds={slide.timer} />}
        </div>
      );
    case "song":
      return (
        <div className="flex flex-col items-center gap-12 text-center">
          <div className="font-display text-6xl font-bold text-saffron">🎤 {slide.heading}</div>
          <p className="text-7xl">Sing a song with</p>
          <div className="font-display text-gold-gradient text-[150px] font-black leading-none">{slide.theme}</div>
          <p className="text-7xl">in it</p>
          {slide.timer && <Timer seconds={slide.timer} />}
        </div>
      );
    case "thanks": {
      const top = Math.max(...teams.map((t) => t.score));
      const tie = teams.every((t) => t.score === top);
      return (
        <div className="flex flex-col items-center gap-10 text-center">
          <h1 className="font-display text-gold-gradient text-[160px] font-black leading-none">{slide.title}</h1>
          <div className="text-7xl tracking-[0.2em] text-saffron">✦ {slide.subtitle} ✦</div>
          <div className="mt-6 flex gap-16">
            {teams.map((t, i) => {
              const win = !tie && t.score === top;
              return (
                <div key={i} className={`relative flex w-[520px] flex-col items-center gap-4 rounded-[2.5rem] border-4 p-10 ${win ? "border-gold bg-card glow-gold" : "border-gold/30 bg-card/60"}`}>
                  {win && <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} className="absolute -top-10 rounded-full bg-primary px-8 py-2 text-4xl font-bold text-primary-foreground">🏆 Winner</motion.div>}
                  <div className="text-5xl font-semibold text-gold">{t.name}</div>
                  <div className="font-display text-[140px] font-black leading-none">{t.score}</div>
                </div>
              );
            })}
          </div>
          {tie && <div className="text-5xl text-gold">It's a tie!</div>}
        </div>
      );
    }
  }
}

export function Deck() {
  const scale = useStageScale();
  const game = useGameState();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [menu, setMenu] = useState(false);
  const [step, setStep] = useState(0);
  const touch = useRef<number | null>(null);
  const slide = slides[index]!;

  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("slide"));
    if (n >= 1 && n <= slides.length) setState([n - 1, 1]);
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("slide", String(index + 1));
    window.history.replaceState(null, "", url);
    document.title = `${index + 1}/${slides.length} — ${slide.label} · Diwali Game Night`;
  }, [index, slide.label]);

  const go = useCallback((to: number) => {
    setState(([cur]) => {
      const n = Math.max(0, Math.min(slides.length - 1, to));
      return [n, n >= cur ? 1 : -1];
    });
  }, []);
  const hintCount = slide.kind === "question" ? slide.hints?.length ?? 0 : 0;
  useEffect(() => setStep(0), [index]);
  const next = useCallback(() => {
    if (step < hintCount) setStep((s) => s + 1);
    else setState(([c]) => [Math.min(slides.length - 1, c + 1), 1]);
  }, [step, hintCount]);
  const prev = useCallback(() => {
    if (step > 0) setStep((s) => s - 1);
    else setState(([c]) => [Math.max(0, c - 1), -1]);
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
      } else if (e.key.toLowerCase() === "m") setMenu((m) => !m);
      else if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const showScores = slide.kind !== "title" && slide.kind !== "thanks" && slide.kind !== "teams";
  const festive = slide.kind === "title" || slide.kind === "section" || slide.kind === "thanks";
  const groups = slides.reduce<Record<string, number[]>>((acc, s, i) => ((acc[s.group] ??= []).push(i), acc), {});

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-navy"
      onTouchStart={(e) => (touch.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next() : prev());
        touch.current = null;
      }}>
      <div className="bg-festive absolute left-1/2 top-1/2 h-[1080px] w-[1920px] overflow-hidden"
        style={{ marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}>
        <Sparkles count={45} />
        <Garland />
        <Rangoli className="-bottom-16 -left-16" />
        <Rangoli className="-bottom-16 -right-16" />
        {festive && <Fireworks key={index} intensity={slide.kind === "section" ? 0.6 : 1.4} />}

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={index} custom={dir}
            initial={{ opacity: 0, x: dir * 120 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -120 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`absolute inset-0 flex items-center justify-center px-24 pt-24 ${showScores ? "pb-36" : "pb-20"}`}>
            <SlideBody slide={slide} step={step} teams={game.teams} rename={game.rename} renamePlayer={game.renamePlayer} />
          </motion.div>
        </AnimatePresence>

        {showScores && <Scoreboard {...game} onMenu={() => setMenu(true)} />}

        <button onClick={prev} disabled={index === 0} aria-label="Previous slide" className="absolute left-6 top-1/2 z-20 -translate-y-1/2 text-6xl text-gold/30 transition hover:text-gold disabled:opacity-0">‹</button>
        <button onClick={next} disabled={index === slides.length - 1} aria-label="Next slide" className="absolute right-6 top-1/2 z-20 -translate-y-1/2 text-6xl text-gold/30 transition hover:text-gold disabled:opacity-0">›</button>

        <div className="absolute inset-x-0 bottom-0 z-20 h-2 bg-muted">
          <motion.div className="h-full bg-primary glow-gold" animate={{ width: `${((index + 1) / slides.length) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 overflow-y-auto bg-background/95 p-10 backdrop-blur" onClick={() => setMenu(false)}>
            <div className="mx-auto max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-4xl text-gold">Slides</h2>
                <button onClick={() => setMenu(false)} className="text-lg text-muted-foreground hover:text-gold">Close (Esc)</button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {Object.entries(groups).map(([g, ids]) => (
                  <div key={g} className="rounded-xl border border-gold/30 bg-card p-4">
                    <h3 className="mb-2 text-lg font-semibold uppercase tracking-wider text-saffron">{g}</h3>
                    <ul>
                      {ids.map((i) => (
                        <li key={i}>
                          <button onClick={() => { go(i); setMenu(false); }}
                            className={`w-full rounded-md px-3 py-1.5 text-left text-lg hover:bg-muted ${i === index ? "bg-primary text-primary-foreground hover:bg-primary" : ""}`}>
                            <span className="mr-3 opacity-60">{i + 1}.</span>{slides[i]!.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-muted-foreground">← → / Space to navigate · F fullscreen · M menu</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
