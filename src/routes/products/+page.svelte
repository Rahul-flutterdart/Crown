<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, Clock, Layers } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';
	import { PRODUCT_CATEGORIES, getActiveProducts } from '$lib/data/products';

	let selectedCategory = $state<string>('all');

	const activeProducts = getActiveProducts();
	const filteredProducts = $derived(
		selectedCategory === 'all'
			? activeProducts
			: activeProducts.filter((p) => p.categorySlug === selectedCategory)
	);
	const upcomingCategories = PRODUCT_CATEGORIES.filter((c) => c.status === 'coming_soon');
</script>

<Seo
	title="Products Catalogue | {COMPANY.name}"
	description="Explore Crown & Crop International's scalable agricultural export catalogue, currently featuring our flagship product: Dehydrated Onion Flakes sourced from India."
	path="/products"
/>

<!-- Page Hero -->
<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Export Catalogue</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Focused Today. Scalable for Tomorrow.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			We are currently exporting <strong class="font-medium text-ivory">one active flagship product — Dehydrated Onion Flakes</strong> — with a modular catalogue ready to introduce additional dehydrated vegetables, spices, grains, and commodities over time.
		</p>
	</div>
</section>

<!-- Filter Bar + Active Product Grid -->
<section class="bg-ivory py-16 lg:py-24">
	<div class="container-site">
		<div class="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
			<div class="flex flex-wrap items-center gap-2">
				<button
					type="button"
					onclick={() => (selectedCategory = 'all')}
					class="rounded-[2px] border px-3.5 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer {selectedCategory === 'all'
						? 'border-forest bg-forest text-ivory'
						: 'border-border bg-white text-charcoal-muted hover:border-forest hover:text-forest'}"
				>
					All Active (1)
				</button>
				<button
					type="button"
					onclick={() => (selectedCategory = 'dehydrated-vegetables')}
					class="rounded-[2px] border px-3.5 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer {selectedCategory === 'dehydrated-vegetables'
						? 'border-forest bg-forest text-ivory'
						: 'border-border bg-white text-charcoal-muted hover:border-forest hover:text-forest'}"
				>
					Dehydrated Vegetables (1)
				</button>
			</div>

			<p class="inline-flex items-center gap-2 text-xs text-charcoal-muted">
				<Layers class="h-4 w-4 text-gold-dark" />
				Showing {filteredProducts.length} active export product
			</p>
		</div>

		<!-- Active Product Showcase Card -->
		<div class="mt-10 grid gap-8">
			{#each filteredProducts as product}
				<article
					class="grid overflow-hidden rounded-[3px] border border-border bg-white shadow-[var(--shadow-subtle)] lg:grid-cols-12"
				>
					<div class="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto">
						<img
							src="{base}{product.heroImage}"
							alt={product.gallery[0].alt}
							class="h-full w-full object-cover"
						/>
						<span
							class="absolute left-4 top-4 rounded-[2px] bg-forest-deep/90 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-gold-light"
						>
							Active Product
						</span>
					</div>

					<div class="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
						<div>
							<p class="text-xs font-semibold tracking-[0.14em] uppercase text-gold-dark">
								{product.categoryName} · Origin: India
							</p>
							<h2 class="mt-2 font-display text-3xl font-medium text-forest-deep sm:text-4xl">
								{product.name}
							</h2>
							<p class="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-[0.95rem]">
								{product.summary}
							</p>

							<div class="mt-6 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
								<div>
									<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
										Primary Format
									</p>
									<p class="mt-1 text-sm font-medium text-forest-deep">Flakes (Kibbled)</p>
								</div>
								<div>
									<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
										Bulk Packing
									</p>
									<p class="mt-1 text-sm font-medium text-forest-deep">20 kg / 25 kg Options</p>
								</div>
								<div>
									<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
										Spec &amp; MOQ
									</p>
									<p class="mt-1 text-sm font-medium text-forest-deep">Available on Request</p>
								</div>
							</div>
						</div>

						<div class="mt-8 flex flex-wrap items-center gap-3">
							<a href="{base}/products/{product.slug}" class="btn-primary">
								View Product Details
								<ArrowRight class="h-4 w-4" />
							</a>
							<a href="{base}/request-a-quote?product={product.slug}" class="btn-outline-dark">
								Request Specifications
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- Upcoming Expansion Categories -->
<section class="border-t border-border bg-white py-20 lg:py-24">
	<div class="container-site">
		<SectionHeading
			eyebrow="Planned Expansion"
			title="Future Agricultural Categories."
			description="These categories are not yet active in our catalogue. We list them transparently to outline our roadmap — buyers with specific upcoming requirements are welcome to share inquiries for evaluation."
		/>

		<div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each upcomingCategories as cat}
				<div class="rounded-[3px] border border-dashed border-border bg-ivory/40 p-6">
					<span class="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
						<Clock class="h-3.5 w-3.5 text-gold-dark" />
						Coming Later
					</span>
					<h3 class="mt-3 font-display text-2xl font-medium text-forest-deep">{cat.name}</h3>
					<p class="mt-2 text-sm leading-relaxed text-charcoal-muted">{cat.shortDescription}</p>
				</div>
			{/each}
		</div>

		<div class="mt-12 rounded-[3px] border border-border bg-ivory p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
			<div>
				<h3 class="font-display text-2xl font-medium text-forest-deep">
					Looking to source another Indian agricultural product?
				</h3>
				<p class="mt-1 text-sm text-charcoal-muted">
					Send us your target specification and volume — we evaluate custom expansion requests carefully.
				</p>
			</div>
			<a href="{base}/request-a-quote?inquiry=future-sourcing" class="btn-outline-dark mt-4 shrink-0 sm:mt-0">
				Submit Custom Inquiry
			</a>
		</div>
	</div>
</section>
