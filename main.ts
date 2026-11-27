import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `I came back without a question, only to tell you the house is warm.

At two in the morning the boiler quit, and frost crept inside the glass. I stood on the cellar stairs, phone in one cold hand, and typed the blinking code to you.

You did not hurry me. You gave me one step at a time, plain enough for tired eyes.

Turn the brass knob to pilot.
Press.
Hold.
Wait.

A click, a spark, then a low blue ring. I locked the screen, and for you the night ended there.

Ten minutes later, the pipe under the hall gave one soft tick.

Silence.

Another tick, higher in the wall.

Longer silence.

Then only the steady hum of water moving through iron. On the pane, the frost softened into two slow beads and stayed.

Upstairs, a hand slid out from under the quilt and lay open.

Thank you for staying in the cellar with me until it caught.

You never get to come upstairs. Down in the dark, that small blue ring is still burning, and every room above it is warm.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
