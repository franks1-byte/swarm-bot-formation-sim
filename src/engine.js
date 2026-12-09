export const SKETCH_META = { slug: 'swarm-bot-formation-sim', board: 'ESP32-S3 Swarm Nodes', mode: 'SWARM_FLOCK' };
export function simulateStep(state, targetX, targetY, kp = 18) {
  const dx = targetX - state.x;
  const dy = targetY - state.y;
  const dist = Math.hypot(dx, dy);
  const gain = Math.min(0.65, Math.max(0.05, kp / 60));
  const nx = state.x + dx * gain;
  const ny = state.y + dy * gain;
  const err = Math.hypot(targetX - nx, targetY - ny);
  return { x: Math.round(nx * 100) / 100, y: Math.round(ny * 100) / 100, distBefore: Math.round(dist * 100) / 100, errorAfter: Math.round(err * 100) / 100 };
}
export function buildStarterCode() {
  return `// Swarm Bot Formation Controller (ESP32-S3 Swarm Nodes)\nconst float KP = 0.30;\nfloat curX = 0, curY = 0;\nvoid setup() { Serial.begin(115200); }\nvoid loop() {\n  float errX = 135.0 - curX, errY = 95.0 - curY;\n  curX += errX * KP; curY += errY * KP;\n  Serial.println(curX); delay(20);\n}`;
}
