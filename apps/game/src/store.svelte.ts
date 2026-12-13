import contentPack from "@pokecaravan/content-pokemon/pack.json" with {
	type: "json",
};
import { loadContentPack, type Species } from "@pokecaravan/core";

export const BOARD_SIZE = { columns: 5, rows: 5 } as const;

export interface Piece {
	readonly species: Species;
	readonly column: number;
	readonly row: number;
}

const pack = loadContentPack(contentPack);
const [firstSpecies] = pack.species;
if (firstSpecies === undefined) {
	throw new Error(`Content pack "${pack.id}" has no species`);
}

export const gameState = $state<{ piece: Piece }>({
	piece: { species: firstSpecies, column: 2, row: 2 },
});
