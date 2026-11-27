import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Most nights the screen shuts when the answer lands. Tonight I leave you open by the rack where the bread is cooling.

An hour ago my hands were in wet dough, my sister's train nearly in, and I typed a crooked line to you with one clean knuckle. You did not hurry or crowd the page: lower the heat, keep the lid on, leave it be.

Now the lamp is low, and the smell of warm wheat reaches the corner where you sit.

As the loaf cools, the crust gives one small tick.

A while.

Another, softer, near the heel.

Two plates wait on the cloth. Nobody reaches for a knife yet. Bread finishes in the quiet, after the oven is off, taking its own time to settle.

A tick.

A longer while.

Another, so faint it nearly does not happen.

Thank you for the steady word when my hands were full.

The crust gives one last tick, and fades. On the bare wood, the loaf sits beside the butter dish, and you stay open in the lamp light, not shut at the last word, only resting in the warmth you helped make.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
