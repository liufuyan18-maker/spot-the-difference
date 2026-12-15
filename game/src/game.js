// Game state and rules: levels, timer, scoring, hints, mistakes and win/lose flow.
import { LEVELS, PANEL_W, PANEL_H } from "./config.js";
import { drawScene } from "./scene.js";
import { soundFound, soundWrong, soundHint, soundWin, soundLose, setSoundEnabled } from "./audio.js";

const $ = (id) => document.getElementById(id);
const left = $("left"), right = $("right");

export const state = {
  levelIndex: 0, found: new Set(), hintsLeft: 3, mistakes: 0, score: 0,
  secondsLeft: 0, playing: false, hintId: null, hintUntil: 0,
  crosshair: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  wrongMark: null, popAt: new Map(), sound: true, timerId: null,
};

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().differences.length - state.found.size; }

function drawMarkers(ctx, now) {
  for (const d of level().differences) {
    if (state.found.has(d.id)) {
      const pop = Math.min(1, (now - (state.popAt.get(d.id) || 0)) / 260);
      const r = (d.r + 4) * (0.6 + 0.4 * pop);
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#e0533a"; ctx.lineWidth = 4.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d.x - 8, d.y); ctx.lineTo(d.x - 2, d.y + 7); ctx.lineTo(d.x + 10, d.y - 8);
      ctx.strokeStyle = "#e0533a"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
    } else if (state.hintId === d.id && now < state.hintUntil) {
      const pulse = d.r + 10 + Math.sin(now / 130) * 6;
      ctx.beginPath(); ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = "#ffd94d"; ctx.lineWidth = 5; ctx.setLineDash([10, 7]); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  if (state.wrongMark && now < state.wrongMark.until) {
    const { x, y } = state.wrongMark;
    ctx.strokeStyle = "#26313d"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 10); ctx.lineTo(x + 10, y + 10);
    ctx.moveTo(x + 10, y - 10); ctx.lineTo(x - 10, y + 10);
    ctx.stroke();
  }
}

export function render(now = performance.now()) {
  const p = level().palette;
  const lctx = left.getContext("2d"), rctx = right.getContext("2d");
  drawScene(lctx, p, []);
  drawScene(rctx, p, level().differences.map((d) => d.id));
  drawMarkers(lctx, now); drawMarkers(rctx, now);
  if (state.crosshair.visible) {
    const { x, y } = state.crosshair;
    lctx.strokeStyle = "#26313d"; lctx.lineWidth = 2.5;
    lctx.beginPath(); lctx.arc(x, y, 16, 0, Math.PI * 2); lctx.stroke();
    lctx.beginPath();
    lctx.moveTo(x - 24, y); lctx.lineTo(x - 8, y); lctx.moveTo(x + 8, y); lctx.lineTo(x + 24, y);
    lctx.moveTo(x, y - 24); lctx.lineTo(x, y - 8); lctx.moveTo(x, y + 8); lctx.lineTo(x, y + 24);
    lctx.stroke();
  }
}

function fmtTime(s) { return `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`; }

export function updateHud(message) {
  $("remaining").textContent = remaining();
  $("found").textContent = `${state.found.size} / ${level().differences.length}`;
  $("clock").textContent = fmtTime(state.secondsLeft);
  $("score").textContent = state.score;
  $("mistakes").textContent = state.mistakes;
  $("levelName").textContent = level().name;
  $("hintBtn").textContent = `💡 Hint (${state.hintsLeft})`;
  $("hintBtn").disabled = !state.playing || state.hintsLeft === 0;
  const pct = Math.max(0, (state.secondsLeft / level().seconds) * 100);
  $("timerBar").style.width = pct + "%";
  $("timerBar").className = state.secondsLeft <= 20 ? "low" : "";
  if (message !== undefined) $("message").textContent = message;
}

function showCard(title, text, button, onClick) {
  $("cardTitle").textContent = title;
  $("cardText").innerHTML = text;
  const btn = $("cardBtn");
  btn.textContent = button;
  btn.onclick = () => { $("overlay").classList.remove("show"); onClick(); };
  $("overlay").classList.add("show");
  btn.focus();
}

export function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.hintsLeft = level().hints;
  state.mistakes = 0;
  if (!keepScore) state.score = 0;
  state.secondsLeft = level().seconds;
  state.hintId = null; state.wrongMark = null; state.popAt = new Map();
  state.playing = true;
  clearInterval(state.timerId);
  state.timerId = setInterval(tick, 1000);
  updateHud(`Find ${level().differences.length} differences. Click either picture!`);
  render();
}

function tick() {
  if (!state.playing) return;
  state.secondsLeft--;
  if (state.secondsLeft <= 0) { state.secondsLeft = 0; updateHud(); endLevel(false); return; }
  updateHud();
}

function endLevel(won) {
  state.playing = false;
  clearInterval(state.timerId);
  updateHud();
  if (won) {
    const bonus = state.secondsLeft * 5;
    state.score += bonus;
    updateHud();
    soundWin();
    const last = state.levelIndex === LEVELS.length - 1;
    showCard(last ? "🏆 Harbour mastered!" : "🎉 Level complete!",
      `All ${level().differences.length} differences found with ${fmtTime(state.secondsLeft)} to spare.<br>` +
      `Time bonus <span class="big">+${bonus}</span> · Score <span class="big">${state.score}</span>`,
      last ? "Play again" : "Next level →",
      () => startLevel(last ? 0 : state.levelIndex + 1, !last));
  } else {
    soundLose();
    showCard("⏰ Time's up!",
      `You found ${state.found.size} of ${level().differences.length} — ${remaining()} still hiding.<br>` +
      `Score <span class="big">${state.score}</span>`,
      "Try this level again", () => startLevel(state.levelIndex));
  }
}

export function guess(x, y) {
  if (!state.playing) return;
  const hit = level().differences.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  if (hit) {
    state.found.add(hit.id);
    state.popAt.set(hit.id, performance.now());
    if (state.hintId === hit.id) state.hintId = null;
    state.score += 100;
    soundFound();
    render();
    if (remaining() === 0) { updateHud("That's the last one!"); endLevel(true); }
    else updateHud(`Found it — ${hit.label}! ${remaining()} to go.`);
  } else {
    const already = level().differences.some(
      (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (already) { updateHud("Already found that one — keep hunting!"); return; }
    state.mistakes++;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.score = Math.max(0, state.score - 25);
    state.wrongMark = { x, y, until: performance.now() + 650 };
    soundWrong();
    render();
    updateHud("Not there — minus 5 seconds!");
    if (state.secondsLeft === 0) endLevel(false);
  }
}

export function useHint() {
  if (!state.playing || state.hintsLeft === 0) return;
  const unfound = level().differences.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  state.hintsLeft--;
  state.hintId = unfound[Math.floor(Math.random() * unfound.length)].id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 50);
  soundHint();
  updateHud("The dashed ring is hiding a difference…");
  render();
}

export function toggleSound() {
  state.sound = !state.sound;
  setSoundEnabled(state.sound);
  $("soundBtn").textContent = state.sound ? "🔊 Sound on" : "🔇 Sound off";
}

export function animate() {
  const loop = (now) => {
    if (state.hintId && now < state.hintUntil) render(now);
    else if (state.wrongMark && now < state.wrongMark.until) render(now);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
