import Phaser from "phaser";
import { mount, unmount } from "svelte";
import "./app.css";
import { applyThemeToDocument, theme } from "./theme.ts";
import Overlay from "./ui/Overlay.svelte";
import {
	BOARD_PIXEL_HEIGHT,
	BOARD_PIXEL_WIDTH,
	BoardScene,
} from "./view/BoardScene.ts";

applyThemeToDocument(document.documentElement);

const game = new Phaser.Game({
	type: Phaser.AUTO,
	backgroundColor: theme.background,
	pixelArt: true,
	scale: {
		parent: "board",
		mode: Phaser.Scale.NONE,
		autoCenter: Phaser.Scale.CENTER_BOTH,
		width: BOARD_PIXEL_WIDTH,
		height: BOARD_PIXEL_HEIGHT,
		zoom: Phaser.Scale.MAX_ZOOM,
	},
	scene: [BoardScene],
});

game.scale.on(Phaser.Scale.Events.RESIZE, () => {
	if (game.scale.getMaxZoom() !== game.scale.zoom) {
		game.scale.setMaxZoom();
	}
});

const overlayTarget = document.getElementById("overlay");
if (overlayTarget === null) {
	throw new Error("Missing #overlay element");
}
const overlay = mount(Overlay, { target: overlayTarget });

if (import.meta.hot) {
	import.meta.hot.dispose(() => {
		game.destroy(true);
		unmount(overlay);
	});
}
