<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, Search } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { COMPANY } from '$lib/data/company';
	import { BLOG_CATEGORIES, BLOG_POSTS } from '$lib/data/insights';

	let activeCategory = $state('all');
	let query = $state('');

	const filteredPosts = $derived(
		BLOG_POSTS.filter((post) => {
			const matchesCategory = activeCategory === 'all' || post.categorySlug === activeCategory;
			const q = query.trim().toLowerCase();
			const matchesQuery =
				!q ||
				post.title.toLowerCase().includes(q) ||
				post.excerpt.toLowerCase().includes(q) ||
				post.categoryName.toLowerCase().includes(q);
			return matchesCategory && matchesQuery;
		})
	);
</script>

<Seo
	title="Insights & Trade Guides | {COMPANY.name}"
	description="Editorial drafts and practical B2B guides covering dehydrated onion flakes, export documentation, moisture-barrier packaging, and Indian agricultural sourcing."
	path="/insights"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Insights &amp; Editorial</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Agricultural Trade Knowledge &amp; Sourcing Guides.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Practical notes on dehydrated ingredients, international documentation, bulk packaging, and
			quality alignment. Current articles are clearly marked as <strong class="font-medium text-ivory">Editorial Drafts</strong> pending final technical review.
		</p>
	</div>
</section>

<section class="bg-ivory py-16 lg:py-24">
	<div class="container-site">
		<!-- Search & Category Filters -->
		<div class="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
			<div class="flex flex-wrap gap-2">
				{#each BLOG_CATEGORIES as cat}
					<button
						type="button"
						onclick={() => (activeCategory = cat.slug)}
						class="rounded-[2px] border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer {activeCategory === cat.slug
							? 'border-forest bg-forest text-ivory'
							: 'border-border bg-white text-charcoal-muted hover:border-forest hover:text-forest'}"
					>
						{cat.name}
					</button>
				{/each}
			</div>

			<div class="relative w-full lg:w-72">
				<Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted/70" />
				<input
					type="search"
					bind:value={query}
					placeholder="Search insights..."
					aria-label="Search insights"
					class="w-full rounded-[2px] border border-border bg-white py-2 pl-9 pr-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:outline-none"
				/>
			</div>
		</div>

		<!-- Articles Grid -->
		{#if filteredPosts.length > 0}
			<div class="mt-10 grid gap-8 md:grid-cols-2">
				{#each filteredPosts as post}
					<article class="group flex flex-col overflow-hidden rounded-[3px] border border-border bg-white transition-shadow hover:shadow-[var(--shadow-subtle)]">
						<a href="{base}/insights/{post.slug}" class="aspect-[16/10] overflow-hidden bg-ivory-dark">
							<img
								src="{base}{post.image}"
								alt={post.imageAlt}
								class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
								loading="lazy"
							/>
						</a>
						<div class="flex flex-1 flex-col justify-between p-7">
							<div>
								<div class="flex flex-wrap items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em]">
									<span class="text-gold-dark">{post.categoryName}</span>
									<span class="text-border">•</span>
									<span class="rounded-[2px] border border-border bg-ivory px-2 py-0.5 text-charcoal-muted">
										{post.publishedLabel}
									</span>
									<span class="text-border">•</span>
									<span class="text-charcoal-muted font-normal normal-case tracking-normal">
										{post.readTime}
									</span>
								</div>

								<h2 class="mt-3 font-display text-2xl leading-snug font-medium text-forest-deep sm:text-[1.75rem]">
									<a href="{base}/insights/{post.slug}" class="hover:text-forest">
										{post.title}
									</a>
								</h2>
								<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">
									{post.excerpt}
								</p>
							</div>

							<a
								href="{base}/insights/{post.slug}"
								class="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-forest hover:text-gold-dark"
							>
								Read Article
								<ArrowRight class="h-3.5 w-3.5" />
							</a>
						</div>
					</article>
				{/each}
			</div>
		{:else}
			<div class="mt-12 rounded-[3px] border border-border bg-white p-12 text-center">
				<p class="font-display text-2xl text-forest-deep">No matching insights found.</p>
				<p class="mt-2 text-sm text-charcoal-muted">Try clearing your search filter to explore all editorial drafts.</p>
				<button
					type="button"
					onclick={() => {
						activeCategory = 'all';
						query = '';
					}}
					class="btn-outline-dark mt-5"
				>
					Reset Filters
				</button>
			</div>
		{/if}
	</div>
</section>
