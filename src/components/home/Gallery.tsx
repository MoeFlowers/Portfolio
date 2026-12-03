"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Shot } from "@/data/home";

/** Captura principal con miniaturas. Fundido con un leve asentamiento; flechas del teclado entre miniaturas. */
export default function Gallery({ shots, label, priority = false }: { shots: Shot[]; label: string; priority?: boolean }) {
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (i: number) => {
    if (i === current) return;
    setCurrent(i);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(i);
      return;
    }
    setFading(true);
    window.setTimeout(() => setShown(i), 220);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -1;
    if (j < 0 || j >= shots.length) return;
    e.preventDefault();
    buttons.current[j]?.focus();
    pick(j);
  };

  const shot = shots[shown];

  return (
    <>
      <div className="main">
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          fill
          priority={priority && shown === 0}
          sizes="(max-width: 1020px) 100vw, 720px"
          className={fading ? "out" : undefined}
          onLoad={() => setFading(false)}
        />
      </div>
      <div className="thumbs" role="group" aria-label={label}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            aria-pressed={i === current}
            aria-label={s.label}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <Image src={s.src} alt="" fill sizes="96px" />
          </button>
        ))}
      </div>
      <p className="thumbs-cap" aria-live="polite">
        {shots[current].alt}
      </p>
    </>
  );
}
