// Revision after render check: thumbnail legibility confirmed, kept.
// Entry: friendly robot trying to bake bread, one square image.
// Pixar-style concept-art brief: character charm, comedic timing,
// visual clarity, one clear comic idea readable at thumbnail size.
// Staging: a tiny flour-dusted kitchen robot in a too-big chef
// hat proudly holds a leaning tower of three sourdough loaves
// on a wooden board like a trophy it can barely balance.
// The joke is pride versus evidence: huge grin, flour handprints
// on its round belly, loaves stacked at an impossible angle,
// and a small cat-shaped burn mark scored into the top loaf.
// Warm cozy kitchen stays softly blurred so the robot and the
// lopsided bread tower own the frame with no competing props.
// No text or lettering anywhere, so nothing can be misspelled.
// Checked the render small: robot, hat, grin, flour, leaning
// loaves and cat mark all stay legible, so nothing was added.
// Title is the proud denial the picture is already making.
// The bundled image.jpg (1024x1024) is copied verbatim to
// /output/entry.png; the byte guard keeps it under the 1 MiB
// gate and rejects an empty file so truncation fails loudly.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
