import type { AuthoredPuzzle } from "@/types";
import { LIGHTNING_001_010 } from "./lightning-001-010";
import { LIGHTNING_011_020 } from "./lightning-011-020";
import { LIGHTNING_021_030 } from "./lightning-021-030";
import { LIGHTNING_031_040 } from "./lightning-031-040";
import { LIGHTNING_041_050 } from "./lightning-041-050";
import { LIGHTNING_051_060 } from "./lightning-051-060";
import { LIGHTNING_061_070 } from "./lightning-061-070";
import { LIGHTNING_071_080 } from "./lightning-071-080";
import { LIGHTNING_081_090 } from "./lightning-081-090";
import { LIGHTNING_091_100 } from "./lightning-091-100";
import { LIGHTNING_101_110 } from "./lightning-101-110";
import { LIGHTNING_111_120 } from "./lightning-111-120";
import { LIGHTNING_121_130 } from "./lightning-121-130";
import { LIGHTNING_131_140 } from "./lightning-131-140";
import { LIGHTNING_141_150 } from "./lightning-141-150";
import { LIGHTNING_151_160 } from "./lightning-151-160";
import { PUZZLES_001_010 } from "./puzzles-001-010";
import { PUZZLES_011_020 } from "./puzzles-011-020";
import { PUZZLES_021_030 } from "./puzzles-021-030";
import { PUZZLES_031_040 } from "./puzzles-031-040";
import { PUZZLES_041_050 } from "./puzzles-041-050";
import { PUZZLES_051_060 } from "./puzzles-051-060";
import { PUZZLES_061_070 } from "./puzzles-061-070";
import { PUZZLES_071_080 } from "./puzzles-071-080";
import { PUZZLES_081_090 } from "./puzzles-081-090";
import { PUZZLES_091_100 } from "./puzzles-091-100";
import { PUZZLES_101_110 } from "./puzzles-101-110";
import { PUZZLES_111_120 } from "./puzzles-111-120";
import { PUZZLES_121_130 } from "./puzzles-121-130";
import { PUZZLES_131_140 } from "./puzzles-131-140";
import { PUZZLES_141_150 } from "./puzzles-141-150";
import { PUZZLES_151_160 } from "./puzzles-151-160";

const LIGHTNING_BY_NUMBER = new Map(
  [
    ...LIGHTNING_001_010,
    ...LIGHTNING_011_020,
    ...LIGHTNING_021_030,
    ...LIGHTNING_031_040,
    ...LIGHTNING_041_050,
    ...LIGHTNING_051_060,
    ...LIGHTNING_061_070,
    ...LIGHTNING_071_080,
    ...LIGHTNING_081_090,
    ...LIGHTNING_091_100,
    ...LIGHTNING_101_110,
    ...LIGHTNING_111_120,
    ...LIGHTNING_121_130,
    ...LIGHTNING_131_140,
    ...LIGHTNING_141_150,
    ...LIGHTNING_151_160,
  ].map((entry) => [entry.number, entry.lightning]),
);

/**
 * Pre-authored daily puzzles, ordered by puzzle number. Puzzle N runs on
 * launch date + (N - 1) days. Server-only: import via lib/puzzles/server.
 */
export const PUZZLE_BANK: readonly AuthoredPuzzle[] = [
  ...PUZZLES_001_010,
  ...PUZZLES_011_020,
  ...PUZZLES_021_030,
  ...PUZZLES_031_040,
  ...PUZZLES_041_050,
  ...PUZZLES_051_060,
  ...PUZZLES_061_070,
  ...PUZZLES_071_080,
  ...PUZZLES_081_090,
  ...PUZZLES_091_100,
  ...PUZZLES_101_110,
  ...PUZZLES_111_120,
  ...PUZZLES_121_130,
  ...PUZZLES_131_140,
  ...PUZZLES_141_150,
  ...PUZZLES_151_160,
].map(
  (puzzle) => {
    const lightning = LIGHTNING_BY_NUMBER.get(puzzle.number);
    return lightning ? { ...puzzle, lightning } : puzzle;
  },
);
