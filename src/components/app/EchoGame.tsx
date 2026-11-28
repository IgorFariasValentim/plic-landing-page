"use client";

import React, { useState, useEffect, useCallback } from "react";

interface EchoGameProps {
  onFinish: (score: number, xp: number) => void;
  onExit: () => void;
}

function generateDigits(length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += String(Math.floor(Math.random() * 10));
  }
  return out;
}

export function EchoGame({ onFinish, onExit }: EchoGameProps) {
  const [phase, setPhase] = useState<"intro" | "show" | "input" | "result">("intro");
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [sequence, setSequence] = useState("");
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const startRound = useCallback((nextRound: number) => {
    const length = 3 + nextRound;
    setSequence(generateDigits(length));
    setTyped("");
    setFeedback(null);
    setPhase("show");
  }, []);

  useEffect(() => {
    if (phase !== "show") return;
    const ms = Math.min(3400, 1200 + sequence.length * 360);
    const id = window.setTimeout(() => setPhase("input"), ms);
    return () => window.clearTimeout(id);
  }, [phase, sequence]);

  const submitAnswer = useCallback(
    (value: string) => {
      if (value === sequence) {
        const nextScore = score + sequence.length * 20;
        setScore(nextScore);
        if (round >= 5) {
          setPhase("result");
          onFinish(nextScore, Math.max(35, Math.round(nextScore / 6)));
        } else {
          setFeedback("Perfeito! Próxima sequência...");
          const nextRound = round + 1;
          setRound(nextRound);
          window.setTimeout(() => startRound(nextRound), 700);
        }
      } else {
        setPhase("result");
        onFinish(score, Math.max(20, Math.round(score / 6)));
      }
    },
    [sequence, score, round, onFinish, startRound]
  );

  const pressDigit = (d: string) => {
    if (phase !== "input" || typed.length >= sequence.length) return;
    const next = typed + d;
    setTyped(next);
    if (next.length === sequence.length) {
      submitAnswer(next);
    }
  };

  const resetAndStart = () => {
    setRound(1);
    setScore(0);
    startRound(1);
  };

  return (
    <div className="plic-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <button type="button" className="plic-btn-ghost" onClick={onExit}>
          ← Voltar
        </button>
        <div style={{ display: "flex", gap: 12, fontSize: 13, fontWeight: 700 }}>
          <span>Rodada {round}/5</span>
          <span style={{ color: "#6e2cf4" }}>{score} pts</span>
        </div>
      </div>

      {phase === "intro" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🧠</div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Eco Numérico</h2>
          <p style={{ fontSize: 14, color: "#62647e", maxWidth: 420, margin: "0 auto 24px", lineHeight: 1.55 }}>
            Use <strong>chunking</strong> (agrupar dígitos em blocos) para memorizar sequências crescentes e digitá-las logo em seguida. Treina memória de trabalho.
          </p>
          <button type="button" className="plic-btn-purple" onClick={resetAndStart}>
            Iniciar treino
          </button>
        </div>
      )}

      {phase === "show" && (
        <div style={{ textAlign: "center", padding: "32px 8px" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#6e2cf4", marginBottom: 12 }}>
            MEMORIZE A SEQUÊNCIA ({sequence.length} dígitos)
          </p>
          <div
            style={{
              fontSize: 40,
              fontWeight: 900,
              letterSpacing: "0.18em",
              color: "#10122e",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {sequence}
          </div>
        </div>
      )}

      {phase === "input" && (
        <div style={{ textAlign: "center", padding: "12px 0" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#62647e", marginBottom: 10 }}>
            {feedback ?? `Digite os ${sequence.length} dígitos`}
          </p>
          <div
            style={{
              minHeight: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              letterSpacing: "0.2em",
              background: "#faf8f4",
              borderRadius: 14,
              border: "1px solid rgba(16, 18, 46, 0.1)",
              maxWidth: 280,
              margin: "0 auto",
            }}
          >
            {typed || "••••"}
          </div>

          <div className="plic-keypad">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
              <button key={d} type="button" className="plic-key" onClick={() => pressDigit(d)}>
                {d}
              </button>
            ))}
            <button type="button" className="plic-key" style={{ fontSize: 14 }} onClick={() => setTyped("")}>
              Limpar
            </button>
            <button type="button" className="plic-key" onClick={() => pressDigit("0")}>
              0
            </button>
            <button
              type="button"
              className="plic-key"
              style={{ fontSize: 16 }}
              onClick={() => setTyped((v) => v.slice(0, -1))}
            >
              ⌫
            </button>
          </div>
        </div>
      )}

      {phase === "result" && (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 42, marginBottom: 8 }}>✨</div>
          <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Sessão finalizada!</h3>
          <p style={{ fontSize: 14, color: "#62647e", marginBottom: 8 }}>
            Sequência da última rodada: <strong style={{ color: "#10122e" }}>{sequence}</strong>
          </p>
          <p style={{ fontSize: 14, color: "#62647e", marginBottom: 20 }}>
            Pontuação: <strong style={{ color: "#10122e" }}>{score} pts</strong> ·{" "}
            <strong style={{ color: "#6e2cf4" }}>+{Math.max(20, Math.round(score / 6))} XP</strong>
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            <button type="button" className="plic-btn-purple" onClick={resetAndStart}>
              Tentar novamente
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
