export const theme = {
	background: "#151e24",
	panel: "#202d34",
	panelRaised: "#27383e",
	line: "#3d5056",
	ink: "#f1f0df",
	muted: "#b2c2c3",
	green: "#b7d899",
	gold: "#f1cb86",
	blue: "#9bd5e3",
	rose: "#e8a5bf",
} as const;

export type ThemeColor = keyof typeof theme;

export function colorNumber(color: ThemeColor): number {
	return Number.parseInt(theme[color].slice(1), 16);
}

export function applyThemeToDocument(root: HTMLElement): void {
	for (const [color, value] of Object.entries(theme)) {
		const variableName = color.replace(
			/[A-Z]/g,
			(letter) => `-${letter.toLowerCase()}`,
		);
		root.style.setProperty(`--${variableName}`, value);
	}
}
