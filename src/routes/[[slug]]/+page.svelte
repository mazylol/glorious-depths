<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Item from '#lib/Item.svelte';
	import { items } from '#lib/items.ts';
	import deepdark from '#lib/assets/deep-dark.webp';

	let search = $state('');
	let modal: HTMLDialogElement;
	let modalBox: HTMLDivElement;

	let selectedItem = $derived(
		page.params.slug ? (items.find((item) => item.slug === page.params.slug) ?? null) : null
	);

	let filteredItems = $derived.by(() => {
		const q = search.trim().toLowerCase();
		return q
			? items
					.filter((item) => item.searchText.includes(q))
					.sort(
						(a, b) =>
							Number(b.title.toLowerCase().includes(q)) - Number(a.title.toLowerCase().includes(q))
					)
			: items;
	});

	$effect(() => {
		if (selectedItem) {
			modalBox.scrollTop = 0;
			if (!modal.open) modal.showModal();
		} else if (modal.open) {
			modal.close();
		}
	});

	function handleClose() {
		if (page.params.slug) {
			void goto(resolve('/[[slug]]', {}), { reset: false });
		}
	}
</script>

<svelte:head>
	<title>{selectedItem ? `${selectedItem.title} — Glorious Depths` : 'Glorious Depths'}</title>
	{#if selectedItem}
		<meta name="description" content={selectedItem.shortDescription} />
	{/if}
</svelte:head>

<main class="min-h-screen bg-[#202325]">
	<section class="hero min-h-96 bg-cover bg-center" style="background-image: url({deepdark});">
		<div class="hero-overlay bg-black/55"></div>
		<div class="hero-content px-6 py-20 text-center text-white">
			<div class="max-w-2xl">
				<h1 class="text-5xl font-bold tracking-tight sm:text-6xl">Glorious Depths</h1>
				<p class="mt-6 text-base leading-relaxed text-white/85 sm:text-lg">
					Additional content for the Deep Dark, including new dangers, equipment, and ways to
					manipulate sculk. Also adds other utility blocks and items like simple autocrafters and
					berries that grant useful statuses.
				</p>
				<a
					href="https://www.curseforge.com/minecraft/mc-mods/glorious-depths"
					target="_blank"
					rel="noopener noreferrer"
					class="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f16436] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e55b2d]"
				>
					Download on CurseForge
				</a>
			</div>
		</div>
	</section>
	<section id="deep-dark" class="mx-auto max-w-7xl px-6 py-12">
		<label class="input">
			<svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
				<g
					stroke-linejoin="round"
					stroke-linecap="round"
					stroke-width="2.5"
					fill="none"
					stroke="currentColor"
				>
					<circle cx="11" cy="11" r="8"></circle>
					<path d="m21 21-4.3-4.3"></path>
				</g>
			</svg>
			<input type="search" aria-label="Search" placeholder="Search" bind:value={search} />
		</label>

		<div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each filteredItems as item (item.slug)}
				<Item {item} />
			{/each}
		</div>
	</section>

	<dialog bind:this={modal} onclose={handleClose} data-sveltekit-reset="false" class="modal">
		<div
			bind:this={modalBox}
			class="modal-box max-h-[85vh] max-w-2xl overflow-y-auto border border-white/10 bg-[#272b2e] text-white"
		>
			{#if selectedItem}
				{@const Content = selectedItem.Content}
				<form method="dialog">
					<button
						aria-label="Close"
						class="btn absolute top-3 right-3 btn-circle btn-ghost text-white/70 btn-sm"
					>
						✕
					</button>
				</form>

				<h2 class="pr-8 text-2xl font-bold">{selectedItem.title}</h2>

				<div
					class="item-body mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/85"
				>
					<Content />
				</div>
			{/if}
		</div>

		<form method="dialog" class="modal-backdrop">
			<button>close</button>
		</form>
	</dialog>
</main>

<style>
	.item-body :global(h2) {
		margin-top: 1.25rem;
		margin-bottom: 0.5rem;
		font-size: 1rem;
		font-weight: 600;
		color: white;
	}

	.item-body :global(h2:first-child) {
		margin-top: 0;
	}

	.item-body :global(h3) {
		margin-top: 1rem;
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
		font-weight: 600;
		color: white;
	}

	.item-body :global(p + p) {
		margin-top: 0.75rem;
	}

	.item-body :global(ul) {
		margin-top: 0.5rem;
		list-style-type: disc;
		padding-left: 1.25rem;
	}

	.item-body :global(li + li) {
		margin-top: 0.25rem;
	}

	.item-body :global(p a) {
		color: #f16436;
		text-decoration: underline;
	}

	.item-body :global(ul a) {
		color: #f16436;
		text-decoration: underline;
	}
</style>
