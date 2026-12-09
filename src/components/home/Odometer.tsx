import type { CSSProperties } from "react";

/** Cifra con dígitos tipo caja registradora: cada dígito es una columna 0-9 que gira hasta su valor con el scroll. */
export default function Odometer({ value }: { value: string }) {
  return (
    <b className="disp odo">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="odo-col" aria-hidden="true" style={{ "--d": ch } as CSSProperties}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        ) : (
          <span key={i} className="odo-fix" aria-hidden="true">
            {ch === " " ? " " : ch}
          </span>
        )
      )}
      {/* Al final para no mover los :nth-child de .odo-col. Los lectores ignoran aria-label en <b>. */}
      <span className="sr-only">{value}</span>
    </b>
  );
}
