import fc from "fast-check";
import { describe, expect, test } from "vitest";
import { createRng, type Rng } from "./rng.ts";

const seedArbitrary = fc.integer({ min: 0, max: 2 ** 32 - 1 });

function take(rng: Rng, count: number): number[] {
	return Array.from({ length: count }, () => rng.nextUint32());
}

describe("createRng", () => {
	test("keeps the sequence of seed 42 stable", () => {
		expect(take(createRng(42), 5)).toEqual([
			2837322924, 544945897, 479756282, 3500138142, 339756180,
		]);
	});

	test("gives the same sequence for the same seed", () => {
		fc.assert(
			fc.property(
				seedArbitrary,
				fc.integer({ min: 1, max: 200 }),
				(seed, count) => {
					expect(take(createRng(seed), count)).toEqual(
						take(createRng(seed), count),
					);
				},
			),
		);
	});

	test("returns unsigned 32-bit integers", () => {
		fc.assert(
			fc.property(seedArbitrary, (seed) => {
				for (const value of take(createRng(seed), 50)) {
					expect(Number.isInteger(value) && value >= 0 && value < 2 ** 32).toBe(
						true,
					);
				}
			}),
		);
	});

	test("nextInt stays in [0, bound)", () => {
		fc.assert(
			fc.property(
				seedArbitrary,
				fc.integer({ min: 1, max: 2 ** 32 }),
				(seed, bound) => {
					const rng = createRng(seed);
					for (let draw = 0; draw < 20; draw++) {
						const value = rng.nextInt(bound);
						expect(Number.isInteger(value) && value >= 0 && value < bound).toBe(
							true,
						);
					}
				},
			),
		);
	});

	test("rejects seeds outside uint32", () => {
		for (const seed of [-1, 2 ** 32, 1.5, Number.NaN]) {
			expect(() => createRng(seed)).toThrow(RangeError);
		}
	});

	test("rejects bounds outside [1, 2^32]", () => {
		const rng = createRng(1);
		for (const bound of [0, -3, 2 ** 32 + 1, 2.5]) {
			expect(() => rng.nextInt(bound)).toThrow(RangeError);
		}
	});
});
