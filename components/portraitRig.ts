// Joint locations are native pixels in the approved 256 × 320 portrait.
export type Expression =
  | "neutral"
  | "left"
  | "right"
  | "half"
  | "closed"
  | "wink";
const frames: Expression[] = ["left", "right", "half", "closed", "wink"];

function layer() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  return ctx;
}

export function createPortrait(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement,
  eyes: HTMLImageElement,
) {
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  const body = layer();
  const head = layer();
  body.drawImage(source, 0, 0);

  // Trace the edge of the jaw one scanline at a time. The collar stays with the coat.
  const jaw = [
    [78, 155],
    [78, 155],
    [78, 154],
    [78, 154],
    [78, 154],
    [78, 153],
    [78, 152],
    [78, 151],
    [78, 150],
    [78, 149],
    [78, 148],
    [78, 147],
    [78, 146],
    [100, 145],
    [101, 144],
    [102, 144],
    [103, 143],
    [105, 142],
    [107, 141],
    [110, 140],
    [112, 138],
    [114, 137],
    [117, 134],
    [121, 131],
  ];
  head.drawImage(source, 0, 0, 256, 108, 0, 0, 256, 108);
  body.clearRect(0, 0, 256, 108);
  jaw.forEach(([left, right], i) => {
    const y = 108 + i;
    head.drawImage(source, left, y, right - left, 1, left, y, right - left, 1);
    body.clearRect(left, y, right - left, 1);
    if (y >= 111) {
      // Extend the neck shadow under the chin for the lifted pose.
      const start = Math.max(left, y < 121 ? 112 : 108);
      body.fillStyle = "#76381d";
      body.fillRect(start, y, right - start, 1);
      if (y < 127) {
        body.fillStyle = "#141414";
        body.fillRect(start, y, 2, 1);
      }
    }
  });

  // The two zip pulls have different anchors and pendulum lengths.
  const pulls = [
    [78, 184, 9, 34, 83],
    [125, 194, 8, 33, 129],
  ];
  for (const [x, y, w, h] of pulls) {
    for (let j = 0; j < h; j++) {
      const edge = j < h - 13 ? 2 : 0;
      body.drawImage(source, x - 1, y + j, 1, 1, x + edge, y + j, w - edge, 1);
    }
  }

  const round = Math.round;
  return function paint(
    expression: Expression,
    turn: number,
    pitch: number,
    breath: number,
    sway: number,
    nod: number,
    wind: number,
  ) {
    ctx.clearRect(0, 0, 256, 320);
    const lift = round(-2 * breath + nod);
    // Fold the extra rows into existing creases above the elbows and pockets.
    const middle = round(lift * 0.5);
    ctx.drawImage(body.canvas, 0, 225, 256, 95, 0, 225, 256, 95);
    ctx.drawImage(body.canvas, 0, 168, 256, 60, 0, 168 + middle, 256, 60);
    ctx.drawImage(body.canvas, 0, 0, 256, 172, 0, lift, 256, 172);
    pulls.forEach(([x, y, w, h, pivot], i) => {
      ctx.save();
      ctx.translate(pivot, y + middle);
      ctx.rotate(
        ((sway * (i ? 1 : -0.7) + wind * (i ? 6 : 4) + nod * (i ? -2 : 1.5)) *
          Math.PI) /
          180,
      );
      ctx.drawImage(source, x, y, w, h, x - pivot, 0, w, h);
      ctx.restore();
    });
    // The eyes share the head transform. Never rescale or interpolate their cells.
    ctx.save();
    ctx.translate(
      126 + round(turn * 1.5),
      128 + round(pitch * 1.5 + nod * 3 - breath),
    );
    ctx.rotate(((turn * 2.5 + sway * 0.38 - nod * 2.2) * Math.PI) / 180);
    ctx.drawImage(head.canvas, -126, -128);
    const frame = frames.indexOf(expression);
    if (frame >= 0)
      ctx.drawImage(eyes, frame * 256, 0, 256, 320, -126, -128, 256, 320);
    ctx.restore();
  };
}
