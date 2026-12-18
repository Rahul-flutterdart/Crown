<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, CheckCircle2, Droplets, Package, Shield, ThermometerSun } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	const processSteps = [
		{ num: '01', title: 'Selection & Grading', text: 'Sorting incoming raw onions suitable for dehydration based on cleanliness and soundness.' },
		{ num: '02', title: 'Peeling, Washing & Slicing', text: 'Removal of outer skins and roots followed by hygienic washing and uniform flake slicing.' },
		{ num: '03', title: 'Controlled Dehydration', text: 'Removal of moisture under regulated drying conditions designed to retain natural aroma and ivory color.' },
		{ num: '04', title: 'Sorting & Sizing', text: 'Screening to remove undersized fines and achieve consistent commercial flake presentation.' },
		{ num: '05', title: 'Moisture-Barrier Packing', text: 'Immediate sealing into food-grade inner liners inside sturdy kraft export sacks or corrugated cartons.' },
		{ num: '06', title: 'Palletizing & Dispatch Prep', text: 'Lot-marked stacking on suitable pallets where requested, kept dry until container loading.' }
	];
</script>

<Seo
	title="Processing & Packaging | {COMPANY.name}"
	description="Overview of dehydrated onion flake processing steps and bulk export packaging options (20 kg / 25 kg) coordinated by Crown & Crop International."
	path="/processing-packaging"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Processing &amp; Packaging</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Engineered for Flavor Retention &amp; Ocean Transit.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Dehydrated onion flakes are sensitive to moisture and handling stress. Our partner coordination
			emphasizes disciplined drying stages and layered bulk export packaging.
		</p>
	</div>
</section>

<!-- Facility Banner & Overview -->
<section class="border-b border-border bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<div class="aspect-[16/9] max-h-[30rem] w-full overflow-hidden rounded-[3px] border border-border bg-white">
			<img
				src="{base}/images/processing-facility.jpg"
				alt="Hygienic stainless steel dehydration trays inside a clean processing facility"
				class="h-full w-full object-cover"
			/>
		</div>
		<p class="mt-3 text-xs text-charcoal-muted">
			Representative visual depicting food-grade dehydration handling standards coordinated through processing partners. Crown &amp; Crop International does not claim direct ownership of depicted facilities.
		</p>

		<div class="mt-14">
			<SectionHeading
				eyebrow="Typical Dehydration Flow"
				title="From Whole Bulb to Export-Ready Flakes."
			/>
			<div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each processSteps as step}
					<div class="rounded-[3px] border border-border bg-white p-6">
						<span class="font-display text-3xl font-medium text-gold-dark">{step.num}</span>
						<h3 class="mt-3 font-display text-2xl font-medium text-forest-deep">{step.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-charcoal-muted">{step.text}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Bulk Packaging Options -->
<section class="bg-white py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="lg:col-span-6">
				<SectionHeading
					eyebrow="Export Packaging Formats"
					title="Built for Global Importers & Commercial Kitchens."
					description="Standard bulk export configurations protect crispness during container voyages and streamline receiving at destination warehouses."
				/>

				<div class="mt-8 space-y-4">
					{#each [
						{ title: '20 kg Multi-Wall Kraft / Carton Pack', text: 'Food-grade inner poly liner sealed inside export-ready outer packaging for ease of handling in kitchens and distributors.' },
						{ title: '25 kg Bulk Export Pack', text: 'Efficient wholesale trade format suited for spice blenders, industrial ingredient processors, and regional importers.' },
						{ title: 'Custom Buyer Labelling & Palletization', text: 'Shipping marks, barcode labels, or alternate pack weights evaluated against MOQ and destination compliance rules.' }
					] as pack}
						<div class="flex items-start gap-3.5 border-b border-border pb-4">
							<Package class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.6} />
							<div>
								<h3 class="font-sans text-sm font-semibold text-forest-deep">{pack.title}</h3>
								<p class="mt-1 text-xs leading-relaxed text-charcoal-muted">{pack.text}</p>
							</div>
						</div>
					{/each}
				</div>

				<div class="mt-8">
					<a href="{base}/request-a-quote?product=dehydrated-onion-flakes" class="btn-primary">
						Discuss Packaging Requirements
						<ArrowRight class="h-4 w-4" />
					</a>
				</div>
			</div>

			<div class="lg:col-span-6">
				<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-ivory">
					<img
						src="{base}/images/export-packaging.jpg"
						alt="Palletized bulk kraft paper export bags and corrugated cartons in an orderly warehouse"
						class="h-full w-full object-cover"
					/>
				</div>

				<div class="mt-6 grid grid-cols-3 gap-4">
					<div class="rounded-[2px] border border-border bg-ivory p-4 text-center">
						<Droplets class="mx-auto h-5 w-5 text-forest" strokeWidth={1.6} />
						<p class="mt-2 text-xs font-medium text-forest-deep">Moisture Barrier</p>
					</div>
					<div class="rounded-[2px] border border-border bg-ivory p-4 text-center">
						<Shield class="mx-auto h-5 w-5 text-forest" strokeWidth={1.6} />
						<p class="mt-2 text-xs font-medium text-forest-deep">Food-Grade Liner</p>
					</div>
					<div class="rounded-[2px] border border-border bg-ivory p-4 text-center">
						<ThermometerSun class="mx-auto h-5 w-5 text-forest" strokeWidth={1.6} />
						<p class="mt-2 text-xs font-medium text-forest-deep">Ambient Storage</p>
					</div>
				</div>
			</div>
		</div>

		<div class="mt-14 rounded-[3px] border border-border bg-ivory p-7">
			<h3 class="font-display text-2xl font-medium text-forest-deep">
				Recommended Post-Arrival Storage Conditions
			</h3>
			<ul class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs text-charcoal-muted">
				{#each [
					'Store off bare floors on clean pallets',
					'Keep cool, dry, and well-ventilated',
					'Protect from direct sunlight & heat',
					'Reseal liners promptly after opening'
				] as tip}
					<li class="flex items-start gap-2">
						<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-forest" />
						<span>{tip}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
