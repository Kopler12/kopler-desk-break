import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Seven-Day Desk-Break Plan: 5 min a day, no equipment, at your desk. Move slowly, stop if anything hurts. End each day: 3 slow breaths, in 4s, out 6s.
Day 1, 9:30am, neck: ear to shoulder, hold 15s each side; shoulder rolls, 10 backward.
Day 2, 10:30am, eyes: look at least 20 feet away, 20s, 3 times; blink slowly 10 times; rest closed eyes 30s.
Day 3, 11:30am, shoulders: squeeze shoulder blades, hold 5s, 10 times; cross-body arm stretch, 20s each arm.
Day 4, 1:30pm, posture: sit tall, chin tuck, hold 5s, 10 times; chest opener, hands behind back, hold 20s; stand, reach arms up, hold 10s.
Day 5, 2:30pm, back: seated twist, hold 20s each side; chair cat-cow, 8 slow rounds; side bend, hold 15s each side.
Day 6, 3:30pm, wrists: wrist circles, 10 each way; finger spread and fist, 10 times; prayer stretch, hold 20s.
Day 7, 4:30pm, full reset: favourite move from each day, 30s each; stand tall, roll shoulders 5 times.`;

if (PLAN.length < 1 || PLAN.length > 1000) {
  throw new Error(`Plan must be 1-1000 characters, got ${PLAN.length}.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`Wrote ${PLAN.length} characters to ${join(outDir, "entry.txt")}`);
