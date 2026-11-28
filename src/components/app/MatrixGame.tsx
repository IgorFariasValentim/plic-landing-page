"use client";

import React, { useState, useEffect, useCallback } from "react";

interface MatrixGameProps {
  onFinish: (score: number, xp: number) => void;
  onExit: () => void;
}

type Phase = "intro" | "memorize" | "recall" | "result";

function pickCells(gridSize: number, count: number): number[] {
  const total = gridSize * gridSize;
  const indices = Array.from({ length: total }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count);
}

export function MatrixGame({ onFinish, onExit }: MatrixGameProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [target, setTarget] = useState<number[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [wrongCell, setWrongCell] = useState<number | null>(null);

  const gridSize = level <= 2 ? 3 : level <= 5 ? 4 : 5;
  const cellsToRemember = Math.min(2 + level, gridSize * gridSize - 2);

  const startRound = useCallback((nextLevel: number) => {
    const size = nextLevel <= 2 ? 3 : nextLevel <= 5 ? 4 : 5;
    const count = Math.min(2 + nextLevel, size * size - 2);
    setTarget(pickCells(size, count));
    setPicked([]);
    setWrongCell(null);
    setPhase("memorize");
  }, []);

  useEffect(() => {
    if (phase !== "memorize") return;
    const duration = Math.max(950, 1750 - level * 80);
    const timer = window.setTimeout(() => {
      setPhase("recall");
    }, duration);
    return () => window.clearTimeout(timer);
  }, [phase, level]);

  const handleCellClick = (index: number) => {
    if (phase !== "recall" || picked.includes(index)) return;

    if (target.includes(index)) {
      const nextPicked = [...picked, index];
      setPicked(nextPicked);

      if (nextPicked.length === target.length) {
        const gained = 20 * level;
        const nextScore = score + gained;
        setScore(nextScore);

        if (level >= 6) {
          setPhase("result");
          onFinish(nextScore, Math.max(40, Math.round(nextScore / 5)));
        } else {
          const nextLevel = level + 1;
          setLevel(nextLevel);
          window.setTimeout(() => startRound(nextLevel), 450);
        }
      }
    } else {
      setWrongCell(index);
      const nextLives = lives - 1;
      setLives(nextLives);
      if (nextLives <= 0) {
        setPhase("result");
        onFinish(score, Math.max(20, Math.round(score / 5)));
      } else {
        window.setTimeout(() => startRound(level), 650);
      }
    }
  };

  const resetAndStart = () => {
    setLevel(1);
    setLives(3);
    setScore(0);
    startRound(1);
  };

  return (
    <div className="plic-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <button type="button" className="plic-btn-ghost" onClick={onExit}>
          ← Voltar
        </button>
        <div style={{ display: "flex", gap: 10, fontSize: 13, fontWeight: 700 }}>
          <span>Nível {level}/6</span>
          <span style={{ color: "#ff6b2c" }}>{"♥".repeat(Math.max(0, lives))}</span>
          <span style={{ color: "#6e2cf4" }}>{score} pts</span>
        </div>
      </div>

      {phase === "intro" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🟪</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Matriz Espacial</h2>
          <p style={{ fontSize: 14, color: "#62647e", maxWidth: 400, margin: "0 auto 24px", lineHeight: 1.55 }}>
            Memorize quais quadrados acendem em roxo e toque exatamente nas mesmas posições quando apagarem. Treina sua memória visuoespacial.
          </p>
          <button type="button" className="plic-btn-purple" onClick={resetAndStart}>
            Iniciar treino
          </button>
        </div>
      )}

      {(phase === "memorize" || phase === "recall") && (
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: phase === "memorize" ? "#6e2cf4" : "#10122e" }}>
            {phase === "memorize"
              ? `Memorize os ${cellsToRemember} blocos...`
              : `Toque nos ${target.length - picked.length} blocos restantes`}
          </p>

          <div
            className="plic-matrix-grid"
            style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
          >
            {Array.from({ length: gridSize * gridSize }, (_, i) => {
              const isLit = phase === "memorize" && target.includes(i);
              const isCorrect = phase === "recall" && picked.includes(i);
              const isWrong = wrongCell === i;
              const cls = isLit
                ? "plic-matrix-cell lit"
                : isCorrect
                  ? "plic-matrix-cell correct"
                  : isWrong
                    ? "plic-matrix-cell wrong"
                    : "plic-matrix-cell";

              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Bloco ${i + 1}`}
                  className={cls}
                  onClick={() => handleCellClick(i)}
                />
              );
            })}
          </div>
        </div>
      )}

      {phase === "result" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 42, marginBottom: 8 }}>⚡</div>
          <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Treino concluído!</h3>
          <p style={{ fontSize: 14, color: "#62647e", marginBottom: 20 }}>
            Pontuação final: <strong style={{ color: "#10122e" }}>{score} pts</strong> · Você ganhou{" "}
            <strong style={{ color: "#6e2cf4" }}>+{Math.max(20, Math.round(score / 5))} XP</strong>
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="plic-btn-purple" onClick={resetAndStart}>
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
