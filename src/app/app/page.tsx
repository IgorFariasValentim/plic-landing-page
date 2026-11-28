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
  recordTechniqueStudied,
  getLevelInfo,
} from "@/lib/plic-store";
import { MatrixGame } from "@/components/app/MatrixGame";
import { StroopGame } from "@/components/app/StroopGame";
import { EchoGame } from "@/components/app/EchoGame";
import { TechniquesTab } from "@/components/app/TechniquesTab";

type TabId = "treinar" | "jogos" | "tecnicas" | "perfil";

const GAMES: {
  id: GameId;
  emoji: string;
  name: string;
  skill: string;
  duration: string;
  desc: string;
}[] = [
  {
    id: "matrix",
    emoji: "🟪",
    name: "Matriz Espacial",
    skill: "Memória Visuoespacial",
    duration: "2 min",
    desc: "Reproduza padrões iluminados na grade progressiva.",
  },
  {
    id: "stroop",
    emoji: "🎯",
    name: "Efeito Stroop",
    skill: "Foco & Controle Inibitório",
    duration: "30 seg",
    desc: "Escolha a cor da tinta ignorando a palavra escrita.",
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
  const [tab, setTab] = useState<TabId>("treinar");
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const handleGameFinish = useCallback((game: GameId, score: number, xp: number) => {
    setProgress((prev) => recordGameResult(prev, game, score, xp));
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

  const achievements = [
    {
      id: "first",
      emoji: "⚡",
      title: "Primeiro Estalo",
      desc: "Complete seu primeiro treino no Plic.",
      unlocked: progress.sessionsCompleted >= 1,
    },
    {
      id: "trilha",
      emoji: "🏁",
      title: "Academia Completa",
      desc: "Conclua os 3 treinos diferentes no mesmo dia.",
      unlocked: progress.completedToday.length >= 3,
    },
    {
      id: "stroop",
      emoji: "🎯",
      title: "Foco Inabalável",
      desc: "Faça 180+ pontos no Efeito Stroop.",
      unlocked: progress.bestScores.stroop >= 180,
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
    { id: "treinar", icon: "⚡", label: "Treinar" },
    { id: "jogos", icon: "🎮", label: "Jogos" },
    { id: "tecnicas", icon: "🧠", label: "Técnicas" },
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
              className={`plic-nav-btn ${tab === item.id && !activeGame ? "active" : ""}`}
              onClick={() => {
                setActiveGame(null);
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

          {/* Active Game View */}
          {activeGame === "matrix" && (
            <MatrixGame
              onFinish={(score, xp) => handleGameFinish("matrix", score, xp)}
              onExit={() => setActiveGame(null)}
            />
          )}
          {activeGame === "stroop" && (
            <StroopGame
              onFinish={(score, xp) => handleGameFinish("stroop", score, xp)}
              onExit={() => setActiveGame(null)}
            />
          )}
          {activeGame === "echo" && (
            <EchoGame
              onFinish={(score, xp) => handleGameFinish("echo", score, xp)}
              onExit={() => setActiveGame(null)}
            />
          )}

          {/* TAB: TREINAR */}
          {!activeGame && tab === "treinar" && (
            <div>
              <section className="plic-hero-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Meta diária · 5 minutos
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

              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Trilha de hoje</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {GAMES.map((g, idx) => {
                  const done = progress.completedToday.includes(g.id);
                  return (
                    <div
                      key={g.id}
                      className="plic-card"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 14,
                        flexWrap: "wrap",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 210 }}>
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 16,
                            background: done ? "rgba(59, 239, 176, 0.2)" : "rgba(110, 44, 244, 0.1)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 22,
                            flexShrink: 0,
                          }}
                        >
                          {done ? "✓" : g.emoji}
                        </div>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                            Passo {idx + 1} · {g.skill} · {g.duration}
                          </div>
                          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{g.name}</div>
                          <div style={{ fontSize: 13, color: "#62647e", marginTop: 2 }}>{g.desc}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={done ? "plic-btn-ghost" : "plic-btn-primary"}
                        onClick={() => setActiveGame(g.id)}
                      >
                        {done ? "Treinar de novo" : "Começar"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: JOGOS */}
          {!activeGame && tab === "jogos" && (
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Treinos cognitivos</h2>
              <p style={{ fontSize: 14, color: "#62647e", marginBottom: 18 }}>
                Escolha qualquer exercício para bater seu recorde pessoal.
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
                        onClick={() => setActiveGame(g.id)}
                      >
                        Jogar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: TÉCNICAS */}
          {!activeGame && tab === "tecnicas" && (
            <TechniquesTab
              studiedIds={progress.studiedTechniques}
              onMarkStudied={handleTechniqueStudied}
            />
          )}

          {/* TAB: PERFIL */}
          {!activeGame && tab === "perfil" && (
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
                    marginBottom: 8,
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
                <p style={{ fontSize: 13, color: "#62647e" }}>
                  {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP para o Nível {levelInfo.level + 1} ·{" "}
                  {progress.sessionsCompleted} treinos concluídos · 🔥 {progress.streak} dia(s) de ofensiva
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

              <div className="plic-card">
                <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>📱 Instalar no celular ou desktop</h3>
                <p style={{ fontSize: 13, color: "#62647e", lineHeight: 1.55, marginBottom: 14 }}>
                  O Plic é um PWA (Progressive Web App): no Chrome/Edge clique em <strong>Instalar app</strong> na barra de endereço; no Safari (iPhone), toque em <strong>Compartilhar → Adicionar à Tela de Início</strong>.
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
            className={`plic-bottom-btn ${tab === item.id && !activeGame ? "active" : ""}`}
            onClick={() => {
              setActiveGame(null);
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
