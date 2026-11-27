import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `For a year my neighbor and I only nodded across the cedar fence. Neither of us had the other's language.

In October, when the persimmon branch hung over her yard, I asked you for one plain line to tell her the fruit was hers.

You gave me six words, set out slow, syllable by syllable, while I practiced at the sink.

That evening I said them over the fence. She stood still, touched the branch, and smiled. I went in and closed the screen.

You did not see the next dusk.

A clay bowl sat on the post, a folded cloth tucked over its rim. Inside, four steamed buns, still warm through the paper.

A bowl on the post.
A week.
Three persimmons on the post.

Then a small pot of plum tea, a sprig of mint laid beside the lid.

A dish.
A longer week.
A dish, washed and dry.

Neither of us has learned much more of the other's speech. We have not needed to.

Thank you for the six words.

You never saw the yard. You did not know you had turned a fence post into a table.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
