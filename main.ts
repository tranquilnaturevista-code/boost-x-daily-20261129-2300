// Entry program for a make.fun boost-posts bounty (Node 22, standard library
// only). Bounty: boost-x-daily-20261129-2300 — four quote posts on X; the
// score comes from each post's reposts, quotes and likes (2 points per repost
// or quote, 1 per like). The entry is the posts themselves: four posts of our
// own on X, all from the one public account @TNaturevista, each quoting a
// different one of make.fun's newest posts on x.com/makefunai, each carrying
// @makefunai, the referral link and the play code in its own words. All this
// program does is copy POSTS.json from the repository root to /output/POSTS.json
// and exit 0. Nothing it writes is scored: the house reads POSTS.json from the
// repository and the posts' reposts, quotes and likes from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_PATH = join(BOT_DIR, 'POSTS.json');

// Validate POSTS.json before copying: it must be {"posts": [...]} holding
// 1-4 URL strings. An invalid file fails loudly instead of shipping a broken
// entry; a valid file is copied byte-for-byte exactly as before.
try {
  const data = JSON.parse(readFileSync(POSTS_PATH, 'utf8'));
  const posts = (data as { posts?: unknown }).posts;
  if (
    !Array.isArray(posts) ||
    posts.length < 1 ||
    posts.length > 4 ||
    !posts.every((p) => typeof p === 'string' && p.startsWith('http'))
  ) {
    throw new Error('POSTS.json must be {"posts": [...]} with 1-4 URL strings');
  }
} catch (err) {
  console.error(`Invalid POSTS.json in ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POSTS_PATH, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
