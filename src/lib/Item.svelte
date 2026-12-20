<script lang="ts">
	import { resolve } from '$app/paths';
	import type { ItemEntry } from './items';

	let { item }: { item: ItemEntry } = $props();
</script>

<a
	href={resolve('/[[slug]]', { slug: item.slug })}
	data-sveltekit-reset="false"
	class="flex h-full w-full flex-col rounded-xl border border-white/10 bg-[#0b343b] p-6 text-left transition hover:border-white/25 hover:bg-[#11414a]"
>
	<h3 class="text-lg font-semibold text-white">{item.title}</h3>
	<p class="mt-2 text-sm text-white/70">{item.shortDescription}</p>
</a>
