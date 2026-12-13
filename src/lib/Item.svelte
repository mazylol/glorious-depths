<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		search: string;
		title: Snippet;
		shortDescription: Snippet;
		obtaining: Snippet;
		usage: Snippet;
	};

	let { search, title, shortDescription, obtaining, usage }: Props = $props();
	let card: HTMLButtonElement | undefined = $state();
	let dialog: HTMLDialogElement;
	const matches = $derived(
		!search.trim() ||
			(card?.textContent?.toLowerCase().includes(search.trim().toLowerCase()) ?? true)
	);
</script>

<div hidden={!matches}>
	<button
		bind:this={card}
		type="button"
		class="group block rounded-lg border border-white/10 bg-white/5 p-6 text-left transition hover:bg-white/10"
		aria-haspopup="dialog"
		onclick={() => dialog.showModal()}
	>
		{@render title()}
		{@render shortDescription()}
	</button>

	<dialog
		bind:this={dialog}
		aria-label="Item details"
		class="m-auto max-h-[85vh] w-[min(90vw,40rem)] overflow-y-auto rounded-lg bg-[#202325] p-6 text-white backdrop:bg-black/70"
	>
		<form method="dialog" class="mb-6 text-right">
			<button type="submit" aria-label="Close details">Close</button>
		</form>
		{@render obtaining()}
		{@render usage()}
	</dialog>
</div>
