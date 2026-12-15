// Procedural harbour-town scene drawn on canvas. The left picture is drawn with no
// variants; the right picture applies the level's difference ids, each toggling one
// element (a sail colour, a missing bird, a lit window, ...). Everything is original
// vector art — no images are loaded.
import { PANEL_W, PANEL_H } from "./config.js";

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 17], [-24, 5, 16], [8, -9, 16]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillRect(x - 34 * s, y, 68 * s, 12 * s);
}
function bird(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y); ctx.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = (Math.PI / 5) * i - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}

function drawSky(ctx, p, changed) {
  const g = ctx.createLinearGradient(0, 0, 0, 270);
  g.addColorStop(0, p.skyTop); g.addColorStop(1, p.skyBottom);
  rect(ctx, 0, 0, PANEL_W, 272, g);
  circle(ctx, 492, 58, 46, p.sunGlow);
  circle(ctx, 492, 58, 27, p.sun);
  if (p.dusk) {
    const stars = [[40, 40], [120, 26], [210, 48], [330, 30], [400, 84], [70, 110], [520, 120], [262, 96]];
    for (const [x, y] of stars) star(ctx, x, y, 4, "rgba(255,244,200,.85)");
    if (changed.has("star")) star(ctx, 470, 52, 9, "#fff3b0");
  }
  const cloudFill = p.dusk ? "rgba(90,80,120,.75)" : "rgba(255,255,255,.92)";
  cloud(ctx, 120, 52, 1, cloudFill);
  if (!changed.has("cloud")) cloud(ctx, 300, 58, 1.15, cloudFill);
  cloud(ctx, 452, 118, 0.8, cloudFill);
  const birdColour = p.dusk ? "#232c47" : "#33506e";
  if (!changed.has("gull")) bird(ctx, 96, 92, 1, birdColour);
  bird(ctx, 196, 116, 0.8, birdColour);
  bird(ctx, 352, 96, 0.9, birdColour);
  if (!changed.has("bird")) bird(ctx, 432, 66, 1.1, birdColour);
  // distant hills
  ctx.fillStyle = p.hills;
  ctx.beginPath(); ctx.moveTo(0, 272);
  ctx.quadraticCurveTo(90, 196, 190, 246); ctx.quadraticCurveTo(300, 190, 410, 240);
  ctx.quadraticCurveTo(500, 206, 560, 244); ctx.lineTo(560, 272); ctx.closePath(); ctx.fill();
}

function drawHouse(ctx, p, x, roof, wall, opts) {
  rect(ctx, x, 196, 88, 72, wall);
  tri(ctx, x - 8, 198, x + 44, 158, x + 96, 198, roof);
  rect(ctx, x + 10, 166, 13, 26, "#9a6a4a"); // chimney
  if (opts.smoke) {
    ctx.fillStyle = "rgba(255,255,255,.75)";
    for (const [dx, dy, r] of [[16, 156, 7], [22, 142, 9], [30, 126, 11]]) circle(ctx, x + dx, dy, r, ctx.fillStyle);
  }
  const win = (wx, lit) => {
    rect(ctx, wx, 196, 22, 24, lit ? "#ffd94d" : (p.dusk ? "#ffd94d" : "#bfe3f2"));
    ctx.strokeStyle = "#7a5230"; ctx.lineWidth = 2.5; ctx.strokeRect(wx, 196, 22, 24);
    ctx.beginPath(); ctx.moveTo(wx + 11, 196); ctx.lineTo(wx + 11, 220); ctx.stroke();
  };
  win(x + 12, false);
  win(x + 54, opts.litWindow);
  rect(ctx, x + 34, 230, 22, 38, opts.door); // door
  circle(ctx, x + 51, 250, 2.6, "#ffd94d");
  rect(ctx, x + 6, 222, 76, 5, "rgba(0,0,0,.12)"); // shadow line
}

function drawTown(ctx, p, changed) {
  rect(ctx, 0, 268, PANEL_W, 26, p.sand); // promenade
  const houses = [104, 204, 304, 404];
  houses.forEach((x, i) => {
    drawHouse(ctx, p, x, p.roofs[i], p.walls[i], {
      smoke: i === 0 && !changed.has("smoke"),
      litWindow: i === 2 && (p.dusk ? !changed.has("window") : changed.has("window")),
      door: i === 1 && changed.has("door") ? "#2a9d8f" : "#8a4a2a",
    });
  });
  // market stall with striped awning in front of the second cottage
  const awningA = changed.has("awning") ? "#7a6fb0" : "#e0533a";
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#fdf6e3" : awningA;
    ctx.beginPath();
    ctx.moveTo(196 + i * 14, 252); ctx.lineTo(210 + i * 14, 252);
    ctx.lineTo(214 + i * 14, 268); ctx.lineTo(200 + i * 14, 268);
    ctx.closePath(); ctx.fill();
  }
  rect(ctx, 200, 268, 76, 18, "#a9743f");
  for (let i = 0; i < 7; i++) circle(ctx, 210 + i * 10, 264, 5, ["#e0533a", "#f2994a", "#57c785"][i % 3]);
  // lamp posts with harbour lanterns
  for (const x of [200, 396]) {
    rect(ctx, x - 2, 246, 4, 44, "#33506e");
    const lit = !(x === 200 && changed.has("lantern"));
    if (lit) circle(ctx, x, 240, 15, "rgba(255,217,77,.35)");
    circle(ctx, x, 240, 7, lit ? "#ffd94d" : "#8a97a5");
    tri(ctx, x - 9, 236, x, 226, x + 9, 236, "#33506e");
  }
  // tree with optional apples
  rect(ctx, 60, 244, 11, 34, p.trunk);
  for (const [dx, dy, r] of [[0, 0, 34], [-24, 14, 24], [24, 14, 24], [0, -22, 26]])
    circle(ctx, 66 + dx, 228 + dy, r, p.tree);
  if (changed.has("apples"))
    for (const [dx, dy] of [[-18, -6], [10, -20], [22, 10], [-6, 16], [2, -2], [-26, 16]])
      circle(ctx, 66 + dx, 228 + dy, 5, "#e0533a");
  // lighthouse on the right
  for (let i = 0; i < 4; i++) rect(ctx, 490 + i * 1.5, 140 + i * 32, 36 - i * 3, 32, i % 2 ? "#e0533a" : "#fdf6e3");
  rect(ctx, 486, 268, 44, 8, "#8a97a5");
  rect(ctx, 496, 112, 24, 28, "#33506e");
  circle(ctx, 508, 126, 9, "#ffd94d");
  tri(ctx, 492, 112, 508, 92, 524, 112, "#b3541e");
  rect(ctx, 506, 74, 3, 22, "#33506e");
  tri(ctx, 509, 74, 509, 90, 530, 82, changed.has("flag") ? p.flagAlt : p.flag);
  // flower boxes along the promenade
  for (let i = 0; i < 26; i++)
    circle(ctx, 18 + i * 21, 286, 3.4, ["#e86a92", "#ffd94d", "#ffffff", "#f2994a"][i % 4]);
}

function drawSea(ctx, p, changed) {
  const g = ctx.createLinearGradient(0, 294, 0, PANEL_H);
  g.addColorStop(0, p.seaTop); g.addColorStop(1, p.seaBottom);
  rect(ctx, 0, 294, PANEL_W, PANEL_H - 294, g);
  ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.lineCap = "round";
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 9; i++) {
      const x = 24 + i * 62 + (row % 2) * 28, y = 312 + row * 27;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 9, y - 5, x + 18, y); ctx.stroke();
    }
  // big sailing boat
  const sailFill = changed.has("sail") ? p.sailAlt : p.sail;
  rect(ctx, 146, 252, 4, 66, "#6e4a2a");
  tri(ctx, 152, 256, 152, 314, 196, 314, sailFill);
  tri(ctx, 144, 264, 144, 314, 112, 314, sailFill);
  ctx.fillStyle = p.boatHull;
  ctx.beginPath(); ctx.moveTo(102, 318); ctx.lineTo(204, 318); ctx.lineTo(188, 340); ctx.lineTo(118, 340);
  ctx.closePath(); ctx.fill();
  rect(ctx, 102, 314, 102, 6, "#c65a3a");
  // small boat
  rect(ctx, 298, 336, 3, 34, "#6e4a2a");
  tri(ctx, 303, 340, 303, 368, 330, 368, p.sail);
  ctx.fillStyle = "#a84a63";
  ctx.beginPath(); ctx.moveTo(278, 370); ctx.lineTo(336, 370); ctx.lineTo(326, 384); ctx.lineTo(288, 384);
  ctx.closePath(); ctx.fill();
  // buoy
  circle(ctx, 392, 330, 11, changed.has("buoy") ? "#57c785" : "#e0533a");
  rect(ctx, 381, 326, 22, 7, "#fdf6e3");
  circle(ctx, 392, 314, 4, "#ffd94d");
  // dock with crates and barrels
  rect(ctx, 418, 362, 142, 10, "#8a5a34");
  for (let i = 0; i < 5; i++) rect(ctx, 428 + i * 28, 372, 7, 34, "#6e4a2a");
  const crate = (x, y) => {
    rect(ctx, x, y, 34, 30, "#c99a5b");
    ctx.strokeStyle = "#8a5a34"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 34, 30);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34, y + 30);
    ctx.moveTo(x + 34, y); ctx.lineTo(x, y + 30); ctx.stroke();
  };
  crate(428, 332);
  if (!changed.has("crate")) crate(466, 332);
  crate(447, 304);
  for (const x of [516, 540]) {
    rect(ctx, x - 11, 330, 22, 32, "#a9743f");
    rect(ctx, x - 11, 338, 22, 4, "#6e4a2a"); rect(ctx, x - 11, 352, 22, 4, "#6e4a2a");
  }
}

export function drawScene(ctx, palette, changedIds) {
  const changed = new Set(changedIds);
  drawSky(ctx, palette, changed);
  drawTown(ctx, palette, changed);
  drawSea(ctx, palette, changed);
}
