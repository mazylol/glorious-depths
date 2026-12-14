import type { Component } from 'svelte';

export interface ItemMetadata {
	title: string;
	shortDescription: string;
}

export interface ItemEntry extends ItemMetadata {
	slug: string;
	Content: Component;
	searchText: string;
}

interface MdsvexModule {
	default: Component;
	metadata: ItemMetadata;
}

const modules = import.meta.glob<MdsvexModule>('./content/items/*.md', { eager: true });

const rawFiles = import.meta.glob<string>('./content/items/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

export const items: ItemEntry[] = Object.entries(modules)
	.map(([path, mod]) => {
		const slug = path.split('/').pop()!.replace(/\.md$/, '');
		const raw = rawFiles[path] ?? '';

		return {
			slug,
			...mod.metadata,
			Content: mod.default,
			searchText: `${mod.metadata.title} ${mod.metadata.shortDescription} ${raw}`.toLowerCase()
		};
	})
	.sort((a, b) => a.title.localeCompare(b.title));