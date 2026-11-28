"use client";

import React from "react";

interface TechniquesTabProps {
  studiedIds: string[];
  onMarkStudied: (id: string) => void;
}

const TECHNIQUES = [
  {
    id: "palacio",
    tag: "Memória de Longo Prazo",
    title: "Palácio da Memória (Método de Loci)",
    summary:
      "Associe cada item que precisa lembrar a um cômodo real da sua casa. O hipocampo evoluiu para lembrar lugares muito melhor do que listas abstratas.",
    step: "Prática de 1 min: escolha 5 pontos da sua sala e coloque mentalmente os 5 itens da sua próxima lista de tarefas neles.",
  },
  {
    id: "chunking",
    tag: "Memória de Trabalho",
    title: "Chunking (Agrupamento Inteligente)",
    summary:
      "A memória de trabalho segura cerca de 4 blocos por vez. Em vez de decorar 84920173, agrupe em 84-92-01-73 — a carga cognitiva cai pela metade.",
    step: "Prática de 1 min: aplique chunking agora mesmo no treino Eco Numérico na aba Jogos.",
  },
  {
    id: "spaced-repetition",
    tag: "Retenção Real",
    title: "Repetição Espaçada (Curva de Ebbinghaus)",
    summary:
      "Revisar no momento exato antes de esquecer (1 dia, 3 dias, 7 dias, 21 dias) consolida sinapses muito mais do que reler 10 vezes no mesmo dia.",
    step: "Prática de 1 min: anote 3 conceitos que aprendeu hoje e agende uma revisão rápida para amanhã.",
  },
  {
    id: "active-recall",
    tag: "Foco & Estudo",
    title: "Recordação Ativa (Active Recall)",
    summary:
      "Feche o caderno e tente explicar o assunto em voz alta ou em 3 linhas. O esforço de puxar a informação da memória é o que fortalece o caminho neural.",
    step: "Prática de 1 min: depois de ler qualquer artigo, escreva 2 frases sem olhar de volta para o texto.",
  },
];

export function TechniquesTab({ studiedIds, onMarkStudied }: TechniquesTabProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Técnicas reais de memorização</h2>
        <p style={{ fontSize: 14, color: "#62647e" }}>
          Neurociência prática em doses de 1 minuto. Marque como aplicada para ganhar +25 XP.
        </p>
      </div>

      {TECHNIQUES.map((tech) => {
        const done = studiedIds.includes(tech.id);
        return (
          <div key={tech.id} className="plic-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 8 }}>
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
                {tech.tag}
              </span>
              {done && (
                <span style={{ fontSize: 12, fontWeight: 700, color: "#12b886" }}>✓ Aplicada (+25 XP)</span>
              )}
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>{tech.title}</h3>
            <p style={{ fontSize: 14, color: "#62647e", lineHeight: 1.55, marginBottom: 10 }}>{tech.summary}</p>
            <p
              style={{
                fontSize: 13,
                background: "#faf8f4",
                borderRadius: 12,
                padding: "10px 12px",
                color: "#10122e",
                marginBottom: 14,
              }}
            >
              ⚡ {tech.step}
            </p>
            {!done && (
              <button type="button" className="plic-btn-purple" onClick={() => onMarkStudied(tech.id)}>
                Marcar como estudada (+25 XP)
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
