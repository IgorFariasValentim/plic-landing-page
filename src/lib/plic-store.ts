export type GameId = "matrix" | "stroop" | "echo";

export interface PlicProgress {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  todayXp: number;
  todayDate: string;
  sessionsCompleted: number;
  bestScores: Record<GameId, number>;
  completedToday: GameId[];
  studiedTechniques: string[];
}

const STORAGE_KEY = "plic_progress_v1";

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(): PlicProgress {
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    todayXp: 0,
    todayDate: getTodayKey(),
    sessionsCompleted: 0,
    bestScores: {
      matrix: 0,
      stroop: 0,
      echo: 0,
    },
    completedToday: [],
    studiedTechniques: [],
  };
}

export function loadProgress(): PlicProgress {
  if (typeof window === "undefined") return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PlicProgress>;
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const isSameDay = parsed.todayDate === today;

    let streak = parsed.streak ?? 0;
    if (
      parsed.lastActiveDate &&
      parsed.lastActiveDate !== today &&
      parsed.lastActiveDate !== yesterday
    ) {
      streak = 0;
    }

    return {
      xp: parsed.xp ?? 0,
      streak,
      lastActiveDate: parsed.lastActiveDate ?? null,
      todayXp: isSameDay ? (parsed.todayXp ?? 0) : 0,
      todayDate: today,
      sessionsCompleted: parsed.sessionsCompleted ?? 0,
      bestScores: {
        matrix: parsed.bestScores?.matrix ?? 0,
        stroop: parsed.bestScores?.stroop ?? 0,
        echo: parsed.bestScores?.echo ?? 0,
      },
      completedToday: isSameDay ? (parsed.completedToday ?? []) : [],
      studiedTechniques: parsed.studiedTechniques ?? [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PlicProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function recordGameResult(
  prev: PlicProgress,
  game: GameId,
  score: number,
  earnedXp: number
): PlicProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  let nextStreak = prev.streak;
  if (prev.lastActiveDate !== today) {
    nextStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1;
  }

  const completedToday = prev.completedToday.includes(game)
    ? prev.completedToday
    : [...prev.completedToday, game];

  const next: PlicProgress = {
    ...prev,
    xp: prev.xp + earnedXp,
    streak: nextStreak,
    lastActiveDate: today,
    todayXp: prev.todayDate === today ? prev.todayXp + earnedXp : earnedXp,
    todayDate: today,
    sessionsCompleted: prev.sessionsCompleted + 1,
    bestScores: {
      ...prev.bestScores,
      [game]: Math.max(prev.bestScores[game], score),
    },
    completedToday,
  };

  saveProgress(next);
  return next;
}

export function recordTechniqueStudied(
  prev: PlicProgress,
  techniqueId: string
): PlicProgress {
  if (prev.studiedTechniques.includes(techniqueId)) return prev;
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let nextStreak = prev.streak;
  if (prev.lastActiveDate !== today) {
    nextStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1;
  }

  const next: PlicProgress = {
    ...prev,
    xp: prev.xp + 25,
    streak: nextStreak,
    lastActiveDate: today,
    todayXp: prev.todayDate === today ? prev.todayXp + 25 : 25,
    todayDate: today,
    studiedTechniques: [...prev.studiedTechniques, techniqueId],
  };

  saveProgress(next);
  return next;
}

export function getLevelInfo(xp: number) {
  const level = Math.floor(xp / 150) + 1;
  const currentLevelXp = xp % 150;
  const pct = Math.round((currentLevelXp / 150) * 100);
  const titles = [
    "Faísca Inicial",
    "Mente Atenta",
    "Foco Afiado",
    "Sinapse Rápida",
    "Arquiteto da Memória",
    "Mestre do Estalo",
  ];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  return { level, currentLevelXp, nextLevelXp: 150, pct, title };
}
