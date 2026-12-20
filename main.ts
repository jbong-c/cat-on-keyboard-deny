import { writeFileSync } from "node:fs";

// Deny Everything: The Cat on the Keyboard — a make.fun image bounty entry.
// This program draws the whole scene as an SVG using only Node's standard
// library: an earth-grey desk, a glowing monitor full of the gibberish the
// cat "typed", a keyboard in the foreground, and one very innocent cat with
// a paw still pressed on the keys. Run it with `node main.ts`; it writes
// cat.svg next to this file and prints the cat's official statement.

const W = 960;
const H = 720;

// Every shape helper appends one SVG element string to this list; the file
// is assembled at the end by joining the parts inside an <svg> root.
const parts: string[] = [];

function rect(x: number, y: number, w: number, h: number, fill: string, rx = 0, extra = ""): void {
  parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`);
}

function circle(cx: number, cy: number, r: number, fill: string, extra = ""): void {
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`);
}

function ellipse(cx: number, cy: number, rx: number, ry: number, fill: string, extra = ""): void {
  parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`);
}

function line(x1: number, y1: number, x2: number, y2: number, stroke: string, width: number, extra = ""): void {
  parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`);
}

function text(x: number, y: number, size: number, fill: string, content: string, extra = ""): void {
  parts.push(`<text x="${x}" y="${y}" font-family="monospace" font-size="${size}" fill="${fill}" ${extra}>${content}</text>`);
}

function polygon(points: string, fill: string, extra = ""): void {
  parts.push(`<polygon points="${points}" fill="${fill}" ${extra}/>`);
}

function path(d: string, stroke: string, width: number, fill = "none", extra = ""): void {
  parts.push(`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linecap="round" ${extra}/>`);
}

rect(0, 0, W, H, "#4a453f");
rect(0, 430, W, 290, "#6b6257");
rect(0, 430, W, 14, "#575046");
rect(0, 640, W, 80, "#575046");

ellipse(712, 348, 240, 26, "#000000", 'opacity="0.18"');
rect(512, 42, 416, 292, "#2b2825", 14);
rect(528, 58, 384, 244, "#22302a", 6);
rect(528, 58, 384, 244, "none", 6, 'stroke="#9fe8b0" stroke-width="2" opacity="0.35"');
circle(720, 318, 5, "#e5484d");
rect(688, 334, 64, 16, "#2b2825", 4);

const gibberish = [
  "kjd fhg ;;; qwerty asdf",
  "zzzz pppp //// me0w ;;",
  "asdf asdf ;;;; lkjh fdsa",
  "ppprrrt ;; 9999 **** asdf",
  "walked across the keys ;;",
];
gibberish.forEach((g, i) => {
  text(548, 100 + i * 34, 25, "#b7e3a8", g);
});
text(548, 282, 40, "#e5484d", "asdf;;;meow", 'font-weight="bold"');
rect(806, 252, 16, 34, "#b7e3a8");

rect(86, 486, 788, 196, "#33302c", 18);
rect(98, 498, 764, 172, "#3f3b36", 12);

const keyRows = [12, 13, 13, 12];
keyRows.forEach((count, row) => {
  const y = 508 + row * 34;
  const offset = row % 2 === 0 ? 0 : 14;
  for (let i = 0; i < count; i++) {
    const x = 112 + offset + i * 56;
    rect(x, y, 48, 27, "#cfc8bb", 5);
    rect(x, y, 48, 6, "#e8e2d4", 3);
  }
});
rect(300, 644 - 34, 320, 27, "#cfc8bb", 5);
rect(300, 644 - 34, 320, 6, "#e8e2d4", 3);

polygon("252,196 286,58 372,128", "#9a8d7d");
polygon("548,196 514,58 428,128", "#9a8d7d");
polygon("272,168 292,92 344,132", "#d98a8a");
polygon("528,168 508,92 456,132", "#d98a8a");

circle(400, 322, 188, "#9a8d7d");
ellipse(400, 392, 108, 74, "#d9cfc0");

path("M 356 152 q 6 34 -4 62", "#7d7263", 13);
path("M 400 140 q 2 36 0 66", "#7d7263", 13);
path("M 444 152 q -6 34 4 62", "#7d7263", 13);
path("M 232 268 q 30 8 44 26", "#7d7263", 11);
path("M 568 268 q -30 8 -44 26", "#7d7263", 11);

path("M 268 246 q 62 -34 118 -8", "#5d554b", 9);
path("M 414 238 q 56 -26 118 8", "#5d554b", 9);

circle(322, 316, 54, "#ffffff");
circle(478, 316, 54, "#ffffff");
circle(322, 322, 27, "#221f1c");
circle(478, 322, 27, "#221f1c");
circle(313, 310, 10, "#ffffff");
circle(469, 310, 10, "#ffffff");

polygon("382,382 418,382 400,402", "#c0392b");
path("M 400 402 q 0 16 -20 18", "#5d554b", 7);
path("M 400 402 q 0 16 20 18", "#5d554b", 7);

line(286, 380, 168, 362, "#e8e2d4", 6);
line(288, 402, 176, 404, "#e8e2d4", 6);
line(290, 424, 186, 442, "#e8e2d4", 6);
line(514, 380, 632, 362, "#e8e2d4", 6);
line(512, 402, 624, 404, "#e8e2d4", 6);
line(510, 424, 614, 442, "#e8e2d4", 6);

path("M 232 452 q 168 66 336 0 l 0 44 q -168 58 -336 0 z", "#c0392b", 0, "#c0392b");
circle(400, 492, 17, "#e5b83b");
circle(400, 486, 5, "#8a6d1f");

path("M 268 448 q -34 66 -22 118", "#9a8d7d", 52);
ellipse(238, 572, 62, 38, "#9a8d7d", 'transform="rotate(-14 238 572)"');
ellipse(206, 548, 13, 18, "#d98a8a", 'transform="rotate(-24 206 548)"');
ellipse(232, 538, 13, 19, "#d98a8a", 'transform="rotate(-8 232 538)"');
ellipse(258, 540, 13, 19, "#d98a8a", 'transform="rotate(6 258 540)"');
ellipse(280, 552, 12, 17, "#d98a8a", 'transform="rotate(20 280 552)"');
ellipse(240, 576, 24, 17, "#d98a8a", 'transform="rotate(-14 240 576)"');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n${parts.join("\n")}\n</svg>\n`;

const outPath = new URL("./cat.svg", import.meta.url);
writeFileSync(outPath, svg);

console.log("Deny everything: I was never on this keyboard.");
