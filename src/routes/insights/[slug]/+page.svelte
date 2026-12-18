<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowLeft, ArrowRight, FileWarning } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const post = $derived(data.post);
	const related = $derived(data.related);
</script>

<Seo
	title={post.seo.title}
	description={post.seo.description}
	path="/insights/{post.slug}"
	ogImage={post.image}
	type="article"
/>

<div class="border-b border-border bg-white">
	<div class="container-site flex h-12 items-center gap-2 text-xs text-charcoal-muted">
		<a href="{base}/" class="hover:text-forest">Home</a>
		<span>/</span>
		<a href="{base}/insights" class="hover:text-forest">Insights</a>
		<span>/</span>
		<span class="truncate font-medium text-forest-deep">{post.categoryName}</span>
	</div>
</div>

<article class="bg-ivory py-14 lg:py-20">
	<div class="container-site max-w-4xl">
		<a
			href="{base}/insights"
			class="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
		>
			<ArrowLeft class="h-3.5 w-3.5" />
			All Insights
		</a>

		<header class="mt-6">
			<div class="flex flex-wrap items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">
				<span class="text-gold-dark">{post.categoryName}</span>
				<span class="rounded-[2px] border border-gold/40 bg-white px-2.5 py-1 text-forest-deep">
					{post.publishedLabel}
				</span>
				<span class="font-normal normal-case tracking-normal text-charcoal-muted">{post.readTime}</span>
			</div>

			<h1 class="mt-4 font-display text-3xl leading-[1.1] font-medium text-forest-deep sm:text-5xl">
				{post.title}
			</h1>
			<p class="mt-4 text-base leading-relaxed text-charcoal-muted sm:text-lg">
				{post.excerpt}
			</p>
		</header>

		{#if post.isDraft}
			<div class="mt-6 flex items-start gap-2.5 rounded-[3px] border border-gold/40 bg-white p-4 text-xs text-charcoal-muted">
				<FileWarning class="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
				<p>
					<strong class="font-semibold text-forest-deep">Editorial Draft:</strong>
					This article provides general educational trade context and should be reviewed against
					applicable importing-country regulations before relying on it for customs or commercial
					decisions.
				</p>
			</div>
		{/if}

		<div class="mt-8 aspect-[16/9] overflow-hidden rounded-[3px] border border-border bg-white">
			<img src="{base}{post.image}" alt={post.imageAlt} class="h-full w-full object-cover" />
		</div>

		<div class="mt-10 space-y-8 rounded-[3px] border border-border bg-white p-7 sm:p-11">
			{#each post.content as block}
				<section class="space-y-4">
					{#if block.heading}
						<h2 class="font-display text-2xl font-medium text-forest-deep sm:text-3xl">
							{block.heading}
						</h2>
					{/if}
					{#each block.paragraphs as p}
						<p class="text-[0.98rem] leading-[1.78] text-charcoal-muted">{p}</p>
					{/each}
					{#if block.bullets}
						<ul class="space-y-2.5 pl-5 text-[0.95rem] leading-relaxed text-charcoal list-disc marker:text-gold-dark">
							{#each block.bullets as b}
								<li>{b}</li>
							{/each}
						</ul>
					{/if}
				</section>
			{/each}

			<div class="border-t border-border pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
				<div>
					<p class="font-display text-2xl text-forest-deep">Interested in Dehydrated Onion Flakes?</p>
					<p class="mt-1 text-xs text-charcoal-muted">Request specifications, sample details, or a bulk export quote.</p>
				</div>
				<a href="{base}/request-a-quote?product=dehydrated-onion-flakes" class="btn-primary mt-4 shrink-0 sm:mt-0">
					Request a Quote
					<ArrowRight class="h-4 w-4" />
				</a>
			</div>
		</div>

		<!-- Related Articles -->
		<div class="mt-14">
			<h2 class="font-display text-2xl font-medium text-forest-deep">More From Insights</h2>
			<div class="mt-5 grid gap-5 sm:grid-cols-2">
				{#each related as item}
					<a
						href="{base}/insights/{item.slug}"
						class="rounded-[3px] border border-border bg-white p-5 transition-colors hover:border-gold"
					>
						<p class="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
							{item.categoryName}
						</p>
						<h3 class="mt-2 font-display text-xl leading-snug font-medium text-forest-deep">
							{item.title}
						</h3>
					</a>
				{/each}
			</div>
		</div>
	</div>
</article>
