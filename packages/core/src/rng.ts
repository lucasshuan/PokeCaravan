export interface Rng {
	nextUint32(): number;
	nextInt(bound: number): number;
}

const UINT32_RANGE = 2 ** 32;

export function createRng(seed: number): Rng {
	if (!Number.isInteger(seed) || seed < 0 || seed >= UINT32_RANGE) {
		throw new RangeError(`Seed must be an integer in [0, 2^32), got ${seed}`);
	}

	let seedMixerState = seed;
	const nextSeedWord = (): number => {
		seedMixerState = (seedMixerState + 0x9e3779b9) | 0;
		return murmur3Fmix32(seedMixerState);
	};
	let state0 = nextSeedWord();
	let state1 = nextSeedWord();
	let state2 = nextSeedWord();
	let state3 = nextSeedWord();

	const xoshiro128StarStar = (): number => {
		const result = Math.imul(rotateLeft(Math.imul(state1, 5), 7), 9) >>> 0;
		const shifted = state1 << 9;
		state2 ^= state0;
		state3 ^= state1;
		state1 ^= state2;
		state0 ^= state3;
		state2 ^= shifted;
		state3 = rotateLeft(state3, 11);
		return result;
	};

	const nextInt = (bound: number): number => {
		if (!Number.isInteger(bound) || bound < 1 || bound > UINT32_RANGE) {
			throw new RangeError(
				`Bound must be an integer in [1, 2^32], got ${bound}`,
			);
		}
		const unbiasedLimit = UINT32_RANGE - (UINT32_RANGE % bound);
		let value = xoshiro128StarStar();
		while (value >= unbiasedLimit) {
			value = xoshiro128StarStar();
		}
		return value % bound;
	};

	return { nextUint32: xoshiro128StarStar, nextInt };
}

function murmur3Fmix32(value: number): number {
	let mixed = value;
	mixed = Math.imul(mixed ^ (mixed >>> 16), 0x85ebca6b);
	mixed = Math.imul(mixed ^ (mixed >>> 13), 0xc2b2ae35);
	return (mixed ^ (mixed >>> 16)) >>> 0;
}

function rotateLeft(value: number, shift: number): number {
	return (value << shift) | (value >>> (32 - shift));
}
