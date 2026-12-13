<script lang="ts">
import { gameState } from "../store.svelte.ts";
</script>

<p class="piece-name">{gameState.piece.species.name}</p>

<style>
	.piece-name {
		margin: 0;
		padding: 0.5rem 1rem;
		border: 1px solid var(--line);
		border-radius: 0.5rem;
		background: var(--panel);
		color: var(--gold);
		font-weight: 700;
	}
</style>
