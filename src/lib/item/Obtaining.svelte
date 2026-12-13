<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<section class="mt-6">
	<h3 class="text-lg font-semibold">Obtaining</h3>
	<div class="mt-2">{@render children()}</div>
</section>
