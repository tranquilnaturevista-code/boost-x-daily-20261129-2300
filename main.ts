// Entry program for a make.fun boost-posts bounty (Node 22, standard library
// only). The entry is the posts themselves: four posts of our own on X, all
// from the one public account @TNaturevista, each quoting a different one of
// make.fun's newest posts on x.com/makefunai, each carrying @makefunai, the
// referral link and the play code in its own words. All this program does is
// copy POSTS.json from the repository root to /output/POSTS.json and exit 0.
// Nothing it writes is scored: the house reads POSTS.json from the submitted
// repository and the posts' reposts, quotes and likes from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
