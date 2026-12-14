import { error } from '@sveltejs/kit';
import { items } from '#lib/items.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (params.slug && !items.some((item) => item.slug === params.slug)) {
		error(404, 'Item not found');
	}
};
