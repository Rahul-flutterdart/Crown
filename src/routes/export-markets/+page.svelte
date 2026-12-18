<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, Globe2, MapPin } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import WorldMap from '$lib/components/WorldMap.svelte';
	import { COMPANY } from '$lib/data/company';
	import { EXPORT_REGIONS } from '$lib/data/markets';
</script>

<Seo
	title="Export Markets | {COMPANY.name}"
	description="Target international trade regions for Crown & Crop International's Indian dehydrated onion flakes, including the Middle East, Southeast Asia, Europe, Africa, and North America."
	path="/export-markets"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Target Export Markets</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Positioning Indian Ingredients for Global Corridors.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Our sourcing and documentation workflows are structured to serve international B2B importers
			across major maritime regions. Regions listed below are <strong class="font-medium text-ivory">target markets</strong>, not claims of existing export volumes or client lists.
		</p>
	</div>
</section>

<!-- Interactive World Map -->
<section class="bg-forest py-16 text-ivory lg:py-20">
	<div class="container-site">
		<WorldMap />
	</div>
</section>

<!-- Regional Cards -->
<section class="bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<SectionHeading
			eyebrow="Regional Focus"
			title="Explore Our Target Trade Regions."
			description="Click through to request destination-specific shipping, documentation, and packing assessments for your market."
		/>

		<div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each EXPORT_REGIONS as region}
				<article class="flex flex-col justify-between rounded-[3px] border border-border bg-white p-7">
					<div>
						<div class="flex items-center justify-between">
							<span class="rounded-[2px] border border-gold/40 bg-ivory px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
								{region.subLabel}
							</span>
							<Globe2 class="h-4 w-4 text-sage" />
						</div>
						<h2 class="mt-4 font-display text-3xl font-medium text-forest-deep">{region.name}</h2>
						<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">{region.description}</p>

						<div class="mt-5 border-t border-border pt-4">
							<p class="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-forest">
								<MapPin class="h-3.5 w-3.5 text-gold-dark" />
								Reference Ports / Gateways
							</p>
							<p class="mt-2 text-xs leading-relaxed text-charcoal-muted">
								{region.focusPorts.join(' · ')}
							</p>
						</div>
					</div>

					<a
						href="{base}/request-a-quote?product=dehydrated-onion-flakes"
						class="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-forest hover:text-gold-dark"
					>
						Inquire for {region.name}
						<ArrowRight class="h-3.5 w-3.5" />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>
