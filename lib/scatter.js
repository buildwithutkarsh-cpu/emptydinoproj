// Deterministic pseudo-random layout so server and client render the same dinos.
export function scatter(count, seed = 7) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: count }, (_, i) => {
    const big = i < 3;
    const size = big ? 90 + r() * 80 : 28 + r() * 40;
    const left = i % 2 === 0;
    const x = big ? (left ? -4 + r() * 6 : 90 + r() * 8) : r() * 94;
    let top = 5 + r() * 85;
    if (!big && x > 8 && x < 88) top = r() > 0.5 ? 2 + r() * 5 : 90 + r() * 6;
    const rot = Math.round(r() * 50 - 25);
    const flip = r() > 0.5 ? 1 : -1;
    return { size, x, top, rot, flip };
  });
}
