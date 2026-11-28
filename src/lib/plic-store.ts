export type GameId = "matrix" | "stroop" | "echo";

export interface StudyCard {
  id: string;
  deck: string;
  front: string;
  back: string;
  intervalDays: number;
  easeFactor: number;
  reps: number;
  nextReviewDate: string; // YYYY-MM-DD
}

export interface PlicProgress {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  todayXp: number;
  todayDate: string;
  sessionsCompleted: number;
  focusMinutesTotal: number;
  cardsReviewedTotal: number;
  bestScores: Record<GameId, number>;
  completedToday: GameId[];
  studiedTechniques: string[];
  cards: StudyCard[];
}

const STORAGE_KEY = "plic_progress_v2";

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysKey(days: number): string {
  const now = new Date();
  now.setDate(now.getDate() + days);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  return addDaysKey(-1);
}

export function createStarterCards(): StudyCard[] {
  const today = getTodayKey();
  return [
    {
      id: "starter-1",
      deck: "Neurociência do Foco",
      front: "Por que Recordação Ativa (Active Recall) fixa muito mais do que reler?",
      back: "Porque o esforço de puxar a resposta da memória sem olhar fortalece as sinapses — reler cria apenas ilusão de familiaridade.",
      intervalDays: 0,
      easeFactor: 2.5,
      reps: 0,
      nextReviewDate: today,
    },
    {
      id: "starter-2",
      deck: "Neurociência do Foco",
      front: "Quantos blocos de informação a memória de trabalho segura ao mesmo tempo?",
      back: "Em média cerca de 4 blocos (chunks). Agrupar informações em padrões (chunking) multiplica o que você consegue reter.",
      intervalDays: 0,
      easeFactor: 2.5,
      reps: 0,
      nextReviewDate: today,
    },
    {
      id: "starter-3",
      deck: "Neurociência do Foco",
      front: "Qual é a lógica da Repetição Espaçada (Curva de Ebbinghaus)?",
      back: "Revisar exatamente quando você está quase esquecendo (1d → 3d → 7d → 21d) transfere o conteúdo para a memória de longo prazo.",
      intervalDays: 0,
      easeFactor: 2.5,
      reps: 0,
      nextReviewDate: today,
    },
    {
      id: "starter-4",
      deck: "Neurociência do Foco",
      front: "O que o Efeito Stroop treina no córtex pré-frontal?",
      back: "Controle inibitório: a capacidade de frear um impulso automático (ler a palavra) para manter a atenção no objetivo real (a cor).",
      intervalDays: 0,
      easeFactor: 2.5,
      reps: 0,
      nextReviewDate: today,
    },
  ];
}

export function createInitialProgress(): PlicProgress {
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    todayXp: 0,
    todayDate: getTodayKey(),
    sessionsCompleted: 0,
    focusMinutesTotal: 0,
    cardsReviewedTotal: 0,
    bestScores: {
      matrix: 0,
      stroop: 0,
      echo: 0,
    },
    completedToday: [],
    studiedTechniques: [],
    cards: createStarterCards(),
  };
}

export function loadProgress(): PlicProgress {
  if (typeof window === "undefined") return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem("plic_progress_v1");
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
      focusMinutesTotal: parsed.focusMinutesTotal ?? 0,
      cardsReviewedTotal: parsed.cardsReviewedTotal ?? 0,
      bestScores: {
        matrix: parsed.bestScores?.matrix ?? 0,
        stroop: parsed.bestScores?.stroop ?? 0,
        echo: parsed.bestScores?.echo ?? 0,
      },
      completedToday: isSameDay ? (parsed.completedToday ?? []) : [],
      studiedTechniques: parsed.studiedTechniques ?? [],
      cards: parsed.cards && parsed.cards.length > 0 ? parsed.cards : createStarterCards(),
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

function touchDaily(prev: PlicProgress, earnedXp: number): Pick<PlicProgress, "xp" | "streak" | "lastActiveDate" | "todayXp" | "todayDate"> {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let nextStreak = prev.streak;
  if (prev.lastActiveDate !== today) {
    nextStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1;
  }
  return {
    xp: prev.xp + earnedXp,
    streak: nextStreak,
    lastActiveDate: today,
    todayXp: prev.todayDate === today ? prev.todayXp + earnedXp : earnedXp,
    todayDate: today,
  };
}

export function recordGameResult(
  prev: PlicProgress,
  game: GameId,
  score: number,
  earnedXp: number
): PlicProgress {
  const completedToday = prev.completedToday.includes(game)
    ? prev.completedToday
    : [...prev.completedToday, game];

  const next: PlicProgress = {
    ...prev,
    ...touchDaily(prev, earnedXp),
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

export function recordFocusSession(prev: PlicProgress, minutes: number): PlicProgress {
  const earnedXp = Math.max(25, minutes * 6);
  const next: PlicProgress = {
    ...prev,
    ...touchDaily(prev, earnedXp),
    sessionsCompleted: prev.sessionsCompleted + 1,
    focusMinutesTotal: prev.focusMinutesTotal + minutes,
  };
  saveProgress(next);
  return next;
}

/** Simplified SM-2 Spaced Repetition rating: 1=Errei, 2=Difícil, 3=Bom, 4=Fácil */
export function reviewStudyCard(
  prev: PlicProgress,
  cardId: string,
  rating: 1 | 2 | 3 | 4
): PlicProgress {
  const updatedCards = prev.cards.map((card) => {
    if (card.id !== cardId) return card;
    let reps = card.reps;
    let intervalDays = card.intervalDays;
    let easeFactor = card.easeFactor;

    if (rating === 1) {
      reps = 0;
      intervalDays = 0;
      easeFactor = Math.max(1.3, easeFactor - 0.2);
    } else {
      reps += 1;
      if (reps === 1) {
        intervalDays = rating === 2 ? 1 : rating === 3 ? 2 : 4;
      } else if (reps === 2) {
        intervalDays = rating === 2 ? 3 : rating === 3 ? 6 : 9;
      } else {
        const mult = rating === 2 ? 1.2 : rating === 3 ? easeFactor : easeFactor * 1.3;
        intervalDays = Math.max(1, Math.round(intervalDays * mult));
      }
      easeFactor = Math.max(
        1.3,
        easeFactor + (rating === 4 ? 0.15 : rating === 2 ? -0.15 : 0)
      );
    }

    return {
      ...card,
      reps,
      intervalDays,
      easeFactor,
      nextReviewDate: addDaysKey(intervalDays),
    };
  });

  const earnedXp = rating === 1 ? 5 : 15;
  const next: PlicProgress = {
    ...prev,
    ...touchDaily(prev, earnedXp),
    cardsReviewedTotal: prev.cardsReviewedTotal + 1,
    cards: updatedCards,
  };
  saveProgress(next);
  return next;
}

export function addStudyCards(
  prev: PlicProgress,
  newCards: { deck: string; front: string; back: string }[]
): PlicProgress {
  const today = getTodayKey();
  const created: StudyCard[] = newCards.map((c, idx) => ({
    id: `card-${Date.now()}-${idx}`,
    deck: c.deck.trim() || "Meus Estudos",
    front: c.front.trim(),
    back: c.back.trim(),
    intervalDays: 0,
    easeFactor: 2.5,
    reps: 0,
    nextReviewDate: today,
  }));

  const next: PlicProgress = {
    ...prev,
    cards: [...created, ...prev.cards],
  };
  saveProgress(next);
  return next;
}

export function deleteStudyCard(prev: PlicProgress, cardId: string): PlicProgress {
  const next: PlicProgress = {
    ...prev,
    cards: prev.cards.filter((c) => c.id !== cardId),
  };
  saveProgress(next);
  return next;
}

export function parseNotesToCards(
  rawText: string,
  deckName: string
): { deck: string; front: string; back: string }[] {
  const lines = rawText
    .split("\n")
    .map((l) => l.replace(/^[-•*]\s*/, "").trim())
    .filter((l) => l.length >= 6);

  const out: { deck: string; front: string; back: string }[] = [];

  for (const line of lines) {
    const sepMatch = line.match(/^(.+?)\s*(?::|—|–|->|=>)\s*(.+)$/);
    if (sepMatch && sepMatch[1].length >= 2 && sepMatch[2].length >= 3) {
      out.push({
        deck: deckName,
        front: sepMatch[1].endsWith("?") ? sepMatch[1] : `O que é ${sepMatch[1]}?`,
        back: sepMatch[2],
      });
      continue;
    }

    const qMatch = line.match(/^(.+\?)\s+(.+)$/);
    if (qMatch) {
      out.push({
        deck: deckName,
        front: qMatch[1],
        back: qMatch[2],
      });
    }
  }

  return out;
}

export function recordTechniqueStudied(
  prev: PlicProgress,
  techniqueId: string
): PlicProgress {
  if (prev.studiedTechniques.includes(techniqueId)) return prev;
  const next: PlicProgress = {
    ...prev,
    ...touchDaily(prev, 25),
    studiedTechniques: [...prev.studiedTechniques, techniqueId],
  };
  saveProgress(next);
  return next;
}

export function getDueCards(cards: StudyCard[]): StudyCard[] {
  const today = getTodayKey();
  return cards.filter((c) => c.nextReviewDate <= today);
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
