/* eslint-disable */
// Delivered by Originkit · stack: vite · styling: css
"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

import OnyxRiddle from "@/components/originkit/ui/hero-90/onyx-riddle";
import ScanGridButton from "@/components/originkit/ui/hero-90/scan-grid-button";
import TextColourSweep from "@/components/originkit/ui/hero-90/text-colour-sweep";
import { michroma, switzer } from "@/components/originkit/ui/hero-90/fonts";

const INK = "#111114";
const SOFT = { type: "spring" as const, bounce: 0.1, duration: 0.9 };
const FLUID = { type: "spring" as const, bounce: 0, duration: 0.5 };
const STAT_FONT = {
  fontFamily: "var(--font-michroma), system-ui, sans-serif",
  fontSize: "44px",
  fontWeight: 400,
  letterSpacing: "-0.02em",
  lineHeight: "1em",
};
const SWEEP = {
  type: "tween" as const,
  duration: 0.7,
  ease: "easeOut" as const,
};
const BTN_COLORS = {
  fill: INK,
  hoverFill: INK,
  textColor: "#FFFFFF",
  hoverTextColor: "#E5383B",
};
const BTN_BORDER = {
  borderColor: "rgba(229, 56, 59, 0.5)",
  borderStyle: "solid",
  borderWidth: 1,
};
const BTN_SCAN = { color: "#E5383B", speed: 50 };
const BTN_ICON = {
  side: "right",
  size: 14,
  type: "symbol",
  symbol: "→",
  color: "#E5383B",
  hoverColor: "#FFFFFF",
  padding: 0,
  rounded: 0,
};
const BTN_FONT = {
  fontFamily: "var(--font-michroma), system-ui, sans-serif",
  fontSize: 12,
  fontWeight: 400,
  letterSpacing: "0.03em",
  lineHeight: "1.2em",
};

// The cube's finish; picking one re-dresses it.
const FINISHES = [
  { id: "onyx", label: "Onyx", body: "#1C1A18", panel: "#302D2A", glow: "#E5383B", swatch: "#1C1A18" },
  { id: "graphite", label: "Graphite", body: "#3B3E45", panel: "#50545C", glow: "#FF7A3D", swatch: "#6E737C" },
  { id: "signal", label: "Signal", body: "#1C1A18", panel: "#B8232A", glow: "#FF4D4F", swatch: "#E5383B" },
] as const;
type Finish = (typeof FINISHES)[number]["id"];

// What a Vanta unit does, one word to a face of the cube.
const WORDS = ["MOVE", "SEES", "LIFT", "GRIP"];

// A launch hero for Vanta Robotics, a made-up maker of helper robots that plan their own moves. The
// centrepiece is OriginKit's Onyx Riddle: a black puzzle cube whose faces spell what a unit does (MOVE,
// SEES, LIFT, GRIP); it scrambles itself and solves itself again, like a robot working a job out. It
// leans toward the pointer and spins when dragged; the console sets its finish and Solve / Hold, and
// the telemetry card reads the same pointer.
export default function VantaHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [finish, setFinish] = useState<Finish>("onyx");
  const [walk, setWalk] = useState(true);
  const [log, setLog] = useState<string[]>(["Calibrated · ready"]);
  const [turn, setTurn] = useState(0);
  const [near, setNear] = useState(false);

  const say = (s: string) => setLog((l) => [s, ...l].slice(0, 3));

  // Where the cursor is, as the robot sees it: how far it turns, and whether you're close.
  useEffect(() => {
    const host = rootRef.current;
    if (!host) return;
    let last = 0;
    const move = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 80) return;
      last = now;
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      setTurn(Math.round(x * 70));
      setNear(Math.hypot(x, y) < 0.22);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const f = FINISHES.find((x) => x.id === finish)!;
  const status = near ? "Tracking you" : walk ? "Solving" : "Holding";

  return (
    <MotionConfig reducedMotion="user" transition={SOFT}>
      <div
        ref={rootRef}
        className={`vt ${michroma.variable} ${switzer.variable}`}
      >
        {/* Vanta's wordmark, huge and faint, behind the cube. */}
        <motion.span
          className="vt-word"
          aria-hidden
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          VANTA
        </motion.span>

        {/* OriginKit Onyx Riddle: the cube that scrambles and solves itself. Drag to spin it. */}
        <div
          className="vt-glass"
          aria-label="A black puzzle cube spelling MOVE, SEES, LIFT and GRIP that solves itself. Drag to spin it."
          role="img"
        >
          <OnyxRiddle
            words={WORDS}
            background="transparent"
            grid="2"
            font={{ fontFamily: michroma.style.fontFamily, fontWeight: 400, fontStyle: "normal" }}
            textColor="#F2EEE8"
            colors={{ body: f.body, panel: f.panel, glow: f.glow }}
            scale={80}
            twist={-3}
            speed={walk ? 5 : 0}
            parallax={10}
            drag
            placement={{ x: 0, y: 2, angle: 0, tilt: 0 }}
            style={{ minWidth: 0, minHeight: 0 }}
          />
        </div>

        <motion.header
          className="vt-top"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <a className="vt-logo" href="#">
            <VMark />
            <span>
              Vanta Robotics
              <em>Robots that work it out</em>
            </span>
          </a>
          <nav>
            <a href="#units" data-on>
              Units
            </a>
            <a href="#research">Research</a>
            <a href="#company">Company</a>
          </nav>
          {/* OriginKit Scan Grid Button: the primary action. */}
          <ScanGridButton
            label="Request a unit"
            font={BTN_FONT}
            padding="12px 20px"
            rounded={10}
            gap={10}
            colors={BTN_COLORS}
            border={BTN_BORDER}
            scan={BTN_SCAN}
            glitchIntensity={0.12}
            addIcon
            icon={BTN_ICON}
            link="#request"
          />
        </motion.header>

        <motion.p
          className="vt-mission"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.5 }}
        >
          <span className="vt-tag">V-1 · Self-planning</span>
          <span className="vt-head">
            Give it the job,
            <br />
            not the steps.
          </span>
          Every Vanta unit tries the moves in its head first, then does the one
          that works.
        </motion.p>

        {/* Live telemetry, from the same pointer the robot follows. */}
        <motion.aside
          className="vt-tele"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...SOFT, delay: 0.6 }}
        >
          <div className="vt-tele-head">
            <b>Telemetry</b>
            <span>
              <i data-on={near || walk ? "" : undefined} />
              {status}
            </span>
          </div>
          <dl>
            <div>
              <dt>Tilt</dt>
              <dd>{turn}°</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>{walk ? "Solve" : "Hold"}</dd>
            </div>
            <div>
              <dt>Battery</dt>
              <dd>92%</dd>
            </div>
          </dl>
          <ul className="vt-log" aria-label="Recent commands">
            {log.map((l, k) => (
              <motion.li
                key={`${l}-${log.length}-${k}`}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1 - k * 0.3, y: 0 }}
                transition={FLUID}
              >
                {l}
              </motion.li>
            ))}
          </ul>
        </motion.aside>

        <motion.div
          className="vt-stat"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.7 }}
        >
          {/* OriginKit Text Colour Sweep: the figure sweeps in red. */}
          <TextColourSweep
            text="+2.4K"
            tag="span"
            color={INK}
            waveColor="#E5383B"
            colorSpread={90}
            startY={10}
            stagger={0.05}
            transition={SWEEP}
            font={STAT_FONT}
          />
          <span>units at work in 31 countries</span>
        </motion.div>

        {/* The console drives the robot directly. */}
        <motion.div
          className="vt-console"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.8 }}
        >
          <div className="vt-seg" role="radiogroup" aria-label="Finish">
            {FINISHES.map((x) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={finish === x.id}
                data-on={finish === x.id || undefined}
                onClick={() => {
                  setFinish(x.id);
                  say(`Finish · ${x.label}`);
                }}
              >
                <i style={{ background: x.swatch }} />
                <em>{x.label}</em>
              </button>
            ))}
          </div>
          <button
            className="vt-walk"
            data-on={walk || undefined}
            aria-pressed={walk}
            onClick={() => {
              setWalk(!walk);
              say(walk ? "Hold still" : "Solve");
            }}
          >
            {walk ? "Hold" : "Solve"}
          </button>
        </motion.div>
      </div>
    </MotionConfig>
  );
}

// Vanta's mark: a V cut from a hexagon.
function VMark() {
  return (
    <svg className="vt-mark" viewBox="0 0 28 28" aria-hidden>
      <path d="M14 2 25 8.5v11L14 26 3 19.5v-11Z" />
      <path d="M9 10l5 9 5-9" />
    </svg>
  );
}

