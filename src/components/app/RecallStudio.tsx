"use client";

import React, { useState } from "react";
import {
  type StudyCard,
  getDueCards,
  parseNotesToCards,
} from "@/lib/plic-store";

interface RecallStudioProps {
  cards: StudyCard[];
  onReview: (cardId: string, rating: 1 | 2 | 3 | 4) => void;
  onAddCards: (newCards: { deck: string; front: string; back: string }[]) => void;
  onDeleteCard: (cardId: string) => void;
}

export function RecallStudio({
  cards,
  onReview,
  onAddCards,
  onDeleteCard,
}: RecallStudioProps) {
  const [mode, setMode] = useState<"review" | "import" | "deck">("review");
  const [revealed, setRevealed] = useState(false);

  // Import notes state
  const [deckName, setDeckName] = useState("Meus Estudos");
  const [notesText, setNotesText] = useState("");
  const [manualFront, setManualFront] = useState("");
  const [manualBack, setManualBack] = useState("");
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const dueCards = getDueCards(cards);
  const current = dueCards[0] ?? null;

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!current) return;
    setRevealed(false);
    onReview(current.id, rating);
  };

  const handleParseNotes = () => {
    const parsed = parseNotesToCards(notesText, deckName);
    if (parsed.length === 0) {
      setImportMsg(
        "Use o formato 'Termo: explicação' ou 'Pergunta? Resposta' (uma por linha)."
      );
      return;
    }
    onAddCards(parsed);
    setNotesText("");
    setImportMsg(`⚡ ${parsed.length} card(s) criados e agendados para hoje!`);
    setMode("review");
  };

  const handleAddManual = () => {
    if (!manualFront.trim() || !manualBack.trim()) return;
    onAddCards([{ deck: deckName, front: manualFront, back: manualBack }]);
    setManualFront("");
    setManualBack("");
    setImportMsg("⚡ Card adicionado à sua fila de hoje!");
    setMode("review");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Sub-navigation */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          type="button"
          className={mode === "review" ? "plic-btn-purple" : "plic-btn-ghost"}
          onClick={() => setMode("review")}
        >
          ⚡ Revisar hoje ({dueCards.length})
        </button>
        <button
          type="button"
          className={mode === "import" ? "plic-btn-purple" : "plic-btn-ghost"}
          onClick={() => {
            setImportMsg(null);
            setMode("import");
          }}
        >
          + Colar anotações / Novo card
        </button>
        <button
          type="button"
          className={mode === "deck" ? "plic-btn-purple" : "plic-btn-ghost"}
          onClick={() => setMode("deck")}
        >
          📚 Todos os cards ({cards.length})
        </button>
      </div>

      {importMsg && (
        <div
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            background: "rgba(59, 239, 176, 0.16)",
            border: "1px solid rgba(18, 184, 134, 0.35)",
            fontSize: 13,
            fontWeight: 600,
            color: "#10122e",
          }}
        >
          {importMsg}
        </div>
      )}

      {/* MODE: REVIEW */}
      {mode === "review" && (
        <div className="plic-card">
          {!current ? (
            <div style={{ textAlign: "center", padding: "28px 12px" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>
                Revisão diária concluída!
              </h3>
              <p style={{ fontSize: 14, color: "#62647e", maxWidth: 420, margin: "0 auto 18px", lineHeight: 1.55 }}>
                Todos os seus cards estão agendados pela curva de Repetição Espaçada (SM-2). Cole novas anotações de estudo para criar mais cards.
              </p>
              <button
                type="button"
                className="plic-btn-purple"
                onClick={() => setMode("import")}
              >
                + Transformar anotações em cards
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#6e2cf4",
                    background: "rgba(110, 44, 244, 0.1)",
                    padding: "4px 10px",
                    borderRadius: 99,
                  }}
                >
                  {current.deck}
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#62647e" }}>
                  Faltam {dueCards.length} hoje
                </span>
              </div>

              <div
                style={{
                  background: "#faf8f4",
                  borderRadius: 18,
                  padding: "24px 20px",
                  border: "1px solid rgba(16, 18, 46, 0.08)",
                  minHeight: 150,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p style={{ fontSize: 11, fontWeight: 700, color: "#62647e", textTransform: "uppercase", marginBottom: 8 }}>
                  Recordação ativa — tente responder mentalmente antes de virar
                </p>
                <h3 style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.4, color: "#10122e" }}>
                  {current.front}
                </h3>

                {revealed && (
                  <div
                    style={{
                      marginTop: 18,
                      paddingTop: 16,
                      borderTop: "1px dashed rgba(16, 18, 46, 0.14)",
                    }}
                  >
                    <p style={{ fontSize: 11, fontWeight: 700, color: "#12b886", textTransform: "uppercase", marginBottom: 6 }}>
                      Resposta
                    </p>
                    <p style={{ fontSize: 15, lineHeight: 1.6, color: "#10122e" }}>{current.back}</p>
                  </div>
                )}
              </div>

              <div style={{ marginTop: 16 }}>
                {!revealed ? (
                  <button
                    type="button"
                    className="plic-btn-primary"
                    style={{ width: "100%" }}
                    onClick={() => setRevealed(true)}
                  >
                    Mostrar resposta
                  </button>
                ) : (
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#62647e", textAlign: "center", marginBottom: 10 }}>
                      Como foi lembrar disso? (define a próxima revisão SM-2)
                    </p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => handleRate(1)}
                        style={{
                          padding: "12px 6px",
                          borderRadius: 12,
                          border: "none",
                          background: "rgba(255, 107, 44, 0.14)",
                          color: "#c2410c",
                          fontWeight: 800,
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        Errei
                        <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>Hoje</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRate(2)}
                        style={{
                          padding: "12px 6px",
                          borderRadius: 12,
                          border: "none",
                          background: "#ededea",
                          color: "#10122e",
                          fontWeight: 800,
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        Difícil
                        <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.7 }}>+1d</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRate(3)}
                        style={{
                          padding: "12px 6px",
                          borderRadius: 12,
                          border: "none",
                          background: "rgba(110, 44, 244, 0.12)",
                          color: "#6e2cf4",
                          fontWeight: 800,
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        Bom
                        <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>+2-6d</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRate(4)}
                        style={{
                          padding: "12px 6px",
                          borderRadius: 12,
                          border: "none",
                          background: "rgba(59, 239, 176, 0.24)",
                          color: "#0b7a58",
                          fontWeight: 800,
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        Fácil
                        <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>+4-9d</div>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE: IMPORT */}
      {mode === "import" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="plic-card">
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 4 }}>
              ⚡ Transformar anotações em cards (1 clique)
            </h3>
            <p style={{ fontSize: 13, color: "#62647e", marginBottom: 12, lineHeight: 1.5 }}>
              Cole resumos de aula, concurso ou código no formato <strong>Conceito: explicação</strong> (uma linha por card):
            </p>
            <input
              type="text"
              value={deckName}
              onChange={(e) => setDeckName(e.target.value)}
              placeholder="Nome do deck (ex.: Prova de IA, Concurso, JavaScript)"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(16, 18, 46, 0.12)",
                fontSize: 13,
                marginBottom: 10,
                background: "#faf8f4",
              }}
            />
            <textarea
              rows={5}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder={"Exemplo:\nHTTPS: Protocolo HTTP com criptografia TLS para proteger dados em trânsito.\nSQL Injection: Vulnerabilidade quando entradas do usuário são concatenadas direto na query."}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: 12,
                border: "1px solid rgba(16, 18, 46, 0.12)",
                fontSize: 13,
                lineHeight: 1.5,
                marginBottom: 12,
                background: "#faf8f4",
                resize: "vertical",
              }}
            />
            <button type="button" className="plic-btn-purple" onClick={handleParseNotes}>
              Gerar cards agora
            </button>
          </div>

          <div className="plic-card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Ou criar card individual</h3>
            <input
              type="text"
              value={manualFront}
              onChange={(e) => setManualFront(e.target.value)}
              placeholder="Pergunta ou conceito..."
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(16, 18, 46, 0.12)",
                fontSize: 13,
                marginBottom: 8,
                background: "#faf8f4",
              }}
            />
            <textarea
              rows={2}
              value={manualBack}
              onChange={(e) => setManualBack(e.target.value)}
              placeholder="Resposta curta e direta..."
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid rgba(16, 18, 46, 0.12)",
                fontSize: 13,
                marginBottom: 10,
                background: "#faf8f4",
              }}
            />
            <button type="button" className="plic-btn-primary" onClick={handleAddManual}>
              Salvar card
            </button>
          </div>
        </div>
      )}

      {/* MODE: DECK LIST */}
      {mode === "deck" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {cards.map((c) => (
            <div
              key={c.id}
              className="plic-card"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6e2cf4", textTransform: "uppercase" }}>
                  {c.deck} · próxima revisão: {c.nextReviewDate}
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, marginTop: 4 }}>{c.front}</div>
                <div style={{ fontSize: 13, color: "#62647e", marginTop: 4 }}>{c.back}</div>
              </div>
              <button
                type="button"
                className="plic-btn-ghost"
                onClick={() => onDeleteCard(c.id)}
                aria-label="Excluir card"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
