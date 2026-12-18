<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, Leaf, Package, Recycle, Sprout } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	const principles = [
		{
			icon: Leaf,
			title: 'Reducing Post-Harvest Waste',
			text: 'Dehydration transforms perishable fresh onions into shelf-stable ingredients — helping extend usable life, curb spoilage loss, and avoid continuous refrigerated freight.'
		},
		{
			icon: Sprout,
			title: 'Responsible Origin Sourcing',
			text: 'We prioritize fair, transparent commercial coordination with Indian sourcing partners and aim to build durable multi-season relationships rather than short-term opportunistic trading.'
		},
		{
			icon: Package,
			title: 'Smarter Bulk Packaging & Freight',
			text: 'Shipping concentrated dehydrated flakes requires significantly lower cargo weight and volume than equivalent fresh onions, improving container loading efficiency while evaluating recyclable outer kraft formats.'
		},
		{
			icon: Recycle,
			title: 'Honest Environmental Reporting',
			text: 'We present sustainability goals strictly as guiding operational principles — we do not make unverified carbon-neutrality claims or invent sustainability certifications.'
		}
	];
</script>

<Seo
	title="Sustainability | {COMPANY.name}"
	description="Learn about Crown & Crop International's sustainability principles: reducing post-harvest produce loss, responsible sourcing, and efficient bulk agricultural trade."
	path="/sustainability"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Sustainability Principles</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Building Trade That Respects Land, Harvest &amp; Resources.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Our approach to sustainability starts with practical agricultural fundamentals: extending
			crop value through dehydration, minimizing avoidable waste, and maintaining honest sourcing
			practices.
		</p>
	</div>
</section>

<section class="bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="lg:col-span-6">
				<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-white">
					<img
						src="{base}/images/indian-farmland.jpg"
						alt="Agricultural onion crops thriving in fertile soil in western India"
						class="h-full w-full object-cover"
					/>
				</div>
			</div>
			<div class="lg:col-span-6">
				<SectionHeading
					eyebrow="Long-Term Perspective"
					title="Practical Value Across the Supply Chain."
					description="Because dehydrated onion flakes concentrate fresh produce into lightweight, ambient-stable formats, they naturally support lower shrink rates in commercial kitchens and reduced cold-chain energy demand across global distribution."
				/>
			</div>
		</div>

		<div class="mt-16 grid gap-6 sm:grid-cols-2">
			{#each principles as item}
				<div class="rounded-[3px] border border-border bg-white p-8">
					<item.icon class="h-6 w-6 text-forest" strokeWidth={1.6} />
					<h2 class="mt-4 font-display text-3xl font-medium text-forest-deep">{item.title}</h2>
					<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">{item.text}</p>
				</div>
			{/each}
		</div>

		<div class="mt-14 text-center">
			<a href="{base}/request-a-quote" class="btn-primary">
				Connect With Our Team
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>
