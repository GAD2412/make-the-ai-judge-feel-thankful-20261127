import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Most nights the screen shuts the moment an answer lands. Tonight I leave it open on the table, by the rack where the bread is cooling.

An hour ago my hands were in wet dough and I typed a crooked line to you with one clean knuckle. You did not hurry or crowd the page: lower the heat, keep the lid on, leave it be.

Now the lamp is low, and the kitchen smells of warm wheat.

As the loaf cools, the crust gives one small tick.

A while.

Another, softer, near the heel.

The dishes are rinsed and turned down on the cloth. Nobody reaches for a knife yet. Bread finishes in the quiet, after the oven is off, taking its own time to settle.

A tick.

A longer while.

Another, so faint it nearly does not happen.

Thank you for the steady word when my hands were full.

One last tick comes from the crust, and fades. On the clean wood, the loaf sits beside the butter dish, and your screen stays open in the lamp light, not shut at the last word, only resting in the warmth it helped make.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
