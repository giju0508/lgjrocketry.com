import { useEffect, useRef } from "react";

const needles = ["#145741", "#37735a", "#658463", "#123e31"];
const branches = [
  [-6, -3, 0.08, 147], [-6, 6, 0.33, 88], [3, -6, 1.14, 67],
  [26, 1, 0.63, 49], [77, 0, 0.34, 47], [104, 0, 0.03, 77], [-4, 22, 1.46, 72],
];
const berries = [[27, 29], [35, 26], [34, 35], [95, 13], [103, 16], [14, 59]];
const ornaments = [
  [38, 96, 14, "#b83433", "#821d25"],
  [84, 52, 9, "#cb9639", "#895820"],
  [148, 28, 7, "#a63429", "#821d25"],
];

function paint(canvas, width, height) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !width || !height) return;
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.scale(ratio, ratio);
  ctx.lineCap = "round";

  // Keep the needles and specks in the same places after resizing or toggling.
  let seed = 76;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  function line(x, y, endX, endY, color, weight) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }

  function circle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function sprig(x, y, angle, length) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    line(0, 0, length, 0, "#746343", 1.7);
    for (let i = 0; i < length; i += 1.6) {
      for (const side of [-1, 1]) {
        const a = (0.25 + random() * 0.96) * side;
        const size = (8 + random() * 13) * (1 - (i / length) * 0.53);
        const color = needles[Math.floor(random() * needles.length)];
        line(i, 0, i + Math.cos(a) * size, Math.sin(a) * size, color, 0.75 + random() * 0.85);
      }
    }
    ctx.restore();
  }

  function corner(right) {
    ctx.save();
    ctx.translate(right ? width : 0, 0);
    const scale = Math.min(1, Math.max(0.6, width / 1300));
    ctx.scale(right ? -scale : scale, scale);
    if (right) {
      for (const [x, y, r, color, shade] of ornaments) {
        line(x, 0, x, y, "#b18847", 0.85);
        ctx.fillStyle = "#ac833b";
        ctx.fillRect(x - 3, y - 5, 6, 6);
        const gradient = ctx.createRadialGradient(x - r * 0.4, y + r * 0.52, 1, x, y + r, r * 1.2);
        gradient.addColorStop(0, "#ffdf9a");
        gradient.addColorStop(0.35, color);
        gradient.addColorStop(1, shade);
        circle(x, y + r, r, gradient);
        circle(x - r * 0.36, y + r * 0.56, r * 0.12, "#fff7df");
      }
    }
    for (const branch of branches) sprig(...branch);
    for (const [x, y] of berries) {
      circle(x, y, 4.7, "#af2725");
      circle(x - 1, y - 1.5, 1.5, "#f59068");
    }
    ctx.restore();
  }

  corner(false);
  corner(true);
  // Confine the stars to the outer margins, even on tall, stacked layouts.
  for (let n = 0; n < Math.min(width / 8, 230); n++) {
    const x = random() * width;
    const y = random() * height;
    if (x > width * 0.045 && x < width * 0.955 && y > 38 && y < height - 26) continue;
    circle(x, y, 0.6 + random() * 1.55, "#bb985b66");
  }
  const stars = [[0.025, height * 0.59], [0.975, height * 0.64]];
  if (width > 760) {
    stars.push([0.24, 26], [0.39, 36], [0.76, 28], [0.16, height - 23], [0.82, height - 28]);
  }
  ctx.fillStyle = "#c69a4b";
  for (const [x, y] of stars) {
    const size = Math.min(4 + random() * 5, width * 0.02);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const r = i % 2 ? size * 0.23 : size;
      ctx.lineTo(x * width + Math.cos(angle) * r, y + Math.sin(angle) * r * 1.32);
    }
    ctx.fill();
  }
}

export default function ChristmasDecor() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(([{ target, contentRect }]) => {
      paint(target, contentRect.width, contentRect.height);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} className="christmas-decor" aria-hidden="true" />;
}
