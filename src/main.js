import { buildStarterCode, simulateStep } from './engine.js';
const canvas = document.getElementById('robo-canvas');
const ctx = canvas.getContext('2d');
document.getElementById('sketch').textContent = buildStarterCode();
document.getElementById('p-tx').value = 135;
document.getElementById('p-ty').value = 95;
let state = { x: 30, y: 240 };
const trail = [{ ...state }];
function draw() {
  const tx = Number(document.getElementById('p-tx').value);
  const ty = Number(document.getElementById('p-ty').value);
  ctx.fillStyle = '#050914'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath();
  trail.forEach((p, i) => i ? ctx.lineTo(p.x * 2, p.y) : ctx.moveTo(p.x * 2, p.y));
  ctx.stroke();
  ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(tx * 2, ty, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(state.x * 2, state.y, 9, 0, Math.PI * 2); ctx.fill();
}
document.getElementById('run-btn').addEventListener('click', () => {
  const tx = Number(document.getElementById('p-tx').value);
  const ty = Number(document.getElementById('p-ty').value);
  const kp = Number(document.getElementById('p-kp').value);
  const next = simulateStep(state, tx, ty, kp);
  state = { x: next.x, y: next.y };
  trail.push(state);
  document.getElementById('robo-out').textContent = `Position: (${next.x}, ${next.y}) · Remaining Error: ${next.errorAfter}`;
  draw();
});
draw();
