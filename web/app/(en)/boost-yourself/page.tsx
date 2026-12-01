"use client";

import React, { useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { Timeline } from "@/components/ui/timeline";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { VESSEL_TEAL, VESSEL_CORAL } from "./vessel-data";

type Flavor = "serum" | "glow";

const BUBBLE_IMG =
  "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/bubble.png";
const BLUEBERRY =
  "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/blueberry.glb";
const CHERRY =
  "https://api.getlayers.ai/storage/v1/object/public/public/assets/soda-14ff8a788d/whole_cherry.glb";
const SERUM_IMG =
  "https://tavalabs.app/assets/serum-bottle-white.webp";
const GLOW_IMG = "https://tavalabs.app/assets/peptide-moisturizer-pink.jpg";

const BUBBLES = [
  { left: "4%", size: 30, delay: "0s", dur: "12s" },
  { left: "11%", size: 16, delay: "2.5s", dur: "10s" },
  { left: "19%", size: 38, delay: "5s", dur: "14s" },
  { left: "28%", size: 14, delay: "1.2s", dur: "9s" },
  { left: "37%", size: 24, delay: "7s", dur: "12s" },
  { left: "46%", size: 12, delay: "3.4s", dur: "10s" },
  { left: "55%", size: 32, delay: "0.8s", dur: "13s" },
  { left: "63%", size: 15, delay: "6.1s", dur: "9s" },
  { left: "71%", size: 26, delay: "2.2s", dur: "11s" },
  { left: "79%", size: 13, delay: "8s", dur: "10s" },
  { left: "87%", size: 34, delay: "4.4s", dur: "14s" },
  { left: "94%", size: 18, delay: "1.7s", dur: "11s" },
];

const COPY: Record<
  Flavor,
  {
    badge: string;
    descLines: string[];
    sideOutline: string;
    sideSolid: string;
    kicker: string;
    sub: string;
    cards: { title: string; body: string }[];
    steps: { title: string; body: string }[];
    statSize: string;
    lampHeadTop: string;
    lampHeadBottom: string;
    lampSub: string;
  }
> = {
  serum: {
    badge: "Research Series 001 · Tava Laboratories",
    descLines: [
      "Fresh from the Tava laboratory.",
      "One glowing vessel of PDRN Brightening Serum,",
      "brewed for brighter, smoother skin.",
      "Two minutes, morning and night. Apply, and look alive.",
    ],
    sideOutline: "Look",
    sideSolid: "Alive",
    kicker: "Formula File 001 / Tava Laboratories",
    sub: "PDRN Brightening Serum. What is inside the vessel, and what each part does.",
    cards: [
      {
        title: "PDRN",
        body: "The headline active. Supports brighter, more even looking skin.",
      },
      {
        title: "Acetyl Hexapeptide-8",
        body: "A peptide that helps skin look smoother and firmer.",
      },
      {
        title: "Sodium Hyaluronate",
        body: "Holds water in the skin for a hydrated, plump look.",
      },
      {
        title: "Panthenol",
        body: "Calms and softens while the actives work.",
      },
    ],
    steps: [
      { title: "Cleanse", body: "Start with clean, dry skin." },
      { title: "Apply", body: "Two to three drops over the face and neck." },
      { title: "Seal", body: "Follow with moisturizer. Morning and night." },
    ],
    statSize: "30 ml",
    lampHeadTop: "Look",
    lampHeadBottom: "alive.",
    lampSub: "PDRN Brightening Serum · $49 · Net Wt. 1 fl oz (30ml)",
  },
  glow: {
    badge: "Research Series 002 · Tava Laboratories",
    descLines: [
      "Fresh from the Tava laboratory.",
      "One glowing vessel of Peptide Moisturizer,",
      "brewed for deep daily moisture and softer, calmer skin.",
      "Two minutes, morning and night. Apply, and stay luminous.",
    ],
    sideOutline: "Stay",
    sideSolid: "Luminous",
    kicker: "Formula File 002 / Tava Laboratories",
    sub: "Peptide Moisturizer. What is inside the vessel, and what each part does.",
    cards: [
      {
        title: "Peptide Complex",
        body: "Signals skin to look firmer and smoother over time.",
      },
      {
        title: "Ceramide Blend",
        body: "Supports the moisture barrier so water stays in.",
      },
      {
        title: "Squalane",
        body: "A weightless oil that softens without the grease.",
      },
      {
        title: "Panthenol",
        body: "Calms and softens while the barrier rebuilds.",
      },
    ],
    steps: [
      {
        title: "Prep",
        body: "Clean skin first. Serum goes on before this step if you use one.",
      },
      {
        title: "Apply",
        body: "A pea sized amount over the face and neck.",
      },
      {
        title: "Repeat",
        body: "Morning and night, every day. Consistency is the active ingredient.",
      },
    ],
    statSize: "50 ml",
    lampHeadTop: "Stay",
    lampHeadBottom: "luminous.",
    lampSub: "Peptide Moisturizer · $27.99 · Net Wt. 1.7 fl oz (50ml)",
  },
};

const DISPLAY = "'Outfit','Manrope',sans-serif";
const BODY = "'Manrope','Inter',sans-serif";

export default function BoostYourselfPage() {
  const [flavor, setFlavor] = useState<Flavor>("serum");
  const copy = COPY[flavor];
  const isGlow = flavor === "glow";
  const vessel = isGlow ? VESSEL_CORAL : VESSEL_TEAL;
  const fruit = isGlow ? CHERRY : BLUEBERRY;
  const accentText = isGlow ? "text-orange-300" : "text-sky-300";
  const lampFilter = isGlow ? "hue-rotate(175deg)" : "none";
  const lampCounter = isGlow ? "hue-rotate(-175deg)" : "none";

  const addButton = (
    <button className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[15px] font-semibold text-slate-950 shadow-[0_10px_36px_rgba(0,0,0,0.4)] transition hover:bg-slate-100">
      Add to routine
      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffb700] text-lg font-bold text-slate-950">
        +
      </span>
    </button>
  );

  const productCard = (
    f: Flavor,
    img: string,
    name: string,
    tag: string,
    price: string
  ) => (
    <button
      key={f}
      onClick={() => setFlavor(f)}
      className={`flex w-full items-center gap-4 rounded-[26px] border p-3 text-left backdrop-blur-md transition duration-300 ${
        flavor === f
          ? "border-[#ffb700] bg-white/10"
          : "border-white/15 bg-white/5 hover:border-white/40"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img}
        alt={name}
        className="h-28 w-24 shrink-0 rounded-2xl object-cover"
      />
      <span>
        <span className="block text-[17px] font-semibold leading-snug text-white">
          {name}
        </span>
        <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffb700]">
          {tag}
        </span>
        <span className="mt-0.5 block text-[15px] text-white/75">{price}</span>
      </span>
    </button>
  );

  return (
    <div
      className="min-h-screen text-white"
      style={{
        fontFamily: BODY,
        background: isGlow
          ? "linear-gradient(180deg,#33140d 0%,#22100c 55%,#120806 100%)"
          : "linear-gradient(180deg,#062a3f 0%,#041824 55%,#030d14 100%)",
      }}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;700;800&family=Outfit:wght@500;700;800;900&display=swap"
        rel="stylesheet"
      />
      <Script
        type="module"
        strategy="afterInteractive"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
      />
      <style>{`
        .boost-bubble { animation-name: boostRise; animation-timing-function: linear; animation-iteration-count: infinite; will-change: transform, opacity; }
        @keyframes boostRise { 0% { transform: translateY(0); opacity: 0; } 8% { opacity: .75; } 92% { opacity: .55; } 100% { transform: translateY(-112vh); opacity: 0; } }
        .boost-float { animation: boostFloat 7s ease-in-out infinite; }
        @keyframes boostFloat { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-16px) rotate(4deg); } }
        .boost-vessel-in { animation: boostVesselIn .8s cubic-bezier(.2,.7,.2,1) both; }
        @keyframes boostVesselIn { from { transform: rotateY(-150deg) scale(.92); opacity: .35; } to { transform: rotateY(0deg) scale(1); opacity: 1; } }
        .boost-stroke { -webkit-text-stroke: 2px rgba(255,255,255,.92); color: transparent; }
      `}</style>

      {/* HERO — the bubble animation lives in this section only */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {BUBBLES.map((b, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={BUBBLE_IMG}
              alt=""
              className="boost-bubble absolute -bottom-16 opacity-0"
              style={{
                left: b.left,
                width: b.size,
                animationDelay: b.delay,
                animationDuration: b.dur,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1500px] flex-col px-5 pb-10 pt-6 lg:px-10">
          <header className="flex items-center justify-between">
            <div
              className="text-[22px] font-extrabold italic tracking-tight"
              style={{ fontFamily: DISPLAY }}
            >
              Boost<span className="text-[#ffb700]">Yourself</span>
            </div>
            <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
              <span>Science</span>
              <span>Reviews</span>
              <span>FAQ</span>
              <span className="rounded-full border border-white/25 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-white/85">
                Tava Laboratories
              </span>
            </nav>
          </header>

          <div className="grid flex-1 items-center gap-8 pt-8 lg:grid-cols-[1.05fr_0.9fr_0.8fr] lg:pt-2">
            <div>
              <span className="inline-block rounded-full border border-white/25 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-white/85">
                {copy.badge}
              </span>
              <h1
                className="mt-5 text-[17vw] font-black uppercase leading-[0.95] tracking-tight sm:text-7xl xl:text-[104px]"
                style={{ fontFamily: DISPLAY }}
              >
                Boost
                <span className="boost-stroke block">Yourself</span>
              </h1>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-slate-200">
                {copy.descLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <div className="mt-7">{addButton}</div>
              <div className="mt-7 flex items-center gap-3">
                <span className="flex -space-x-3">
                  {[5, 12, 32].map((n) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={n}
                      src={`https://i.pravatar.cc/64?img=${n}`}
                      alt=""
                      className="h-9 w-9 rounded-full border-2 border-[#0a2e42] object-cover"
                    />
                  ))}
                </span>
                <span className="text-[13px] text-white/70">
                  Trusted in morning routines everywhere
                </span>
              </div>
            </div>

            <div
              className="relative mx-auto h-[380px] w-full max-w-[440px] lg:h-[580px]"
              style={{ perspective: "1100px" }}
            >
              <model-viewer
                src={fruit}
                alt=""
                camera-orbit="20deg 70deg 320%"
                field-of-view="30deg"
                interaction-prompt="none"
                class="boost-float"
                style={{
                  position: "absolute",
                  left: "-4%",
                  top: "2%",
                  width: 170,
                  height: 170,
                }}
              ></model-viewer>
              <model-viewer
                src={fruit}
                alt=""
                camera-orbit="-30deg 80deg 300%"
                field-of-view="30deg"
                interaction-prompt="none"
                class="boost-float"
                style={{
                  position: "absolute",
                  right: "-2%",
                  bottom: "8%",
                  width: 120,
                  height: 120,
                  animationDelay: "1.4s",
                }}
              ></model-viewer>
              <div
                key={flavor}
                className="boost-vessel-in absolute inset-0"
              >
                <model-viewer
                  src={vessel}
                  alt="Boost Yourself vessel"
                  camera-controls
                  disable-zoom
                  shadow-intensity="0"
                  environment-image="neutral"
                  exposure="1.45"
                  interaction-prompt="none"
                  camera-orbit="0deg 90deg 320%"
                  field-of-view="30deg"
                  style={{ width: "100%", height: "100%" }}
                ></model-viewer>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {productCard(
                "serum",
                SERUM_IMG,
                "PDRN Brightening Serum",
                "The Original Boost",
                "$49"
              )}
              {productCard(
                "glow",
                GLOW_IMG,
                "Peptide Moisturizer",
                "The Second Dose",
                "$27.99"
              )}
            </div>
          </div>

          <div className="mt-10 flex items-end justify-between gap-6">
            <div
              className="text-5xl font-black uppercase leading-[0.95] lg:text-7xl"
              style={{ fontFamily: DISPLAY }}
            >
              <span className="boost-stroke">{copy.sideOutline}</span>{" "}
              {copy.sideSolid}
            </div>
            <div className="flex gap-3">
              <button
                aria-label="Serum"
                onClick={() => setFlavor("serum")}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-lg text-white/85 transition hover:border-white/60"
              >
                ←
              </button>
              <button
                aria-label="Moisturizer"
                onClick={() => setFlavor("glow")}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-lg text-white/85 transition hover:border-white/60"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FORMULA — Aceternity Background Beams + Card Hover Effect */}
      <section id="formula" className="relative overflow-hidden py-24 lg:py-28">
        <BackgroundBeams className="opacity-50" />
        <div className="relative z-10 mx-auto max-w-6xl px-5">
          <p
            className={`text-[12px] font-bold uppercase tracking-[0.35em] ${accentText}`}
          >
            {copy.kicker}
          </p>
          <h2
            className="mt-4 text-4xl font-extrabold uppercase tracking-tight lg:text-6xl"
            style={{ fontFamily: DISPLAY }}
          >
            Inside the vessel
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-slate-300">
            {copy.sub}
          </p>
          <HoverEffect
            key={flavor}
            items={copy.cards.map((c, i) => ({
              title: c.title,
              description: c.body,
              link: "#compound-" + i,
            }))}
            className="md:grid-cols-2 lg:grid-cols-4"
          />
        </div>
      </section>

      {/* PROTOCOL — Aceternity Timeline */}
      <section className="relative">
        <div className="[&>div]:bg-transparent">
          <Timeline
            key={flavor}
            data={copy.steps.map((s) => ({
              title: s.title,
              content: (
                <p className="max-w-md text-base leading-relaxed text-slate-300 lg:text-lg">
                  {s.body}
                </p>
              ),
            }))}
          />
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 px-5 pb-24 lg:gap-4">
          {[
            { v: "2 min", l: "Per routine" },
            { v: "2x daily", l: "Morning and night" },
            { v: copy.statSize, l: "In the vessel" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-center lg:p-7"
            >
              <div
                className="text-2xl font-extrabold text-white lg:text-4xl"
                style={{ fontFamily: DISPLAY }}
              >
                {s.v}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/55 lg:text-xs">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINALE — Aceternity Lamp, the bottle under the beam again */}
      <section style={{ filter: lampFilter }}>
        <LampContainer>
          <div
            className="relative z-10 -mt-48 lg:-mt-64"
            style={{ filter: lampCounter }}
          >
            <model-viewer
              src={vessel}
              alt="Boost Yourself vessel under the laboratory lamp"
              camera-controls
              disable-zoom
              shadow-intensity="0"
              environment-image="neutral"
              exposure="1.5"
              interaction-prompt="none"
              camera-orbit="0deg 90deg 320%"
              field-of-view="30deg"
              style={{ width: 300, height: 430 }}
            ></model-viewer>
          </div>
          <motion.h1
            initial={{ opacity: 0.5, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
            className="mt-2 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-5xl font-medium tracking-tight text-transparent md:text-7xl"
          >
            {copy.lampHeadTop} <br /> {copy.lampHeadBottom}
          </motion.h1>
          <p className="mt-1 text-center text-[15px] tracking-wide text-slate-300">
            {copy.lampSub}
          </p>
          <div
            className="mt-7 flex flex-col items-center gap-5"
            style={{ filter: lampCounter }}
          >
            {addButton}
            <div className="flex gap-3">
              {(
                [
                  ["serum", "Serum"],
                  ["glow", "Moisturizer"],
                ] as [Flavor, string][]
              ).map(([f, label]) => (
                <button
                  key={f}
                  onClick={() => setFlavor(f)}
                  className={`rounded-full px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.2em] transition ${
                    flavor === f
                      ? "bg-white text-slate-950"
                      : "border border-white/30 text-white/70 hover:border-white/60"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </LampContainer>
      </section>

      <footer className="px-5 py-14 text-center">
        <div
          className="text-[26px] font-extrabold tracking-tight"
          style={{ fontFamily: DISPLAY }}
        >
          tava<span className="text-[#ffb700]">.</span>
        </div>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/50">
          Tava Labs, LLC · Boost Yourself is a laboratory preview. Choose a
          vessel above and the whole page follows it.
        </p>
      </footer>
    </div>
  );
}
