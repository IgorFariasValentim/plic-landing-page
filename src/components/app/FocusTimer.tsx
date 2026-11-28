"use client";

import React, { useState, useEffect } from "react";

interface FocusTimerProps {
  onComplete: (minutes: number) => void;
  onExit: () => void;
}

const PRESETS = [
  { minutes: 5, label: "5 min · Estalo rápido" },
  { minutes: 15, label: "15 min · Sprint" },
  { minutes: 25, label: "25 min · Pomodoro" },
];

export function FocusTimer({ onComplete, onExit }: FocusTimerProps) {
  const [selectedMinutes, setSelectedMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [taskLabel, setTaskLabel] = useState("");

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      setDone(true);
      onComplete(selectedMinutes);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, secondsLeft, selectedMinutes, onComplete]);

  const choosePreset = (mins: number) => {
    setRunning(false);
    setDone(false);
    setSelectedMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const totalSec = selectedMinutes * 60;
  const pct = Math.round(((totalSec - secondsLeft) / totalSec) * 100);

  return (
    <div className="plic-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <button type="button" className="plic-btn-ghost" onClick={onExit}>
          ← Voltar
        </button>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#6e2cf4" }}>
          +{Math.max(25, selectedMinutes * 6)} XP ao concluir
        </span>
      </div>

      {done ? (
        <div style={{ textAlign: "center", padding: "24px 8px" }}>
          <div style={{ fontSize: 42, marginBottom: 8 }}>🔥</div>
          <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
            Bloco de {selectedMinutes} min concluído!
          </h3>
          <p style={{ fontSize: 14, color: "#62647e", marginBottom: 20 }}>
            Você treinou atenção sustentada real e ganhou{" "}
            <strong style={{ color: "#6e2cf4" }}>+{Math.max(25, selectedMinutes * 6)} XP</strong>.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
            <button type="button" className="plic-btn-purple" onClick={() => choosePreset(selectedMinutes)}>
              Novo bloco
            </button>
            <button type="button" className="plic-btn-ghost" onClick={onExit}>
              Voltar
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 21, fontWeight: 800, marginBottom: 4 }}>Bloco de Foco Profundo</h2>
          <p style={{ fontSize: 13, color: "#62647e", marginBottom: 16 }}>
            Defina uma única tarefa, silencie notificações e vá até o fim.
          </p>

          <input
            type="text"
            value={taskLabel}
            onChange={(e) => setTaskLabel(e.target.value)}
            placeholder="No que você vai focar agora? (ex.: Ler capítulo 3)"
            style={{
              width: "100%",
              maxWidth: 420,
              padding: "10px 14px",
              borderRadius: 12,
              border: "1px solid rgba(16, 18, 46, 0.12)",
              background: "#faf8f4",
              fontSize: 13,
              marginBottom: 16,
            }}
          />

          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
            {PRESETS.map((p) => (
              <button
                key={p.minutes}
                type="button"
                className={selectedMinutes === p.minutes ? "plic-btn-purple" : "plic-btn-ghost"}
                onClick={() => choosePreset(p.minutes)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              fontVariantNumeric: "tabular-nums",
              color: "#10122e",
              margin: "12px 0",
            }}
          >
            {mm}:{ss}
          </div>

          <div
            style={{
              maxWidth: 320,
              height: 8,
              borderRadius: 99,
              background: "#ededea",
              margin: "0 auto 22px",
              overflow: "hidden",
            }}
          >
            <div style={{ width: `${pct}%`, height: "100%", background: "#3befb0", transition: "width 0.3s linear" }} />
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
            <button
              type="button"
              className="plic-btn-primary"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? "Pausar" : secondsLeft < totalSec ? "Continuar" : "Iniciar foco"}
            </button>
            {secondsLeft < totalSec && (
              <button type="button" className="plic-btn-ghost" onClick={() => choosePreset(selectedMinutes)}>
                Reiniciar
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
