"use client";

import React from "react";
import { motion } from "framer-motion";
import { FAQ } from "@/components/FAQ";
import { SvgSpriteSheet } from "@/components/SvgSpriteSheet";

export default function Home() {
  return (
    <>
      <SvgSpriteSheet />

      <div
        data-framer-generated-page=""
        data-framer-hydrate-v2='{"routeId":"augiA20Il","localeId":"default","breakpoints":[{"hash":"72rtr7"}]}'
        data-framer-page-optimized-at="2026-07-09T11:52:26.663Z"
        data-framer-ssr-released-at="2026-07-09T11:01:58.605Z"
        id="main"
        suppressHydrationWarning={true}
      >
        <div
          className="framer-WM9zI framer-m3kly framer-37XKS framer-LpjFD framer-XRYw4 framer-72rtr7"
          data-framer-root=""
          style={{ minHeight: "100vh", width: "auto" } as React.CSSProperties}
          suppressHydrationWarning={true}
        >
          {/* NAVBAR */}
          <nav
            className="framer-ujz5gr"
            data-framer-name="Navbar"
            style={{
              left: "50%",
              transform: "translateX(-50%)",
              width: "min(100% - 32px, 800px)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              height: "56px",
              padding: "0 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(250, 248, 244, 0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(16, 18, 46, 0.08)",
              boxShadow: "0 4px 20px rgba(16, 18, 46, 0.04)",
              position: "fixed",
              top: "16px",
              zIndex: 999,
            } as React.CSSProperties}
          >
            <a
              className="framer-utfvlx framer-lux5qc"
              data-framer-name="Logo"
              data-framer-page-link-current="true"
              href="#"
              style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 } as React.CSSProperties}
            >
              <svg className="framer-t9b6j framer-wr5qgj" role="presentation" viewBox="0 0 24 24">
                <use href="#3408069395" />
              </svg>
              <div className="framer-dgenfn" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                <p
                  className="framer-text"
                  dir="auto"
                  style={{
                    "--font-selector": "SW50ZXItQm9sZA==",
                    "--framer-font-size": "18px",
                    "--framer-font-weight": 700,
                    "--framer-letter-spacing": "-0.02em",
                    "--framer-line-height": "1em",
                    "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                  } as React.CSSProperties}
                >
                  plic
                </p>
              </div>
            </a>

            {/* Middle links (hidden on mobile, centered on desktop) */}
            <div className="hidden sm:flex" style={{ display: "flex", gap: "24px", alignItems: "center" } as React.CSSProperties}>
              <a href="#treinos" style={{ fontSize: "14px", fontWeight: 600, color: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)", textDecoration: "none", opacity: 0.8 }} className="hover:opacity-100 transition-opacity">Treinos</a>
              <a href="#pratica" style={{ fontSize: "14px", fontWeight: 600, color: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)", textDecoration: "none", opacity: 0.8 }} className="hover:opacity-100 transition-opacity">Na prática</a>
              <a href="#faq" style={{ fontSize: "14px", fontWeight: 600, color: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)", textDecoration: "none", opacity: 0.8 }} className="hover:opacity-100 transition-opacity">Dúvidas</a>
            </div>

            <div className="framer-k3ow7y-container" style={{ margin: 0, flexShrink: 0 } as React.CSSProperties}>
              <a
                className="framer-mJpbt framer-84n2cm framer-v-84n2cm framer-kaypvo"
                data-framer-name="Navy"
                data-reset="button"
                href="#download"
                style={{
                  backgroundColor: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                  borderBottomLeftRadius: "999px",
                  borderBottomRightRadius: "999px",
                  borderTopLeftRadius: "999px",
                  borderTopRightRadius: "999px",
                  padding: "8px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                } as React.CSSProperties}
              >
                <div
                  className="framer-1f9gka"
                  data-framer-component-type="RichTextContainer"
                  style={{
                    "--extracted-r6o4lv": "#FAF8F4",
                    transform: "none",
                  } as React.CSSProperties}
                >
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--framer-font-size": "13px",
                      "--framer-font-weight": 600,
                      "--framer-line-height": "1em",
                      "--framer-text-color": "#FAF8F4",
                    } as React.CSSProperties}
                  >
                    Começar agora
                  </p>
                </div>
              </a>
            </div>
          </nav>

          {/* S1 HERO */}
          <section className="framer-18gpppf" data-framer-name="S1 Hero">
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
                marginBottom: "20px",
                zIndex: 2,
              } as React.CSSProperties}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 12px",
                  borderRadius: "100px",
                  fontSize: "13px",
                  fontWeight: 600,
                  backgroundColor: "rgba(110, 44, 244, 0.08)",
                  border: "1px solid rgba(110, 44, 244, 0.15)",
                  color: "#6e2cf4",
                }}
              >
                ⚡ feito por quem quer focar e evoluir
              </span>
            </motion.div>

            <motion.div
              className="framer-10fe2ya"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.44, 0, 0.56, 1] }}
            >
              <h1 className="framer-text framer-styles-preset-18z76yb" data-styles-preset="WgK8NiCk4" dir="auto">
                Dê um estalo no seu foco.
              </h1>
            </motion.div>
            <motion.div
              className="framer-11x1tym"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.44, 0, 0.56, 1] }}
            >
              <p className="framer-text framer-styles-preset-1jhlxst" data-styles-preset="i5KOyVYgw" dir="auto">
                Qualquer pessoa pode treinar o cérebro com o Plic.
                <br className="framer-text" />
                Neurociência real, 5 minutos por dia. Comece grátis.
              </p>
            </motion.div>
            <motion.div
              className="framer-12l5lwd"
              data-framer-name="Store Badges"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.44, 0, 0.56, 1] }}
            >
              <a className="framer-1y09dr2 framer-lux5qc" data-framer-name="App Store Badge" href="#download">
                <div className="framer-DzSTT framer-1s7rqhl"></div>
                <div className="framer-alm2k7">
                  <div className="framer-1flb07w" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "9px",
                        "--framer-line-height": "1.1em",
                        "--framer-text-color": "rgba(250,248,244,0.7)",
                      } as React.CSSProperties}
                    >
                      Download on the
                    </p>
                  </div>
                  <div className="framer-1ycq1s2" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "14px",
                        "--framer-font-weight": 600,
                        "--framer-line-height": "1.1em",
                        "--framer-text-color": "#FAF8F4",
                      } as React.CSSProperties}
                    >
                      App Store
                    </p>
                  </div>
                </div>
              </a>
              <a className="framer-1u17vaw framer-lux5qc" data-framer-name="Google Play Badge" href="#download">
                <div className="framer-DR7zB framer-na68ah"></div>
                <div className="framer-19e4x2k">
                  <div className="framer-3ph7ep" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "9px",
                        "--framer-line-height": "1.1em",
                        "--framer-text-color": "rgba(250, 248, 244, 0.7)",
                      } as React.CSSProperties}
                    >
                      Disponível no
                    </p>
                  </div>
                  <div className="framer-1gxf5gv" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "14px",
                        "--framer-font-weight": 600,
                        "--framer-line-height": "1.1em",
                        "--framer-text-color": "rgb(250, 248, 244)",
                      } as React.CSSProperties}
                    >
                      Google Play
                    </p>
                  </div>
                </div>
              </a>
            </motion.div>
          </section>

          {/* S2 PHOTO + PHONE */}
          <section className="framer-cghlgw" data-framer-name="S2 Photo + Phone">
            <div className="framer-1cu8ut1" data-framer-name="Flat-lay Photo">
              <div
                data-framer-background-image-wrapper="true"
                style={{
                  position: "absolute",
                  borderRadius: "inherit",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  left: 0,
                } as React.CSSProperties}
              >
                <img
                  alt="Mesa de estudos vista de cima com caderno de anotações, canetas e fone de ouvido"
                  decoding="async"
                  height="1867"
                  sizes="100vw"
                  src="https://framerusercontent.com/images/yZJbkG7sr8BrK2cWSTzmeIBM.jpg?width=2800&height=1867"
                  srcSet="https://framerusercontent.com/images/yZJbkG7sr8BrK2cWSTzmeIBM.jpg?scale-down-to=512&width=2800&height=1867 512w,https://framerusercontent.com/images/yZJbkG7sr8BrK2cWSTzmeIBM.jpg?scale-down-to=1024&width=2800&height=1867 1024w,https://framerusercontent.com/images/yZJbkG7sr8BrK2cWSTzmeIBM.jpg?scale-down-to=2048&width=2800&height=1867 2048w,https://framerusercontent.com/images/yZJbkG7sr8BrK2cWSTzmeIBM.jpg?width=2800&height=1867 2800w"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    objectPosition: "center",
                    objectFit: "cover",
                  } as React.CSSProperties}
                  width="2800"
                />
              </div>
              <div className="framer-yaeu64" data-framer-name="Purple Tint"></div>
            </div>
            <div className="framer-rb6uk6" data-framer-name="Phone Wrap">
              <motion.div
                className="framer-809b2n"
                data-border="true"
                data-framer-name="iPhone Mockup"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.44, 0, 0.56, 1] }}
              >
                <div className="framer-121zkpl">
                  <div className="framer-l15jmj" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItQm9sZA==",
                        "--framer-font-size": "18px",
                        "--framer-font-weight": 700,
                        "--framer-letter-spacing": "-0.02em",
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      Em destaque
                    </p>
                  </div>
                  <div className="framer-1p6oc0q" data-framer-name="Streak" style={{ opacity: 1, transform: "none" } as React.CSSProperties}>
                    <svg className="framer-eS8Hy framer-ym7lm9" role="presentation" viewBox="0 0 24 24">
                      <use href="#2878881455" />
                    </svg>
                    <div className="framer-1shshsz" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItQm9sZA==",
                          "--framer-font-open-type-features": "'tnum' on",
                          "--framer-font-size": "15px",
                          "--framer-font-weight": 700,
                          "--framer-line-height": "1em",
                          "--framer-text-color": "var(--token-f5129768-e35b-4550-9fa0-e39590d3e111)",
                        } as React.CSSProperties}
                      >
                        12
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-86mthc" data-framer-name="Treino do dia">
                  <div className="framer-f382gl" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "10px",
                        "--framer-font-weight": 600,
                        "--framer-letter-spacing": "0.08em",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "rgba(250,248,244,0.7)",
                      } as React.CSSProperties}
                    >
                      TREINO DO DIA
                    </p>
                  </div>
                  <div className="framer-1s7n43q" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItQm9sZA==",
                        "--framer-font-size": "17px",
                        "--framer-font-weight": 700,
                        "--framer-text-color": "#FAF8F4",
                      } as React.CSSProperties}
                    >
                      Circuito de Foco
                    </p>
                  </div>
                  <div className="framer-59v03k" data-framer-name="Progress Track">
                    <div className="framer-12dr497" data-framer-name="Progress Fill"></div>
                  </div>
                  <div className="framer-1b2rltm" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "11px",
                        "--framer-line-height": "1.3em",
                        "--framer-text-color": "rgba(250,248,244,0.75)",
                      } as React.CSSProperties}
                    >
                      4 de 5 exercícios · 3 min restantes
                    </p>
                  </div>
                </div>
                <div className="framer-tlyvpd" data-framer-name="Training List">
                  <div className="framer-1e03fzs">
                    <div className="framer-1wv4umg">
                      <svg className="framer-WeVEd framer-1puvz9q" role="presentation" viewBox="0 0 24 24">
                        <use href="#3039211863" />
                      </svg>
                    </div>
                    <div className="framer-oeiv8d" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1.3em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Aquecimento — Foco Ativo
                      </p>
                    </div>
                  </div>
                  <div className="framer-1m6wdi8">
                    <div className="framer-1wke0g3">
                      <svg className="framer-gtpAO framer-1toriqu" role="presentation" viewBox="0 0 24 24">
                        <use href="#425173927" />
                      </svg>
                    </div>
                    <div className="framer-dfud02" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1.3em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Palácio da Memória
                      </p>
                    </div>
                  </div>
                  <div className="framer-j562we">
                    <div className="framer-1pyudur">
                      <svg className="framer-t9b6j framer-1u7f3ro" role="presentation" viewBox="0 0 24 24">
                        <use href="#3408069395" />
                      </svg>
                    </div>
                    <div className="framer-o77qk3" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1.3em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Desafio de Agilidade
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* S3 MASONRY */}
          <section className="framer-1tgq586" data-framer-name="S3 Masonry">
            <motion.div
              className="framer-1mmwjmy"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            >
              <h2 className="framer-text framer-styles-preset-bbd0w0" data-styles-preset="N3BaEwLgf" dir="auto">
                Joguinho ou neurociência?
                <br className="framer-text" />
                Os dois.
              </h2>
            </motion.div>
            <motion.div
              className="framer-1dgc52u"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            >
              <p className="framer-text framer-styles-preset-1jhlxst" data-styles-preset="i5KOyVYgw" dir="auto">
                Treinos de memória, foco e raciocínio disfarçados de jogo. Escolha o que quer afiar hoje.
              </p>
            </motion.div>
            <motion.div
              className="framer-hjdrv4-container"
            >
              <a
                className="framer-mJpbt framer-84n2cm framer-v-84n2cm framer-kaypvo"
                data-framer-name="Mint"
                data-reset="button"
                href="#download"
                style={{
                  backgroundColor: "var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)",
                  borderBottomLeftRadius: "999px",
                  borderBottomRightRadius: "999px",
                  borderTopLeftRadius: "999px",
                  borderTopRightRadius: "999px",
                } as React.CSSProperties}
              >
                <div
                  className="framer-1f9gka"
                  data-framer-component-type="RichTextContainer"
                  style={{
                    "--extracted-r6o4lv": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                    transform: "none",
                  } as React.CSSProperties}
                >
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--framer-font-size": "14px",
                      "--framer-font-weight": 600,
                      "--framer-line-height": "1em",
                      "--framer-text-color":
                        "var(--extracted-r6o4lv, var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe))",
                    } as React.CSSProperties}
                  >
                    Baixe o app
                  </p>
                </div>
              </a>
            </motion.div>

            {/* MASONRY GRID */}
            <motion.div
              className="framer-6ucwwp"
              data-framer-name="Masonry Grid"
              style={{ gridTemplateColumns: "repeat(4, 1fr)" } as React.CSSProperties}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.44, 0, 0.56, 1] }}
            >
              {/* COL 1 */}
              <motion.div
                style={{ display: "flex", flexDirection: "column", rowGap: "16px", width: "100%" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="framer-svq47o" data-framer-name="Tile Photo Café">
                  <div
                    data-framer-background-image-wrapper="true"
                    style={{
                      position: "absolute",
                      borderRadius: "inherit",
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    } as React.CSSProperties}
                  >
                    <img
                      alt="Jovem concentrada usando o celular em um café"
                      decoding="async"
                      height="900"
                      loading="lazy"
                      sizes="max((min(100vw - 48px, 1140px) - 48px) / 4, 50px)"
                      src="https://framerusercontent.com/images/9STFaG47oxOuXZ5YAHr0ZPxta6U.jpg?width=600&height=900"
                      srcSet="https://framerusercontent.com/images/9STFaG47oxOuXZ5YAHr0ZPxta6U.jpg?width=600&height=900 600w"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        borderRadius: "inherit",
                        objectPosition: "center",
                        objectFit: "cover",
                      } as React.CSSProperties}
                      width="600"
                    />
                  </div>
                  <div className="framer-er94ku">
                    <div className="framer-1afdal4" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "11px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Resistência à Distração
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-1s5vwjb" data-framer-name="Tile Photo Café">
                  <div
                    data-framer-background-image-wrapper="true"
                    style={{
                      position: "absolute",
                      borderRadius: "inherit",
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    } as React.CSSProperties}
                  >
                    <img
                      alt="Jovem treinando o cérebro no celular durante o trajeto de metrô"
                      decoding="async"
                      height="900"
                      loading="lazy"
                      sizes="max((min(100vw - 48px, 1140px) - 48px) / 4, 50px)"
                      src="https://framerusercontent.com/images/MOC5xoXnq7xZIwhaWPvUjP5PfE.jpg?width=600&height=900"
                      srcSet="https://framerusercontent.com/images/MOC5xoXnq7xZIwhaWPvUjP5PfE.jpg?width=600&height=900 600w"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        borderRadius: "inherit",
                        objectPosition: "center",
                        objectFit: "cover",
                      } as React.CSSProperties}
                      width="600"
                    />
                  </div>
                  <div className="framer-pj4g34">
                    <div className="framer-64ks19" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "11px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Memória de Curto Prazo
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-pncj72" data-framer-name="Tile Stat">
                  <div className="framer-1rdyh3j" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItRXh0cmFCb2xk",
                        "--framer-font-open-type-features": "'tnum' on",
                        "--framer-font-size": "36px",
                        "--framer-font-weight": 800,
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "var(--token-ee0cceab-cd64-4bc3-90ec-a3cdaea7cd98)",
                      } as React.CSSProperties}
                    >
                      5 min
                    </p>
                  </div>
                  <div className="framer-pylp47" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "13px",
                        "--framer-line-height": "1.4em",
                        "--framer-text-color": "var(--token-334e1e06-3ea0-427c-87cc-dc4cdfea6c2c)",
                      } as React.CSSProperties}
                    >
                      por dia. É só isso que o seu cérebro pede.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* COL 2 */}
              <motion.div
                style={{ display: "flex", flexDirection: "column", rowGap: "16px", width: "100%" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="framer-kjo64a" data-framer-name="Tile Streak">
                  <svg className="framer-eS8Hy framer-tnxlkl" role="presentation" viewBox="0 0 24 24">
                    <use href="#2878881455" />
                  </svg>
                  <div className="framer-1265bbb" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItRXh0cmFCb2xk",
                        "--framer-font-open-type-features": "'tnum' on",
                        "--framer-font-size": "24px",
                        "--framer-font-weight": 800,
                        "--framer-letter-spacing": "-0.02em",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      30 dias
                    </p>
                  </div>
                  <div className="framer-15zjalu" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "12px",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "var(--token-334e1e06-3ea0-427c-87cc-dc4cdfea6c2c)",
                      } as React.CSSProperties}
                    >
                      sua maior ofensiva
                    </p>
                  </div>
                </div>
                <div className="framer-1but7ly" data-framer-name="Tile Palácio">
                  <div className="framer-1veaia7" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItQm9sZA==",
                        "--framer-font-size": "14px",
                        "--framer-font-weight": 700,
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      Palácio da Memória
                    </p>
                  </div>
                  <div className="framer-6sci0u">
                    <div className="framer-edeh14"></div>
                    <div className="framer-zfoo79"></div>
                    <div className="framer-hmdsi4"></div>
                    <div className="framer-m9733m"></div>
                    <div className="framer-17bs9ve"></div>
                    <div className="framer-iqd37w"></div>
                    <div className="framer-ghrdh"></div>
                    <div className="framer-1snds96"></div>
                  </div>
                </div>
                <div className="framer-1y4d2dm" data-framer-name="Tile Photo Café">
                  <div
                    data-framer-background-image-wrapper="true"
                    style={{
                      position: "absolute",
                      borderRadius: "inherit",
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                    } as React.CSSProperties}
                  >
                    <img
                      alt="Homem com fones de ouvido usando o app em um café"
                      decoding="async"
                      height="800"
                      loading="lazy"
                      sizes="max((min(100vw - 48px, 1140px) - 48px) / 4, 50px)"
                      src="https://framerusercontent.com/images/NuNqydoOUyw7X66n6nOsVBDiA.jpg?width=600&height=800"
                      srcSet="https://framerusercontent.com/images/NuNqydoOUyw7X66n6nOsVBDiA.jpg?width=600&height=800 600w"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        borderRadius: "inherit",
                        objectPosition: "center",
                        objectFit: "cover",
                      } as React.CSSProperties}
                      width="600"
                    />
                  </div>
                  <div className="framer-81vlel">
                    <div className="framer-19smj0o" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "11px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Raciocínio Lógico
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* COL 3 */}
              <motion.div
                style={{ display: "flex", flexDirection: "column", rowGap: "16px", width: "100%" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="framer-15uxd4n" data-framer-name="Tile Liga">
                  <div className="framer-1fo9ed5" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItQm9sZA==",
                        "--framer-font-size": "14px",
                        "--framer-font-weight": 700,
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      Liga Semanal
                    </p>
                  </div>
                  <div className="framer-w2hdun">
                    <div className="framer-1y2vjqk">
                      <div className="framer-1o6vd7e" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                        <p
                          className="framer-text"
                          dir="auto"
                          style={{
                            "--font-selector": "SW50ZXItQm9sZA==",
                            "--framer-font-size": "12px",
                            "--framer-font-weight": 700,
                            "--framer-line-height": "1em",
                            "--framer-text-color": "#FAF8F4",
                          } as React.CSSProperties}
                        >
                          M
                        </p>
                      </div>
                    </div>
                    <div className="framer-7bh6b" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItTWVkaXVt",
                          "--framer-font-open-type-features": "'tnum' on",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 500,
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Marina · 980 pts
                      </p>
                    </div>
                  </div>
                  <div className="framer-62bdxb">
                    <div className="framer-elvg2s">
                      <div className="framer-1dgbfo4" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                        <p
                          className="framer-text"
                          dir="auto"
                          style={{
                            "--font-selector": "SW50ZXItQm9sZA==",
                            "--framer-font-size": "12px",
                            "--framer-font-weight": 700,
                            "--framer-line-height": "1em",
                            "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                          } as React.CSSProperties}
                        >
                          J
                        </p>
                      </div>
                    </div>
                    <div className="framer-102aghy" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItTWVkaXVt",
                          "--framer-font-open-type-features": "'tnum' on",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 500,
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        João · 940 pts
                      </p>
                    </div>
                  </div>
                  <div className="framer-1jcywe3">
                    <div className="framer-k7cugd">
                      <div className="framer-11u24wl" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                        <p
                          className="framer-text"
                          dir="auto"
                          style={{
                            "--font-selector": "SW50ZXItQm9sZA==",
                            "--framer-font-size": "12px",
                            "--framer-font-weight": 700,
                            "--framer-line-height": "1em",
                            "--framer-text-color": "rgb(250, 248, 244)",
                          } as React.CSSProperties}
                        >
                          A
                        </p>
                      </div>
                    </div>
                    <div className="framer-psi6pu" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItTWVkaXVt",
                          "--framer-font-open-type-features": "'tnum' on",
                          "--framer-font-size": "12px",
                          "--framer-font-weight": 500,
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Ana · 890 pts
                      </p>
                    </div>
                  </div>
                </div>
                <div className="framer-1oe69to" data-framer-name="Tile Flashcard">
                  <div className="framer-mfxuhq" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "10px",
                        "--framer-font-weight": 600,
                        "--framer-letter-spacing": "0.08em",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "rgba(16,18,46,0.6)",
                      } as React.CSSProperties}
                    >
                      REPETIÇÃO ESPAÇADA
                    </p>
                  </div>
                  <div className="framer-ms7u4y" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "15px",
                        "--framer-font-weight": 600,
                        "--framer-line-height": "1.4em",
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      O que você revisou ontem volta hoje — na hora exata de fixar.
                    </p>
                  </div>
                </div>
                <div className="framer-1ru4jyv" data-framer-name="Tile Quote">
                  <div className="framer-1gk24xh" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-weight": 600,
                        "--framer-line-height": "1.4em",
                        "--framer-text-color": "#FAF8F4",
                      } as React.CSSProperties}
                    >
                      “Virou o meu café da manhã mental.”
                    </p>
                  </div>
                  <div className="framer-hd16cx" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--framer-font-size": "12px",
                        "--framer-line-height": "1em",
                        "--framer-text-color": "rgba(250,248,244,0.6)",
                      } as React.CSSProperties}
                    >
                      Pedro, concurseiro
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* COL 4 */}
              <motion.div
                style={{ display: "flex", flexDirection: "column", rowGap: "16px", width: "100%" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="framer-kh2wng" data-framer-name="Tile Atenção">
                  <div className="framer-1l93ca2" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--framer-font-size": "13px",
                        "--framer-font-weight": 600,
                        "--framer-text-color": "#FAF8F4",
                      } as React.CSSProperties}
                    >
                      Toque só nos círculos
                    </p>
                  </div>
                  <div className="framer-g0m8mx">
                    <div className="framer-lxog6y"></div>
                    <div className="framer-udz2c"></div>
                    <div className="framer-1oq2lzd"></div>
                    <div className="framer-twgiuw"></div>
                    <div className="framer-1kkinej"></div>
                    <div className="framer-49dnut"></div>
                  </div>
                </div>
                <div className="framer-18lurin" data-framer-name="Tile Árvore">
                  <div className="framer-1osun43" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                    <p
                      className="framer-text"
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItQm9sZA==",
                        "--framer-font-size": "14px",
                        "--framer-font-weight": 700,
                        "--framer-text-alignment": "left",
                        "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                      } as React.CSSProperties}
                    >
                      Árvore de Habilidades
                    </p>
                  </div>
                  <div className="framer-1571zmt">
                    <svg className="framer-gtpAO framer-1v088su" role="presentation" viewBox="0 0 24 24">
                      <use href="#425173927" />
                    </svg>
                  </div>
                  <div className="framer-1kfrdlo"></div>
                  <div className="framer-3buyt8">
                    <svg className="framer-WeVEd framer-1xynack" role="presentation" viewBox="0 0 24 24">
                      <use href="#3039211863" />
                    </svg>
                  </div>
                  <div className="framer-1hqotna"></div>
                  <div className="framer-wws9w0">
                    <svg className="framer-Hh3YM framer-a5rnyu" role="presentation" viewBox="0 0 24 24">
                      <use href="#3932649364" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </section>

          {/* S4 NA PRATICA */}
          <section className="framer-160eyxf" data-framer-name="S4 Na Prática">
            <motion.div
              className="framer-1fy0ser"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            >
              <h2 className="framer-text framer-styles-preset-bbd0w0" data-styles-preset="N3BaEwLgf" dir="auto">
                O Plic na prática
              </h2>
            </motion.div>
            <motion.div
              className="framer-1m9lkc0"
              data-framer-component-type="RichTextContainer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
            >
              <p className="framer-text framer-styles-preset-1jhlxst" data-styles-preset="i5KOyVYgw" dir="auto">
                Veja o que muda na rotina de quem treina todo dia. Concursos, provas, trabalho — foco é skill.
              </p>
            </motion.div>
            <motion.div
              className="framer-3yjyvc-container"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            >
              <a
                className="framer-mJpbt framer-84n2cm framer-v-84n2cm framer-kaypvo"
                data-framer-name="Mint"
                data-reset="button"
                href="#download"
                style={{
                  backgroundColor: "var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)",
                  borderBottomLeftRadius: "999px",
                  borderBottomRightRadius: "999px",
                  borderTopLeftRadius: "999px",
                  borderTopRightRadius: "999px",
                } as React.CSSProperties}
              >
                <div
                  className="framer-1f9gka"
                  data-framer-component-type="RichTextContainer"
                  style={{
                    "--extracted-r6o4lv": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                    transform: "none",
                  } as React.CSSProperties}
                >
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--framer-font-size": "14px",
                      "--framer-font-weight": 600,
                      "--framer-line-height": "1em",
                      "--framer-text-color":
                        "var(--extracted-r6o4lv, var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe))",
                    } as React.CSSProperties}
                  >
                    Baixe o app
                  </p>
                </div>
              </a>
            </motion.div>

            <div className="framer-1mccq1w" data-framer-name="Floating Cards">
              {/* Card 1 */}
              <motion.div
                className="framer-1dhf2a9"
                data-framer-name="Card Memorização"
                style={{
                  willChange: "transform",
                  opacity: 1,
                } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -4 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100, damping: 15 }}
              >
                <svg className="framer-gtpAO framer-10rozjp" role="presentation" viewBox="0 0 24 24">
                  <use href="#425173927" />
                </svg>
                <div className="framer-vtzwqz" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItRXh0cmFCb2xk",
                      "--framer-font-open-type-features": "'tnum' on",
                      "--framer-font-size": "22px",
                      "--framer-font-weight": 800,
                      "--framer-letter-spacing": "-0.02em",
                      "--framer-line-height": "1.1em",
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                    } as React.CSSProperties}
                  >
                    15 itens memorizados
                  </p>
                </div>
                <div className="framer-1wekl7d" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--framer-font-size": "13px",
                      "--framer-line-height": "1.3em",
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "var(--token-334e1e06-3ea0-427c-87cc-dc4cdfea6c2c)",
                    } as React.CSSProperties}
                  >
                    em 4 minutos de treino
                  </p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                className="framer-okesiw"
                data-framer-name="Card Evolução"
                style={{
                  willChange: "transform",
                  opacity: 1,
                } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 100, damping: 15 }}
              >
                <div className="framer-174u9y8" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--framer-font-size": "14px",
                      "--framer-font-weight": 600,
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "#FAF8F4",
                    } as React.CSSProperties}
                  >
                    Evolução semanal
                  </p>
                </div>
                <div className="framer-uugfzx" data-framer-name="Chart Bars">
                  <div className="framer-gbt6xw"></div>
                  <div className="framer-1dsurcd"></div>
                  <div className="framer-gesawg"></div>
                  <div className="framer-1qs1dn9"></div>
                  <div className="framer-1v10wyv"></div>
                  <div className="framer-2jl99d"></div>
                </div>
                <svg className="framer-EdYMh framer-8fladm" role="presentation" viewBox="0 0 24 24">
                  <use href="#78245683" />
                </svg>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                className="framer-1rxl0nl"
                data-framer-name="Card Liga Diamante"
                style={{
                  willChange: "transform",
                  opacity: 1,
                } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 100, damping: 15 }}
              >
                <svg className="framer-Hh3YM framer-r7oqj4" role="presentation" viewBox="0 0 24 24">
                  <use href="#3932649364" />
                </svg>
                <div className="framer-14fmus1" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItRXh0cmFCb2xk",
                      "--framer-font-size": "20px",
                      "--framer-font-weight": 800,
                      "--framer-letter-spacing": "-0.02em",
                      "--framer-line-height": "1.1em",
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                    } as React.CSSProperties}
                  >
                    Liga Diamante
                  </p>
                </div>
                <div className="framer-1spg8oa" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--framer-font-size": "13px",
                      "--framer-line-height": "1.3em",
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "var(--token-334e1e06-3ea0-427c-87cc-dc4cdfea6c2c)",
                    } as React.CSSProperties}
                  >
                    top 5% dos treinadores
                  </p>
                </div>
              </motion.div>

              {/* Orbs */}
              {/* Orb Roxa */}
              <motion.div
                className="framer-j7eu2c"
                style={{
                  willChange: "transform",
                  background: "none",
                } as React.CSSProperties}
                initial={{ x: -250, y: 150, scale: 0.1, opacity: 0 }}
                whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 60,
                  damping: 12,
                  mass: 1.1,
                  delay: 0.15,
                }}
              >
                <motion.div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    background: "radial-gradient(50% 50% at 35% 30%, #9d6bff 0%, #6e2cf4 70%)",
                    cursor: "pointer",
                    boxShadow: "0 10px 25px rgba(110, 44, 244, 0.3)",
                  }}
                  animate={{
                    y: [0, -12, 0],
                  }}
                  transition={{
                    y: {
                      repeat: Infinity,
                      duration: 4,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{
                    scale: 1.15,
                    filter: "brightness(1.1)",
                    boxShadow: "0 15px 30px rgba(110, 44, 244, 0.5)",
                  }}
                />
              </motion.div>

              {/* Orb Menta */}
              <motion.div
                className="framer-1q61jxw"
                style={{
                  willChange: "transform",
                  background: "none",
                } as React.CSSProperties}
                initial={{ x: 30, y: 250, scale: 0.1, opacity: 0 }}
                whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 70,
                  damping: 10,
                  mass: 0.8,
                  delay: 0.3,
                }}
              >
                <motion.div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    background: "radial-gradient(50% 50% at 35% 30%, #8ff7d4 0%, #3befb0 70%)",
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(59, 239, 176, 0.3)",
                  }}
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    y: {
                      repeat: Infinity,
                      duration: 3.5,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{
                    scale: 1.15,
                    filter: "brightness(1.1)",
                    boxShadow: "0 12px 25px rgba(59, 239, 176, 0.5)",
                  }}
                />
              </motion.div>

              {/* Orb Roxa Pequena */}
              <motion.div
                className="framer-8z1s0g"
                style={{
                  willChange: "transform",
                  background: "none",
                } as React.CSSProperties}
                initial={{ x: 250, y: 150, scale: 0.1, opacity: 0 }}
                whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 12,
                  mass: 1,
                  delay: 0.45,
                }}
              >
                <motion.div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    background: "radial-gradient(50% 50% at 35% 30%, #9d6bff 0%, #6e2cf4 70%)",
                    cursor: "pointer",
                    boxShadow: "0 6px 15px rgba(110, 44, 244, 0.25)",
                  }}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    y: {
                      repeat: Infinity,
                      duration: 4.5,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={{
                    scale: 1.15,
                    filter: "brightness(1.1)",
                    boxShadow: "0 10px 20px rgba(110, 44, 244, 0.45)",
                  }}
                />
              </motion.div>
            </div>
          </section>

          {/* S5 BLOCO ROXO */}
          <section className="framer-mkb7g6" data-framer-name="S5 Bloco Roxo">
            <div className="framer-1xbqxgm">
              <motion.div
                className="framer-1zhmb8"
                data-framer-component-type="RichTextContainer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              >
                <h2
                  className="framer-text framer-styles-preset-hs9tex"
                  data-styles-preset="yt62Ha1Su"
                  dir="auto"
                  style={{ "--framer-text-color": "#FAF8F4" } as React.CSSProperties}
                >
                  Treine brincando
                </h2>
              </motion.div>
              <div className="framer-1g5ol7s">
                <motion.div
                  className="framer-15wnb5r"
                  data-framer-component-type="RichTextContainer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
                >
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--framer-font-size": "15px",
                      "--framer-line-height": "1.5em",
                      "--framer-text-alignment": "left",
                      "--framer-text-color": "rgba(250,248,244,0.8)",
                    } as React.CSSProperties}
                  >
                    Jogue, erre, repita.
                    <br className="framer-text" />
                    A ciência mostra: o cérebro aprende melhor quando se diverte.
                  </p>
                </motion.div>
                <motion.div
                  className="framer-1k9qis7-container"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                >
                  <a
                    className="framer-mJpbt framer-84n2cm framer-v-84n2cm framer-kaypvo"
                    data-framer-name="Mint"
                    data-reset="button"
                    href="#download"
                    style={{
                      backgroundColor: "var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)",
                      borderBottomLeftRadius: "999px",
                      borderBottomRightRadius: "999px",
                      borderTopLeftRadius: "999px",
                      borderTopRightRadius: "999px",
                    } as React.CSSProperties}
                  >
                    <div
                      className="framer-1f9gka"
                      data-framer-component-type="RichTextContainer"
                      style={{
                        "--extracted-r6o4lv": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        transform: "none",
                      } as React.CSSProperties}
                    >
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "14px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1em",
                          "--framer-text-color":
                            "var(--extracted-r6o4lv, var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe))",
                        } as React.CSSProperties}
                      >
                        Baixe o app
                      </p>
                    </div>
                  </a>
                </motion.div>
              </div>
            </div>
            <motion.div
              className="framer-1nqjj3u"
              data-framer-name="Vídeo"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, type: "spring", stiffness: 80, damping: 15, delay: 0.2 }}
            >
              <div
                data-framer-background-image-wrapper="true"
                style={{
                  position: "absolute",
                  borderRadius: "inherit",
                  top: 0,
                  right: 0,
                  bottom: 0,
                  left: 0,
                } as React.CSSProperties}
              >
                <img
                  alt="Mãos segurando o celular com o Plic aberto em luz quente"
                  decoding="async"
                  height="1467"
                  loading="lazy"
                  sizes="100vw"
                  src="https://framerusercontent.com/images/QH1cvvI7LBVshwDHFwGsfiUUQMg.jpg?width=2200&height=1467"
                  srcSet="https://framerusercontent.com/images/QH1cvvI7LBVshwDHFwGsfiUUQMg.jpg?scale-down-to=512&width=2200&height=1467 512w,https://framerusercontent.com/images/QH1cvvI7LBVshwDHFwGsfiUUQMg.jpg?scale-down-to=1024&width=2200&height=1467 1024w,https://framerusercontent.com/images/QH1cvvI7LBVshwDHFwGsfiUUQMg.jpg?scale-down-to=2048&width=2200&height=1467 2048w,https://framerusercontent.com/images/QH1cvvI7LBVshwDHFwGsfiUUQMg.jpg?width=2200&height=1467 2200w"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    objectPosition: "center",
                    objectFit: "cover",
                  } as React.CSSProperties}
                  width="2200"
                />
              </div>
              <div className="framer-4vg0ss" data-framer-name="Play Button">
                <svg className="framer-cp93Q framer-5w1sha" role="presentation" viewBox="0 0 24 24">
                  <use href="#408949868" />
                </svg>
              </div>
            </motion.div>
          </section>

          {/* S6 FAQ */}
          <FAQ />

          {/* S7 MEGA CTA */}
          <section
            className="framer-1vzk6aq"
            data-framer-name="S7 Mega CTA"
            id="download"
            style={{
              paddingBottom: "64px",
              backgroundColor: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
            } as React.CSSProperties}
          >
            <div
              className="framer-1lbabb5"
              style={{
                maxWidth: "100%",
                paddingLeft: "5%",
                paddingRight: "5%",
                gap: "40px",
              } as React.CSSProperties}
            >
              <div className="framer-8fj9js">
                <motion.div
                  className="framer-1lluw6d"
                  data-framer-component-type="RichTextContainer"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                >
                  <h2
                    className="framer-text framer-styles-preset-hs9tex"
                    data-styles-preset="yt62Ha1Su"
                    dir="auto"
                    style={{
                      color: "#FAF8F4",
                    } as React.CSSProperties}
                  >
                    Comece a treinar hoje.
                    <br className="framer-text" />
                    <span style={{ color: "var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)" }}>
                      Veja até onde seu foco chega.
                    </span>
                  </h2>
                </motion.div>

                {/* Informações úteis - Micro benefícios */}
                <motion.div
                  style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px", marginBottom: "20px" }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#FAF8F4",
                      backgroundColor: "rgba(250, 248, 244, 0.08)",
                      border: "1px solid rgba(250, 248, 244, 0.12)",
                      padding: "6px 12px",
                      borderRadius: "100px",
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                    </svg>
                    <span>Treinos de 5 min</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#FAF8F4",
                      backgroundColor: "rgba(250, 248, 244, 0.08)",
                      border: "1px solid rgba(250, 248, 244, 0.12)",
                      padding: "6px 12px",
                      borderRadius: "100px",
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2z"/>
                      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2z"/>
                    </svg>
                    <span>Neurociência aplicada</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#FAF8F4",
                      backgroundColor: "rgba(250, 248, 244, 0.08)",
                      border: "1px solid rgba(250, 248, 244, 0.12)",
                      padding: "6px 12px",
                      borderRadius: "100px",
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      <path d="m9 11 2 2 4-4"/>
                    </svg>
                    <span>100% sem anúncios</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#FAF8F4",
                      backgroundColor: "rgba(250, 248, 244, 0.08)",
                      border: "1px solid rgba(250, 248, 244, 0.12)",
                      padding: "6px 12px",
                      borderRadius: "100px",
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                      <line x1="12" y1="18" x2="12.01" y2="18"/>
                    </svg>
                    <span>iOS & Android</span>
                  </div>
                </motion.div>

                <motion.div
                  className="framer-17s6etj-container"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                >
                  <a
                    className="framer-mJpbt framer-84n2cm framer-v-1qjoq8k framer-kaypvo"
                    data-framer-name="Navy"
                    data-reset="button"
                    href="#download"
                    style={{
                      backgroundColor: "var(--token-d83de2d7-fb34-4d7b-ae99-a8764e9c0184)",
                      borderBottomLeftRadius: "999px",
                      borderBottomRightRadius: "999px",
                      borderTopLeftRadius: "999px",
                      borderTopRightRadius: "999px",
                    } as React.CSSProperties}
                  >
                    <div
                      className="framer-1f9gka"
                      data-framer-component-type="RichTextContainer"
                      style={{
                        "--extracted-r6o4lv": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        transform: "none",
                      } as React.CSSProperties}
                    >
                      <p
                        className="framer-text"
                        dir="auto"
                        style={{
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-size": "14px",
                          "--framer-font-weight": 600,
                          "--framer-line-height": "1em",
                          "--framer-text-color": "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
                        } as React.CSSProperties}
                      >
                        Baixe o app
                      </p>
                    </div>
                  </a>
                </motion.div>
              </div>
              <motion.div
                className="framer-10f654o"
                data-framer-name="QR Code"
                style={{ marginLeft: "auto", color: "#FAF8F4" } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", stiffness: 80, damping: 12, delay: 0.35 }}
              >
                <svg
                  className="framer-6X4Mm framer-oy323j"
                  role="presentation"
                  viewBox="0 0 24 24"
                  style={{
                    width: "120px",
                    height: "120px",
                    "--1m973uw": "#FAF8F4",
                    "--js9iwy": "1.5",
                    stroke: "#FAF8F4",
                    fill: "none",
                    display: "block",
                  } as React.CSSProperties}
                >
                  <use href="#4255951704" />
                </svg>
                <div className="framer-13xa6d" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                  <p
                    className="framer-text"
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItTWVkaXVt",
                      "--framer-font-size": "12px",
                      "--framer-font-weight": 500,
                      "--framer-line-height": "1em",
                      "--framer-text-color": "#FAF8F4",
                    } as React.CSSProperties}
                  >
                    aponte a câmera
                  </p>
                </div>
              </motion.div>
            </div>
            <motion.div
              className="framer-bejy53"
              data-framer-name="Wordmark Wrap"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.44, 0, 0.56, 1] }}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                pointerEvents: "none",
                userSelect: "none",
                position: "absolute",
                bottom: "0",
                left: "50%",
                transform: "translateX(-50%)",
                height: "auto",
                overflow: "visible",
              } as React.CSSProperties}
            >
              <span
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 800,
                  fontSize: "clamp(80px, 20vw, 280px)",
                  letterSpacing: "-0.05em",
                  lineHeight: "0.8",
                  color: "#FAF8F4",
                  opacity: 0.08,
                  textAlign: "center",
                  display: "block",
                  width: "100%",
                } as React.CSSProperties}
              >
                plic
              </span>
            </motion.div>
          </section>

          {/* FOOTER */}
          <footer
            className="framer-1039rek"
            data-border="true"
            data-framer-name="Footer"
            style={{
              backgroundColor: "var(--token-11b30af8-ab90-4da4-b47d-93634e8a5bbe)",
              borderTop: "1px solid rgba(250, 248, 244, 0.08)",
            } as React.CSSProperties}
          >
            <div className="framer-169g8kc">
              <svg
                className="framer-gFLMO framer-hkl5hd"
                role="presentation"
                viewBox="0 0 24 24"
                style={{ fill: "rgba(250, 248, 244, 0.8)" } as React.CSSProperties}
              >
                <use href="#3984941335" />
              </svg>
              <div className="framer-iwn0zi" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
                <p
                  className="framer-text"
                  dir="auto"
                  style={{
                    "--font-selector": "SW50ZXItTWVkaXVt",
                    "--framer-font-size": "12px",
                    "--framer-font-weight": 500,
                    "--framer-line-height": "1.4em",
                    "--framer-text-alignment": "left",
                    "--framer-text-color": "rgba(250, 248, 244, 0.7)",
                  } as React.CSSProperties}
                >
                  Brasil | Português ▾ · © 2026 Plic · Termos de serviço · Política de privacidade
                </p>
              </div>
            </div>
            <div className="framer-1ntukab" data-framer-component-type="RichTextContainer" style={{ transform: "none" }}>
              <p
                className="framer-text"
                dir="auto"
                style={{
                  "--font-selector": "SW50ZXItTWVkaXVt",
                  "--framer-font-size": "12px",
                  "--framer-font-weight": 500,
                  "--framer-line-height": "1.4em",
                  "--framer-text-color": "rgba(250, 248, 244, 0.7)",
                } as React.CSSProperties}
              >
                feito para quem quer treinar a mente, blindar o foco e evoluir
              </p>
            </div>
          </footer>
        </div>
        <div id="overlay"></div>
      </div>
    </>
  );
}
