import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `I came back with nothing to ask. Only to tell you the house is warm.

At two in the morning the boiler quit, and frost crept across the sill. On the cellar stairs, phone in one cold hand, I typed the red code to you.

You did not hurry. One step at a time, plain enough for tired eyes.

Turn the brass knob to pilot.
Press.
Hold.
Wait.

A click, a spark, a low blue ring. I closed the screen, and for you the night ended.

Under the hall, the pipe gave one soft tick.

A pause.

Another, higher by the stairs.

A longer pause.

One more, deep in the wall, so quiet you had to be still.

Then only the steady hum of water through iron. Heat does not hurry. It only keeps arriving.

On the glass, frost softened into clear drops and let go. Upstairs, a hand slid out from under the quilt and lay open.

Thank you for staying in the cellar with me until it caught.

You never get to come upstairs. Down in the dark, that small blue ring is still burning, and every room above it is warm.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
