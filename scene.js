// Только этот файл меняется, если захочется другие фигуры или слова.
// x, y — место (в долях ширины), r — размер; petals(b, t): b раскрытие 0..1, t время
const TAU = Math.PI * 2;
// круг лепестков: n штук, длина len, ширина w, поворот a0; form(v) — контур лепестка
function ring(n, len, w, a0, shade, form) {
  return Array.from({ length: n }, (_, k) => {
    const a = a0 + k * TAU / n, c = Math.cos(a), s = Math.sin(a);
    return { shade, pts: form.map(([u, v]) => [c * u * len - s * v * w, s * u * len + c * v * w]) };
  });
}
function outline(half, notch) {
  const top = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12; top.push([u, half(u)]); }
  const bottom = top.map(([u, v]) => [u, -v]).reverse();
  return notch ? [...top, [notch, 0], ...bottom] : [...top, ...bottom];
}
const round = outline(u => Math.sqrt(u) * Math.sqrt(Math.max(0, 1 - u ** 4)));
const thin = outline(u => Math.sin(Math.PI * (u * .92 + .04)));
const sharp = outline(u => Math.sin(Math.PI * u) ** 1.2);
const heart = outline(u => Math.sin(Math.PI * u * .88) ** .7, .76);

const SCENE = {
  flowers: [
    { word: "я тебя люблю", color: "#b3123a", x: 0, y: 0, r: .27,
      petals: (b, t) => [1, .82, .64, .47, .3].flatMap((s, l) =>
        ring(l < 2 ? 6 : 5, s * (.55 + .45 * b), s * .72 * (.6 + .4 * b), l * .65 + t * .12, l * 7, round)) },
    { word: "ты лучшая", color: "#a87c00", x: -.27, y: -.52, r: .2,
      petals: (b, t) => [...ring(14, .4 + .6 * b, .17, -t * .1, 0, thin),
        ...ring(14, .35 + .5 * b, .14, .22 - t * .1, 8, thin), ...ring(8, .24, .12, t * .1, -18, round)] },
    { word: "обожаю тебя", color: "#6c32a8", x: .27, y: -.52, r: .2,
      petals: (b) => {
        const petal = (tip, width, shade) => ({ shade, pts: round.map(([u, v]) => {
          const a = -Math.PI / 2 + tip * (.15 + .5 * b) * u;
          return [Math.cos(a) * u * 1.5 - Math.sin(a) * v * width, .7 + Math.sin(a) * u * 1.5 + Math.cos(a) * v * width];
        }) });
        const stem = { shade: -14, pts: [[-.06, .6], [.06, .6], [.06, 1.05], [-.06, 1.05]] };
        return [stem, petal(-1, .52, -6), petal(1, .52, -6), petal(0, .6, 5)];
      } },
    { word: "навсегда с тобой", color: "#b82d78", x: -.27, y: .52, r: .2,
      petals: (b, t) => [...ring(5, .5 + .5 * b, .66 * (.5 + .5 * b), t * .14, 0, heart),
        ...ring(5, .28, .09, .6 + t * .14, 22, round)] },
    { word: "любимая моя", color: "#bd4a0c", x: .27, y: .52, r: .2,
      petals: (b, t) => [...ring(3, .5 + .58 * b, .36, -t * .1, -6, sharp),
        ...ring(3, .5 + .55 * b, .36, TAU / 6 - t * .1, 4, sharp), ...ring(6, .36, .05, .4 - t * .1, -22, thin)] }
  ]
};
