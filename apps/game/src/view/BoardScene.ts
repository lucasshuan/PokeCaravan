import Phaser from "phaser";
import { BOARD_SIZE, gameState } from "../store.svelte.ts";
import { colorNumber } from "../theme.ts";

const CELL_SIZE = 32;
const BOARD_MARGIN = 8;

export const BOARD_PIXEL_WIDTH =
	BOARD_SIZE.columns * CELL_SIZE + 2 * BOARD_MARGIN;
export const BOARD_PIXEL_HEIGHT =
	BOARD_SIZE.rows * CELL_SIZE + 2 * BOARD_MARGIN;

export class BoardScene extends Phaser.Scene {
	constructor() {
		super("Board");
	}

	create(): void {
		this.drawGrid();
		this.drawPiece();
	}

	private drawGrid(): void {
		const grid = this.add.graphics();
		grid.fillStyle(colorNumber("line"));
		grid.fillRect(
			BOARD_MARGIN,
			BOARD_MARGIN,
			BOARD_SIZE.columns * CELL_SIZE + 1,
			BOARD_SIZE.rows * CELL_SIZE + 1,
		);
		grid.fillStyle(colorNumber("panel"));
		for (let row = 0; row < BOARD_SIZE.rows; row++) {
			for (let column = 0; column < BOARD_SIZE.columns; column++) {
				grid.fillRect(
					BOARD_MARGIN + column * CELL_SIZE + 1,
					BOARD_MARGIN + row * CELL_SIZE + 1,
					CELL_SIZE - 1,
					CELL_SIZE - 1,
				);
			}
		}
	}

	private drawPiece(): void {
		const { column, row } = gameState.piece;
		this.add.circle(
			BOARD_MARGIN + column * CELL_SIZE + CELL_SIZE / 2,
			BOARD_MARGIN + row * CELL_SIZE + CELL_SIZE / 2,
			CELL_SIZE * 0.375,
			colorNumber("gold"),
		);
	}
}
