/// <reference types="vite/client" />

import type { Component } from 'svelte';

export interface ItemMetadata {
	title: string;
}

export interface ItemEntry extends ItemMetadata {
	slug: string;
	Content: Component;
	searchText: string;
	shortDescription: string;
}

interface MdsvexModule {
	default: Component;
	metadata: ItemMetadata;
}

function getShortDescription(raw: string): string {
	const markdown = raw.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '');

	for (const line of markdown.split('\n')) {
		const trimmed = line.trim();
		if (
			!trimmed ||
			trimmed.startsWith('#') ||
			trimmed.startsWith('* ') ||
			trimmed.startsWith('- ')
		) {
			continue;
		}

		const prose = trimmed
			.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
			.replace(/[*_`]/g, '')
			.replace(/<[^>]+>/g, '')
			.replace(/\s+/g, ' ')
			.trim();

		if (prose) {
			return prose.match(/^[^.!?]*[.!?]/)?.[0].trim() ?? prose;
		}
	}

	return '';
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
		const shortDescription = getShortDescription(raw);

		return {
			slug,
			...mod.metadata,
			Content: mod.default,
			shortDescription,
			searchText: `${mod.metadata.title} ${shortDescription} ${raw}`.toLowerCase()
		};
	})
	.sort((a, b) => a.title.localeCompare(b.title));
