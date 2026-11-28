"use client";

import React, { useState, useEffect, useCallback } from "react";

interface StroopGameProps {
  onFinish: (score: number, xp: number) => void;
  onExit: () => void;
}

const COLORS = [
  { id: "purple", label: "ROXO", hex: "#6e2cf4" },
  { id: "mint", label: "VERDE", hex: "#12b886" },
  { id: "orange", label: "LARANJA", hex: "#ff6b2c" },
  { id: "navy", label: "AZUL", hex: "#2563eb" },
] as const;

type ColorId = (typeof COLORS)[number]["id"];

interface Prompt {
  word: string;
  inkId: ColorId;
  inkHex: string;
}

function nextPrompt(): Prompt {
  const wordItem = COLORS[Math.floor(Math.random() * COLORS.length)];
  const inkItem = COLORS[Math.floor(Math.random() * COLORS.length)];
  return {
    word: wordItem.label,
    inkId: inkItem.id,
    inkHex: inkItem.hex,
  };
}

export function StroopGame({ onFinish, onExit }: StroopGameProps) {
  const [phase, setPhase] = useState<"intro" | "playing" | "result">("intro");
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [prompt, setPrompt] = useState<Prompt>(() => nextPrompt());

  const finishGame = useCallback(
    (finalScore: number) => {
      setPhase("result");
      const xp = Math.max(25, Math.round(finalScore / 6));
      onFinish(finalScore, xp);
    },
    [onFinish]
  );

  useEffect(() => {
    if (phase !== "playing") return;
    if (timeLeft <= 0) {
      finishGame(score);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, timeLeft, score, finishGame]);

  const start = () => {
    setTimeLeft(30);
    setScore(0);
    setCombo(0);
    setHits(0);
    setMisses(0);
    setPrompt(nextPrompt());
    setPhase("playing");
  };

  const handleAnswer = (colorId: ColorId) => {
    if (phase !== "playing") return;
    if (colorId === prompt.inkId) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setHits((h) => h + 1);
      setScore((s) => s + 15 + Math.min(nextCombo * 3, 24));
    } else {
      setCombo(0);
      setMisses((m) => m + 1);
    }
    setPrompt(nextPrompt());
  };

  const total = hits + misses;
  const accuracy = total > 0 ? Math.round((hits / total) * 100) : 0;

  return (
    <div className="plic-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <button type="button" className="plic-btn-ghost" onClick={onExit}>
          ← Voltar
        </button>
        <div style={{ display: "flex", gap: 12, fontSize: 13, fontWeight: 700 }}>
          <span>⏱ {timeLeft}s</span>
          <span style={{ color: "#ff6b2c" }}>x{Math.max(1, combo)}</span>
          <span style={{ color: "#6e2cf4" }}>{score} pts</span>
        </div>
      </div>

      {phase === "intro" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🎯</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Efeito Stroop</h2>
          <p style={{ fontSize: 14, color: "#62647e", maxWidth: 420, margin: "0 auto 24px", lineHeight: 1.55 }}>
            Ignore o que está escrito e clique na <strong>COR DA TINTA</strong> da palavra o mais rápido possível em 30 segundos. Treina foco executivo e controle inibitório.
          </p>
          <button type="button" className="plic-btn-purple" onClick={start}>
            Começar desafio (30s)
          </button>
        </div>
      )}

      {phase === "playing" && (
        <div style={{ textAlign: "center", padding: "12px 0" }}>
          <p style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#62647e" }}>
            Qual é a COR DA TINTA?
          </p>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: prompt.inkHex,
              margin: "24px 0 28px",
              userSelect: "none",
            }}
          >
            {prompt.word}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, maxWidth: 360, margin: "0 auto" }}>
            {COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleAnswer(c.id)}
                style={{
                  padding: "16px 12px",
                  borderRadius: 16,
                  border: "2px solid rgba(16, 18, 46, 0.08)",
                  background: "#faf8f4",
                  color: "#10122e",
                  fontSize: 15,
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: 99, background: c.hex, display: "inline-block" }} />
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === "result" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 42, marginBottom: 8 }}>🔥</div>
          <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Foco concluído!</h3>
          <p style={{ fontSize: 14, color: "#62647e", marginBottom: 20 }}>
            <strong>{score} pts</strong> · {hits} acertos ({accuracy}% de precisão) ·{" "}
            <strong style={{ color: "#6e2cf4" }}>+{Math.max(25, Math.round(score / 6))} XP</strong>
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="plic-btn-purple" onClick={start}>
              Jogar novamente
            </button>
            <button type="button" className="plic-btn-ghost" onClick={onExit}>
              Voltar para a trilha
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
