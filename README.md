# ⚡ Plic — Academia Diária para o Cérebro

Aplicativo web e mobile (**PWA** em **Next.js 16 + React 19 + TypeScript**) que une **neurociência prática** e **gamificação** (ofensiva diária, XP, níveis e conquistas) em treinos rápidos de 5 minutos.

Tudo unificado em um único repositório: **Landing Page (`/`) + Aplicativo Completo (`/app`) + PWA instalável** no Android, iOS e Desktop.

---

## ✨ O que já funciona

- **Landing Page (`/`)**: apresentação do produto com CTAs conectados diretamente ao app (`/app`).
- **Aplicativo Plic (`/app`)** responsivo (barra lateral no desktop e navegação inferior estilo app nativo no mobile):
  - **Trilha Diária (5 min)** com meta de 100 XP/dia e barra de progresso em tempo real.
  - **Matriz Espacial**: treino progressivo de memória visuoespacial (grades 3×3 a 5×5).
  - **Efeito Stroop**: desafio de 30 segundos para controle inibitório e foco executivo com combo.
  - **Eco Numérico**: treino de memória de trabalho com sequências crescentes e teclado touch/desktop.
  - **Técnicas de Memorização**: lições práticas de 1 minuto (*Palácio da Memória*, *Chunking*, *Repetição Espaçada* e *Recordação Ativa*).
  - **Gamificação**: ofensiva diária (🔥 streak), XP, níveis cognitivos, recordes por exercício e conquistas persistidas localmente.
- **PWA (`src/app/manifest.ts`)**: pronto para instalar na tela inicial do celular ou desktop.

---

## 🚀 Como rodar localmente

```bash
npm install
npm run dev
```

Acesse:
- Landing Page: `http://localhost:3000`
- Aplicativo Plic: `http://localhost:3000/app`

### Build de Produção

```bash
npm run build
npm run start
```
