"use client";

import React, { useState } from "react";

const FAQ_ITEMS = [
  {
    id: "bopytu",
    question: "Quanto custa?",
    answer: "O Plic é freemium: você treina de graça todos os dias, sem assinatura caríssima como os concorrentes."
  },
  {
    id: "q5pd81",
    question: "O Plic aumenta meu QI?",
    answer: "Não prometemos mágica. Treinamos técnicas reais de memorização e foco, com base em neurociência."
  },
  {
    id: "n7xjdq",
    question: "Quanto tempo por dia?",
    answer: "5 minutos: aquecimento, treino real e desafio de agilidade. Cabe em qualquer rotina."
  },
  {
    id: "zqzu2t",
    question: "O que acontece se eu faltar um dia?",
    answer: "Você perde sua ofensiva (o foguinho apaga) — e é exatamente isso que te faz voltar."
  },
  {
    id: "7pd1yk",
    question: "Funciona para concursos?",
    answer: "Sim. Palácio da Memória e repetição espaçada aplicados ao seu edital."
  }
];

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="framer-3lzwv1" data-framer-name="S6 FAQ" id="faq">
      <div className="framer-1mcf517">
        <div className="framer-o4eubo" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
          <h2 className="framer-text" dir="auto" style={{
            "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
            "--framer-font-size": "24px",
            "--framer-font-weight": "600",
            "--framer-letter-spacing": "-0.01em",
            "--framer-line-height": "1.3em",
            "--framer-text-alignment": "left",
            "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)"
          } as React.CSSProperties}>
            Dúvidas? Nós respondemos.
          </h2>
        </div>
      </div>
      <div className="framer-14t3itf" data-framer-name="Accordion">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className={`framer-${item.id}-container`}>
              <div
                className={`framer-6Qwwl ${isOpen ? "framer-9zrifd" : "framer-1mi8ux8"}`}
                data-border="true"
                data-framer-name={isOpen ? "Open" : "Closed"}
                onClick={() => toggleItem(item.id)}
                style={{
                  "--border-bottom-width": "1px",
                  "--border-color": "var(--token-f122b085-181c-4c73-8771-49c5937fb357)",
                  "--border-left-width": "0px",
                  "--border-right-width": "0px",
                  "--border-style": "solid",
                  "--border-top-width": "0px",
                  backgroundColor: "var(--token-ea1743a3-4195-43cd-a188-5015df1cb9e5)",
                  width: "100%",
                  cursor: "pointer"
                } as React.CSSProperties}
              >
                <div className="framer-18nvb16" data-highlight="true" tabIndex={0}>
                  <div className="framer-1dqskt6" data-framer-component-type="RichTextContainer" style={{ "--extracted-r6o4lv": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)", transform: "none" } as React.CSSProperties}>
                    <p className="framer-text" dir="auto" style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--framer-font-size": "17px",
                      "--framer-font-weight": "600",
                      "--framer-line-height": "1.3em",
                      "--framer-text-color": "var(--extracted-r6o4lv, var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe))"
                    } as React.CSSProperties}>
                      {item.question}
                    </p>
                  </div>
                  <svg
                    className="framer-K11hZ framer-1csdtrj"
                    role="presentation"
                    viewBox="0 0 24 24"
                    style={{
                      "--1m973uw": "rgb(16, 18, 46)",
                      "--js9iwy": "2",
                      transform: isOpen ? "rotate(45deg)" : "none",
                      transition: "transform 0.3s ease"
                    } as React.CSSProperties}
                  >
                    <use href="#3356954461" />
                  </svg>
                </div>
                {isOpen && (
                  <div className="framer-14mepd framer-9zrifd" style={{ width: "100%" }}>
                    <div className="framer-fek0t8" data-framer-component-type="RichTextContainer" style={{ "--extracted-r6o4lv": "var(--token-788b7762-b13c-4df8-8bc7-709de2b060d4)", transform: "none" } as React.CSSProperties}>
                      <p className="framer-text" style={{
                        "--font-selector": "SW50ZXItTWVkaXVt",
                        "--framer-font-size": "15px",
                        "--framer-font-weight": "500",
                        "--framer-line-height": "1.5em",
                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-788b7762-b13c-4df8-8bc7-709de2b060d4))"
                      } as React.CSSProperties}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
