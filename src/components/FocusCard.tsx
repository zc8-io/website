import type { ReactElement } from "react";

const focusAreas = ["Product engineering", "Web experiences", "Open source"];

export default function FocusCard(): ReactElement {
  return (
    <aside className="focus-card" aria-label="What we focus on">
      <div className="focus-card__top">
        <span className="focus-card__label">CURRENT FOCUS</span>
        <span className="focus-card__signal" aria-label="Available">
          <span />
        </span>
      </div>
      <ul>
        {focusAreas.map((area) => (
          <li key={area}>{area}</li>
        ))}
      </ul>
      <div className="focus-card__footer">
        <span>Small details. Lasting impact.</span>
        <span aria-hidden="true">↗</span>
      </div>
    </aside>
  );
}
