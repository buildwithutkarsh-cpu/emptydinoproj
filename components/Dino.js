import { DINO_PATH, DINO_VB } from "@/lib/dino";
import { scatter } from "@/lib/scatter";

// Defines the dino once; every <Dino/> references it.
export function DinoSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="d" viewBox={DINO_VB}><path fill="currentColor" d={DINO_PATH} /></symbol>
    </svg>
  );
}

export function Dino({ w = 26, className, style }) {
  return (
    <svg width={w} height={w * 1.077} className={className} style={style} aria-hidden="true">
      <use href="#d" />
    </svg>
  );
}

export function DinoScatter({ count = 8, seed = 7 }) {
  return scatter(count, seed).map((d, i) => (
    <Dino
      key={i}
      w={d.size}
      className="dn"
      style={{ left: `${d.x}%`, top: `${d.top}%`, transform: `rotate(${d.rot}deg) scaleX(${d.flip})` }}
    />
  ));
}
