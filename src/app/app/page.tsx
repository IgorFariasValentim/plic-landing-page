"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import "@/components/app/plic-app.css";
import {
  type GameId,
  type PlicProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
  recordGameResult,
  recordFocusSession,
  reviewStudyCard,
  addStudyCards,
  deleteStudyCard,
  recordTechniqueStudied,
  getDueCards,
  getLevelInfo,
} from "@/lib/plic-store";
import { MatrixGame } from "@/components/app/MatrixGame";
import { StroopGame } from "@/components/app/StroopGame";
import { EchoGame } from "@/components/app/EchoGame";
import { RecallStudio } from "@/components/app/RecallStudio";
import { FocusTimer } from "@/components/app/FocusTimer";
import { TechniquesTab } from "@/components/app/TechniquesTab";

type TabId = "hoje" | "memoria" | "jogos" | "perfil";
type ActiveActivity = GameId | "focus" | null;

const GAMES: {
  id: GameId;
  emoji: string;
  name: string;
  skill: string;
  duration: string;
  desc: string;
}[] = [
  {
    id: "stroop",
    emoji: "🎯",
    name: "Efeito Stroop",
    skill: "Foco & Controle Inibitório",
    duration: "30 seg",
    desc: "Escolha a cor da tinta ignorando a palavra escrita.",
  },
  {
    id: "matrix",
    emoji: "🟪",
    name: "Matriz Espacial",
    skill: "Memória Visuoespacial",
    duration: "2 min",
    desc: "Reproduza padrões iluminados na grade progressiva.",
  },
  {
    id: "echo",
    emoji: "🧠",
    name: "Eco Numérico",
    skill: "Memória de Trabalho",
    duration: "2 min",
    desc: "Memorize sequências crescentes usando chunking.",
  },
];

export default function PlicAppPage() {
  const [progress, setProgress] = useState<PlicProgress>(createInitialProgress);
  const [tab, setTab] = useState<TabId>("hoje");
  const [activeActivity, setActiveActivity] = useState<ActiveActivity>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const handleGameFinish = useCallback((game: GameId, score: number, xp: number) => {
    setProgress((prev) => recordGameResult(prev, game, score, xp));
  }, []);

  const handleFocusComplete = useCallback((minutes: number) => {
    setProgress((prev) => recordFocusSession(prev, minutes));
  }, []);

  const handleCardReview = useCallback((cardId: string, rating: 1 | 2 | 3 | 4) => {
    setProgress((prev) => reviewStudyCard(prev, cardId, rating));
  }, []);

  const handleAddCards = useCallback((newCards: { deck: string; front: string; back: string }[]) => {
    setProgress((prev) => addStudyCards(prev, newCards));
  }, []);

  const handleDeleteCard = useCallback((cardId: string) => {
    setProgress((prev) => deleteStudyCard(prev, cardId));
  }, []);

  const handleTechniqueStudied = useCallback((id: string) => {
    setProgress((prev) => recordTechniqueStudied(prev, id));
  }, []);

  const handleReset = () => {
    const fresh = createInitialProgress();
    saveProgress(fresh);
    setProgress(fresh);
  };

  const dailyGoalXp = 100;
  const dailyPct = Math.min(100, Math.round((progress.todayXp / dailyGoalXp) * 100));
  const levelInfo = getLevelInfo(progress.xp);
  const dueCardsCount = getDueCards(progress.cards).length;

  const achievements = [
    {
      id: "first",
      emoji: "⚡",
      title: "Primeiro Estalo",
      desc: "Complete seu primeiro treino ou bloco de foco.",
      unlocked: progress.sessionsCompleted >= 1,
    },
    {
      id: "recall",
      emoji: "🗂️",
      title: "Memória de Longo Prazo",
      desc: "Revise 4+ cards com Repetição Espaçada (SM-2).",
      unlocked: progress.cardsReviewedTotal >= 4,
    },
    {
      id: "focus",
      emoji: "⏱️",
      title: "Foco Inabalável",
      desc: "Complete pelo menos 5 minutos de Foco Profundo.",
      unlocked: progress.focusMinutesTotal >= 5,
    },
    {
      id: "neuro",
      emoji: "📚",
      title: "Neurocientista Prático",
      desc: "Estude pelo menos 2 técnicas de memorização.",
      unlocked: progress.studiedTechniques.length >= 2,
    },
  ];

  const navItems: { id: TabId; icon: string; label: string }[] = [
    { id: "hoje", icon: "⚡", label: "Hoje" },
    { id: "memoria", icon: "🧠", label: "Memória" },
    { id: "jogos", icon: "🎮", label: "Jogos" },
    { id: "perfil", icon: "🏆", label: "Perfil" },
  ];

  return (
    <div className="plic-shell">
      <div className="plic-layout">
        {/* Desktop Sidebar */}
        <aside className="plic-sidebar">
          <Link href="/" className="plic-brand" style={{ marginBottom: 20 }}>
            <span className="plic-brand-dot">⚡</span>
            plic
          </Link>

          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`plic-nav-btn ${tab === item.id && !activeActivity ? "active" : ""}`}
              onClick={() => {
                setActiveActivity(null);
                setTab(item.id);
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--plic-border)" }}>
            <Link
              href="/"
              style={{ fontSize: 13, fontWeight: 600, color: "#62647e", textDecoration: "none" }}
            >
              ← Voltar para a landing
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="plic-main">
          <header className="plic-topbar">
            <Link href="/" className="plic-brand">
              <span className="plic-brand-dot">⚡</span>
              <span>plic</span>
            </Link>
            <div className="plic-stats-row">
              <span className="plic-pill" title="Ofensiva diária">
                🔥 <span style={{ color: "#ff6b2c" }}>{hydrated ? progress.streak : 0}</span>
              </span>
              <span className="plic-pill" title="Experiência total">
                ⚡ <span style={{ color: "#6e2cf4" }}>{hydrated ? progress.xp : 0} XP</span>
              </span>
            </div>
          </header>

          {/* Active Activity Views */}
          {activeActivity === "matrix" && (
            <MatrixGame
              onFinish={(score, xp) => handleGameFinish("matrix", score, xp)}
              onExit={() => setActiveActivity(null)}
            />
          )}
          {activeActivity === "stroop" && (
            <StroopGame
              onFinish={(score, xp) => handleGameFinish("stroop", score, xp)}
              onExit={() => setActiveActivity(null)}
            />
          )}
          {activeActivity === "echo" && (
            <EchoGame
              onFinish={(score, xp) => handleGameFinish("echo", score, xp)}
              onExit={() => setActiveActivity(null)}
            />
          )}
          {activeActivity === "focus" && (
            <FocusTimer
              onComplete={handleFocusComplete}
              onExit={() => setActiveActivity(null)}
            />
          )}

          {/* TAB: HOJE (RITUAL DO ESTALO DE 5 MINUTOS) */}
          {!activeActivity && tab === "hoje" && (
            <div>
              <section className="plic-hero-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Ritual Diário · Foco + Memória Real
                    </p>
                    <h1 style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
                      {dailyPct >= 100 ? "Meta batida hoje! 🔥" : "Dê um estalo no seu foco"}
                    </h1>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 900 }}>{dailyPct}%</div>
                    <div style={{ fontSize: 12, opacity: 0.85 }}>
                      {progress.todayXp}/{dailyGoalXp} XP
                    </div>
                  </div>
                </div>
                <div className="plic-progress-track">
                  <div className="plic-progress-fill" style={{ width: `${dailyPct}%` }} />
                </div>
              </section>

              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Seu ritual de 5 minutos</h2>
              <p style={{ fontSize: 13, color: "#62647e", marginBottom: 14 }}>
                1. Aqueça a atenção · 2. Fixe o que você estuda com Repetição Espaçada · 3. Execute um bloco de foco real.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Passo 1: Aquecimento Stroop */}
                <div
                  className="plic-card"
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 210 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 16,
                        background: progress.completedToday.includes("stroop")
                          ? "rgba(59, 239, 176, 0.2)"
                          : "rgba(110, 44, 244, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {progress.completedToday.includes("stroop") ? "✓" : "🎯"}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                        Passo 1 · Aquecimento · 30 seg
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>Efeito Stroop</div>
                      <div style={{ fontSize: 13, color: "#62647e", marginTop: 2 }}>
                        Desliga o piloto automático do celular e ativa o foco executivo.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={progress.completedToday.includes("stroop") ? "plic-btn-ghost" : "plic-btn-primary"}
                    onClick={() => setActiveActivity("stroop")}
                  >
                    {progress.completedToday.includes("stroop") ? "Refazer" : "Aquecer"}
                  </button>
                </div>

                {/* Passo 2: Memória Real (Active Recall SM-2) */}
                <div
                  className="plic-card"
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 210 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 16,
                        background: dueCardsCount === 0 ? "rgba(59, 239, 176, 0.2)" : "rgba(110, 44, 244, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {dueCardsCount === 0 ? "✓" : "🧠"}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                        Passo 2 · Memória Real (SM-2) · {dueCardsCount} pendente(s)
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>
                        Recordação Ativa dos Seus Estudos
                      </div>
                      <div style={{ fontSize: 13, color: "#62647e", marginTop: 2 }}>
                        Revise seus cards de hoje ou cole anotações de aula para gerar novos em 1 clique.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={dueCardsCount === 0 ? "plic-btn-ghost" : "plic-btn-primary"}
                    onClick={() => setTab("memoria")}
                  >
                    {dueCardsCount === 0 ? "Ver cards" : `Revisar (${dueCardsCount})`}
                  </button>
                </div>

                {/* Passo 3: Bloco de Foco Profundo */}
                <div
                  className="plic-card"
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 210 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 16,
                        background: "rgba(255, 107, 44, 0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      ⏱️
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#ff6b2c", textTransform: "uppercase" }}>
                        Passo 3 · Execução · 5 a 25 min
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>Bloco de Foco Profundo</div>
                      <div style={{ fontSize: 13, color: "#62647e", marginTop: 2 }}>
                        Aplique a mente aquecida em uma tarefa real e ganhe até +150 XP.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="plic-btn-purple"
                    onClick={() => setActiveActivity("focus")}
                  >
                    Abrir timer
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MEMÓRIA (RECALL STUDIO + TÉCNICAS) */}
          {!activeActivity && tab === "memoria" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Estúdio de Memória Real</h2>
                <p style={{ fontSize: 14, color: "#62647e", marginBottom: 14 }}>
                  Transforme o que você realmente estuda em memória de longo prazo com Repetição Espaçada (SM-2).
                </p>
                <RecallStudio
                  cards={progress.cards}
                  onReview={handleCardReview}
                  onAddCards={handleAddCards}
                  onDeleteCard={handleDeleteCard}
                />
              </div>

              <TechniquesTab
                studiedIds={progress.studiedTechniques}
                onMarkStudied={handleTechniqueStudied}
              />
            </div>
          )}

          {/* TAB: JOGOS */}
          {!activeActivity && tab === "jogos" && (
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Treinos cognitivos</h2>
              <p style={{ fontSize: 14, color: "#62647e", marginBottom: 18 }}>
                Aquecimento rápido para atenção, memória visuoespacial e memória de trabalho.
              </p>
              <div className="plic-grid-games">
                {GAMES.map((g) => (
                  <div
                    key={g.id}
                    className="plic-card"
                    style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}
                  >
                    <div>
                      <div style={{ fontSize: 32, marginBottom: 8 }}>{g.emoji}</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                        {g.skill}
                      </div>
                      <h3 style={{ fontSize: 17, fontWeight: 800, margin: "4px 0 6px" }}>{g.name}</h3>
                      <p style={{ fontSize: 13, color: "#62647e", lineHeight: 1.5 }}>{g.desc}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#10122e", marginBottom: 10 }}>
                        Recorde: {progress.bestScores[g.id]} pts
                      </p>
                      <button
                        type="button"
                        className="plic-btn-purple"
                        style={{ width: "100%" }}
                        onClick={() => setActiveActivity(g.id)}
                      >
                        Jogar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PERFIL */}
          {!activeActivity && tab === "perfil" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="plic-card">
                <p style={{ fontSize: 12, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                  Nível {levelInfo.level} · {levelInfo.title}
                </p>
                <h2 style={{ fontSize: 24, fontWeight: 800, margin: "4px 0 12px" }}>
                  {progress.xp} XP acumulados
                </h2>
                <div
                  style={{
                    width: "100%",
                    height: 10,
                    borderRadius: 99,
                    background: "#ededea",
                    overflow: "hidden",
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      width: `${levelInfo.pct}%`,
                      height: "100%",
                      background: "#6e2cf4",
                      borderRadius: 99,
                    }}
                  />
                </div>
                <p style={{ fontSize: 13, color: "#62647e", lineHeight: 1.5 }}>
                  🔥 <strong>{progress.streak}</strong> dia(s) de ofensiva · 🧠{" "}
                  <strong>{progress.cardsReviewedTotal}</strong> cards revisados · ⏱️{" "}
                  <strong>{progress.focusMinutesTotal}</strong> min de foco profundo
                </p>
              </div>

              <div className="plic-card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>Conquistas</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                  {achievements.map((a) => (
                    <div
                      key={a.id}
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: a.unlocked ? "rgba(59, 239, 176, 0.14)" : "#faf8f4",
                        border: a.unlocked ? "1px solid rgba(18, 184, 134, 0.35)" : "1px solid var(--plic-border)",
                        opacity: a.unlocked ? 1 : 0.65,
                      }}
                    >
                      <div style={{ fontSize: 22, marginBottom: 4 }}>{a.emoji}</div>
                      <div style={{ fontSize: 14, fontWeight: 800 }}>{a.title}</div>
                      <div style={{ fontSize: 12, color: "#62647e", marginTop: 2 }}>{a.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="plic-card"
                style={{
                  background: "linear-gradient(135deg, #10122e 0%, #24195c 100%)",
                  color: "#faf8f4",
                  border: "none",
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#3befb0",
                  }}
                >
                  Plic Pro · Roadmap Comercial
                </span>
                <h3 style={{ fontSize: 19, fontWeight: 800, margin: "6px 0 8px" }}>
                  Evolua seus estudos em qualquer dispositivo
                </h3>
                <ul style={{ fontSize: 13, opacity: 0.9, lineHeight: 1.7, paddingLeft: 18, margin: "0 0 12px" }}>
                  <li>Gerador de flashcards via IA direto de PDFs e aulas</li>
                  <li>Sincronização em nuvem (celular + desktop) com backup automático</li>
                  <li>Relatório semanal de retenção real e ranking entre amigos</li>
                </ul>
                <p style={{ fontSize: 12, opacity: 0.75 }}>
                  Versão gratuita já inclui todos os treinos, Repetição Espaçada SM-2 e modo PWA.
                </p>
              </div>

              <div className="plic-card">
                <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>📱 Instalar no celular ou desktop</h3>
                <p style={{ fontSize: 13, color: "#62647e", lineHeight: 1.55, marginBottom: 14 }}>
                  No Chrome/Edge clique em <strong>Instalar app</strong> na barra de endereço; no Safari (iPhone), toque em{" "}
                  <strong>Compartilhar → Adicionar à Tela de Início</strong>.
                </p>
                <button type="button" className="plic-btn-ghost" onClick={handleReset}>
                  Zerar progresso local
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="plic-bottom-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`plic-bottom-btn ${tab === item.id && !activeActivity ? "active" : ""}`}
            onClick={() => {
              setActiveActivity(null);
              setTab(item.id);
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
