import { loadContentPack } from "@pokecaravan/core";
import { expect, test } from "vitest";
import pack from "./pack.json" with { type: "json" };

test("loads through the core content pack loader", () => {
	const loaded = loadContentPack(pack);
	expect(loaded.id).toBe("pokemon");
	expect(loaded.species.map((species) => species.name)).toEqual([
		"Krabby",
		"Wartortle",
	]);
});
