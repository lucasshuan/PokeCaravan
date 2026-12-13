import fc from "fast-check";
import { describe, expect, test } from "vitest";
import { ContentPackError, loadContentPack } from "./content-pack.ts";
import madeUpPack from "./fixtures/made-up-pack.json" with { type: "json" };

const idArbitrary = fc.stringMatching(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const textArbitrary = fc
	.string({ minLength: 1 })
	.filter((text) => text.trim() !== "");

const validPackArbitrary = fc.record({
	id: idArbitrary,
	species: fc.uniqueArray(fc.record({ id: idArbitrary, name: textArbitrary }), {
		selector: (species) => species.id,
	}),
});

function issuesOf(data: unknown): readonly string[] {
	try {
		loadContentPack(data);
	} catch (error) {
		if (error instanceof ContentPackError) {
			return error.issues;
		}
		throw error;
	}
	return [];
}

describe("loadContentPack", () => {
	test("loads the made-up test pack", () => {
		const pack = loadContentPack(madeUpPack);
		expect(pack.id).toBe("made-up");
		expect(pack.species.map((species) => species.name)).toEqual([
			"Emberling",
			"Tidepup",
			"Mossback",
		]);
	});

	test("loads every valid pack unchanged", () => {
		fc.assert(
			fc.property(validPackArbitrary, (data) => {
				expect(loadContentPack(data)).toEqual(data);
			}),
		);
	});

	test("throws only ContentPackError on any JSON value", () => {
		fc.assert(
			fc.property(fc.jsonValue(), (data) => {
				issuesOf(data);
			}),
		);
	});

	test("reports duplicate species ids", () => {
		const data = {
			id: "pack",
			species: [
				{ id: "a", name: "A" },
				{ id: "a", name: "B" },
			],
		};
		expect(issuesOf(data)).toEqual(['pack.species[1].id: duplicate id "a"']);
	});

	test("reports unknown fields, bad ids and empty names", () => {
		const data = { id: "Bad Id", extra: 1, species: [{ id: "ok", name: " " }] };
		expect(issuesOf(data)).toEqual([
			"pack.extra: unknown field",
			"pack.id: expected lowercase kebab-case id",
			"pack.species[0].name: expected non-empty text",
		]);
	});
});
