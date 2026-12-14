"use client";

import { Activity, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

import styles from "./studio.module.css";

type Shape = "Terrain" | "Ripple";

// Draw the most distant scanline first. The opaque underside of each ridge
// hides the lines behind it, giving the plot depth without a WebGL context.
function profileLine(row: number, phase: number, shape: Shape) {
  const z = row / 55;
  const points: string[] = [];
  for (let column = 0; column <= 88; column++) {
    const x = column / 88;
    const u = x * 2 - 1;
    const v = z * 2 - 1;
    const ridge = (cx: number, cz: number, width: number, depth: number) =>
      Math.exp(-((u - cx) ** 2 / width + (v - cz) ** 2 / depth));
    const offset = Math.sin(phase) * 0.16;
    const envelope = Math.sin(Math.PI * x) * Math.sin(Math.PI * z);
    const elevation =
      shape === "Terrain"
        ? 138 * ridge(-0.42 + offset, -0.2, 0.048, 0.19) +
          196 * ridge(0.22, 0.03 + offset, 0.075, 0.23) +
          68 * ridge(0.58, 0.4, 0.06, 0.1) +
          15 * envelope * Math.sin(12 * u + 5 * v + phase)
        : 136 *
          Math.exp(-1.7 * (u * u + v * v)) *
          (0.55 + 0.45 * Math.cos(10 * Math.hypot(u - offset, v) - phase));
    const px = 40 + x * 430 + z * 85;
    const py = 166 + z * 133 - x * 37 - elevation;
    points.push(px.toFixed(1) + "," + py.toFixed(1));
  }
  return "M" + points.join("L");
}

export function SignalField() {
  const [shape, setShape] = useState<Shape>("Terrain");
  const [phase, setPhase] = useState(32);
  return (
    <figure className={styles.field}>
      <figcaption>
        <Activity size={16} aria-hidden="true" /> Signal field
      </figcaption>
      <svg
        className={styles.terrain}
        viewBox="0 -20 600 345"
        role="img"
        aria-label={
          shape === "Terrain"
            ? "Violet and cyan scanlines tracing a mountain range"
            : "Concentric ripples in a violet and cyan wave field"
        }
      >
        <defs>
          <linearGradient id="field-spectrum" x1="0" x2="1" y1="0" y2=".25">
            <stop stopColor="#658aff" />
            <stop offset=".27" stopColor="#9a80ff" />
            <stop offset=".52" stopColor="#e4a2ff" />
            <stop offset=".7" stopColor="#a5adff" />
            <stop offset="1" stopColor="#63e4e7" />
          </linearGradient>
        </defs>
        {Array.from({ length: 56 }, (_, row) => {
          const d = profileLine(row, (phase / 100) * Math.PI * 2, shape);
          return (
            <path key={row} d={d} fill="#121220" stroke="url(#field-spectrum)" strokeWidth="1.25" />
          );
        })}
      </svg>
      <div className={styles.controls}>
        <div className={styles.modes} role="group" aria-label="Signal shape">
          {(["Terrain", "Ripple"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={mode === shape}
              onClick={() => setShape(mode)}
            >
              {mode}
            </button>
          ))}
        </div>
        <label>
          <SlidersHorizontal size={13} aria-hidden="true" />
          <span>Phase</span>
          <input
            type="range"
            min="0"
            max="100"
            value={phase}
            onChange={(e) => setPhase(Number(e.target.value))}
          />
        </label>
      </div>
    </figure>
  );
}
