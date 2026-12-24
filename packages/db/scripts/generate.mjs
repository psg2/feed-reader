import { execFileSync } from "node:child_process";
import { readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const meta = join(import.meta.dirname, "../drizzle/meta");

execFileSync("drizzle-kit", ["generate", ...process.argv.slice(2)], {
	stdio: "inherit",
});

// drizzle-kit diffs the schema against the newest snapshot only; each older one is 12k lines of dead JSON.
const snapshots = readdirSync(meta)
	.filter((file) => file.endsWith("_snapshot.json"))
	.sort();
for (const stale of snapshots.slice(0, -1)) rmSync(join(meta, stale));
