<script lang="ts">
	import Item from '#lib/Item.svelte';
	import Obtaining from '#lib/item/Obtaining.svelte';
	import ShortDescription from '#lib/item/ShortDescription.svelte';
	import Title from '#lib/item/Title.svelte';
	import Usage from '#lib/item/Usage.svelte';

	import deepdark from '#lib/assets/deep-dark.webp';
	let search = $state('');
</script>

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
			<Item {search}>
				{#snippet title()}
					<Title>Ancient Compass</Title>
				{/snippet}
				{#snippet shortDescription()}
					<ShortDescription>A useful item for navigation in the Deep Dark.</ShortDescription>
				{/snippet}
				{#snippet obtaining()}
					<Obtaining>
						<p>
							Ancient compasses can be crafted from a compass, three bones, two coal, and three iron
							ingots.
						</p>
					</Obtaining>
				{/snippet}
				{#snippet usage()}
					<Usage>
						<p>
							Ancient compasses point towards the reinforced deepslate frame of the nearest ancient
							city.
						</p>
					</Usage>
				{/snippet}
			</Item>

			<Item {search}>
				{#snippet title()}
					<Title>Arbor Berry</Title>
				{/snippet}
				{#snippet shortDescription()}
					<ShortDescription>
						Arbor berries are a new food item that can be found in the Deep Dark.
					</ShortDescription>
				{/snippet}
				{#snippet obtaining()}
					<Obtaining>
						<p>
							Arbor berries can be obtained by using or breaking arbor berry bushes, which naturally
							generate in forests and jungles in the overworld.
						</p>
					</Obtaining>
				{/snippet}
				{#snippet usage()}
					<Usage>
						<p>
							Arbor berries can be placed anywhere adjacent to leaves, logs, other arbor berries, or
							end fungus blocks. Eating an arbor berry restores 2 nutrition and 0.1 saturation and
							inflicts Poison for six seconds while granting Speed II for one minute. Arbor berries
							can be fermented by crafting them with a brown mushroom and a sugar. Eating a
							fermented arbor berry grants Speed II for one minute without the poison. Arbor berries
							can be composted with a 30% chance of increasing the composter level.
						</p>
					</Usage>
				{/snippet}
			</Item>

			<Item {search}>
				{#snippet title()}
					<Title>Aura Blade</Title>
				{/snippet}
				{#snippet shortDescription()}
					<ShortDescription>
						Aura blades are a powerful weapon that can be crafted from eight aura disks.
					</ShortDescription>
				{/snippet}
				{#snippet obtaining()}
					<Obtaining>
						<p>Aura blades can be crafted from eight aura disks.</p>
					</Obtaining>
				{/snippet}
				{#snippet usage()}
					<Usage>
						<p>
							Using an aura blade throws it as a projectile that deals 5 damage on a hit. Once the
							aura blade strikes a target or the ground, it has a 90% chance to drop as an item
							again.
						</p>
						<br />
						<p>
							Aura blades can be enchanted. Each level of Unbreaking reduces the chance of breaking
							by 90%. Each level of Sharpness increases the damage by 0.5, except the first level,
							which increases the damage by 1. Enchanting the aura blade with Loyalty causes it to
							return to your inventory after one second instead of dropping an item. Each level of
							loyalty past the first reduces the return time by 0.5 seconds, to a minimum of one
							tick.
						</p>
						<br />
						<p>Aura blades can be smelted or blasted into gold nuggets.</p>
						<br />
						<p>Dispensers fire aura blades like arrows.</p>
					</Usage>
				{/snippet}
			</Item>
		</div>
	</section>
</main>
