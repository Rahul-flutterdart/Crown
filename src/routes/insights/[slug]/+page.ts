import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { BLOG_POSTS, getBlogPostBySlug } from '$lib/data/insights';

export const load: PageLoad = ({ params }) => {
	const post = getBlogPostBySlug(params.slug);
	if (!post) {
		error(404, 'Article not found');
	}

	const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

	return {
		post,
		related
	};
};
