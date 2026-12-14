// Product Photo Prompt Formula: one reusable template plus a filled example.
const fs = require("node:fs");

const text = [
  "Formula: Studio product photo of [PRODUCT: color/material], centered, [ANGLE: 45° three-quarter, eye-level], [LENS: 85mm, f/8, sharp front-to-back], [LIGHT: large softbox camera-left, white bounce right, soft shadow], [BACKGROUND: seamless warm-white], [SURFACE: matte pale oak], [STYLE: photorealistic, clean e-commerce, true color, subtle reflection], no props, no text. Negative: blur, distortion, extra objects, watermark, harsh glare, floating.",
  "Example: Studio product photo of matte sage ceramic mug, centered, 45° three-quarter, eye-level, 85mm, f/8, large softbox camera-left, white bounce right, seamless warm-white background, matte light-oak surface, photorealistic, clean e-commerce, true color, subtle reflection, no props, no text. Negative: blur, distortion, extra objects, watermark, harsh glare, floating.",
].join("\n") + "\n";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text);
process.stdout.write(text);
