<script lang="ts">
	import { COMPANY } from '$lib/data/company';

	interface Props {
		title: string;
		description: string;
		path?: string;
		ogImage?: string;
		keywords?: string[];
		type?: 'website' | 'article' | 'product';
		jsonLd?: Record<string, unknown>;
	}

	let {
		title,
		description,
		path = '/',
		ogImage = '/images/hero-export.jpg',
		keywords = [],
		type = 'website',
		jsonLd
	}: Props = $props();

	const canonical = $derived(`${COMPANY.domain}${path}`);
	const fullImageUrl = $derived(ogImage.startsWith('http') ? ogImage : `${COMPANY.domain}${ogImage}`);
	const jsonLdScript = $derived(
		jsonLd
			? '<' + 'script type="application/ld+json">' + JSON.stringify(jsonLd) + '<' + '/script>'
			: ''
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if keywords.length > 0}
		<meta name="keywords" content={keywords.join(', ')} />
	{/if}
	<link rel="canonical" href={canonical} />
	<meta property="og:site_name" content={COMPANY.name} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={fullImageUrl} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={fullImageUrl} />
	{#if jsonLdScript}
		{@html jsonLdScript}
	{/if}
</svelte:head>
