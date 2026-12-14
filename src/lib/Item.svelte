<script lang="ts">
	import { resolve } from '$app/paths';
	import type { ItemEntry } from './items';

	let { item }: { item: ItemEntry } = $props();
</script>

<a
	href={resolve('/[[slug]]', { slug: item.slug })}
	data-sveltekit-reset="false"
	class="flex h-full w-full flex-col rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-white/25 hover:bg-white/10"
>
	<h3 class="text-lg font-semibold text-white">{item.title}</h3>
	<p class="mt-2 text-sm text-white/70">{item.shortDescription}</p>
</a>
