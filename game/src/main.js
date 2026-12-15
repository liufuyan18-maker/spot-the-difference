// Boot, mouse/keyboard input, and screenshot presets (?shot=1..4) that stage a
// mid-game moment so the entry screenshots show real gameplay.
import { PANEL_W, PANEL_H, LEVELS } from "./config.js";
import { state, startLevel, guess, useHint, toggleSound, render, updateHud, animate } from "./game.js";

function panelPoint(canvas, event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * PANEL_W,
    y: ((event.clientY - r.top) / r.height) * PANEL_H,
  };
}
for (const id of ["left", "right"]) {
  const canvas = document.getElementById(id);
  canvas.addEventListener("click", (e) => {
    const p = panelPoint(canvas, e);
    guess(p.x, p.y);
  });
}
document.getElementById("hintBtn").addEventListener("click", useHint);
document.getElementById("restartBtn").addEventListener("click", () => startLevel(state.levelIndex));
document.getElementById("soundBtn").addEventListener("click", toggleSound);

const STEP = 14;
window.addEventListener("keydown", (e) => {
  const c = state.crosshair;
  const moves = { ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP] };
  if (moves[e.key]) {
    c.visible = true;
    c.x = Math.min(PANEL_W - 4, Math.max(4, c.x + moves[e.key][0]));
    c.y = Math.min(PANEL_H - 4, Math.max(4, c.y + moves[e.key][1]));
    render();
    e.preventDefault();
  } else if (e.key === "Enter" || e.key === " ") {
    if (c.visible) { guess(c.x, c.y); e.preventDefault(); }
  } else if (e.key === "h" || e.key === "H") useHint();
  else if (e.key === "r" || e.key === "R") startLevel(state.levelIndex);
});

// Stage a believable mid-game frame for screenshots: some differences already ringed,
// several still hiding, the remaining counter and clock mid-count.
function stageShot(n) {
  const plans = {
    1: { level: 0, found: 2, secondsLeft: 84, score: 200, mistakes: 1 },
    2: { level: 1, found: 3, secondsLeft: 97, score: 640, mistakes: 2 },
    3: { level: 2, found: 4, secondsLeft: 121, score: 1180, mistakes: 1, hint: true },
    4: { level: 1, found: 5, secondsLeft: 41, score: 920, mistakes: 3 },
  };
  const plan = plans[n];
  if (!plan) return false;
  startLevel(plan.level, false);
  clearInterval(state.timerId); // freeze the clock for the shot
  const diffs = LEVELS[plan.level].differences;
  diffs.slice(0, plan.found).forEach((d) => {
    state.found.add(d.id);
    state.popAt.set(d.id, performance.now() - 1000);
  });
  state.secondsLeft = plan.secondsLeft;
  state.score = plan.score;
  state.mistakes = plan.mistakes;
  if (plan.hint) {
    state.hintsLeft = LEVELS[plan.level].hints - 1;
    state.hintId = diffs[plan.found].id;
    state.hintUntil = performance.now() + 60000;
  }
  updateHud(plan.hint ? "The dashed ring is hiding a difference…" : undefined);
  render();
  return true;
}

const shot = new URLSearchParams(location.search).get("shot");
if (!stageShot(Number(shot))) startLevel(0, false);
animate();
