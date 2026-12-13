<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<p class="mt-2 text-sm text-white/70">{@render children()}</p>
