<script lang="ts">
	import { base } from '$app/paths';
	import {
		AlertCircle,
		ArrowRight,
		ClipboardCheck,
		FileCheck2,
		Layers,
		PackageCheck,
		Search,
		ShieldCheck,
		Sprout,
		Truck
	} from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	const stages = [
		{
			icon: Sprout,
			title: 'Supplier Qualification',
			description:
				'Evaluation of prospective processing partners on hygiene practices, sourcing consistency, documentation capability, and readiness for export-grade bulk packing.'
		},
		{
			icon: Search,
			title: 'Raw Material Sourcing',
			description:
				'Alignment with seasonal onion quality, sorting discipline, and cleaning expectations appropriate for dehydrated flake production.'
		},
		{
			icon: ClipboardCheck,
			title: 'Product Inspection',
			description:
				'Visual and physical verification of flake uniformity, aroma, appearance, and absence of visible foreign matter against the agreed buyer specification.'
		},
		{
			icon: Layers,
			title: 'Batch Identification & Traceability',
			description:
				'Clear lot labeling on inner/outer packing units so every commercial shipment links cleanly to its packing list and corresponding documentation.'
		},
		{
			icon: FileCheck2,
			title: 'Quality Documentation',
			description:
				'Coordination of lot-specific records, commercial specifications, and independent third-party laboratory test reports where requested and agreed.'
		},
		{
			icon: PackageCheck,
			title: 'Packaging Verification',
			description:
				'Inspection of food-grade inner liners, moisture sealing integrity, outer kraft sacks or corrugated cartons, net weight checks, and pallet marks.'
		},
		{
			icon: Truck,
			title: 'Shipment Inspection',
			description:
				'Container cleanliness, dryness, odor check, and disciplined stuffing verification prior to container sealing and port dispatch.'
		},
		{
			icon: ShieldCheck,
			title: 'Compliance Requirements',
			description:
				'Review of destination-country labeling, phytosanitary, and import-permit expectations with the buyer prior to commercial confirmation.'
		}
	];

	const certFrameworks = [
		{ name: 'ISO 22000', status: 'Not claimed — verified per applicable supplier/certificate only' },
		{ name: 'HACCP', status: 'Not claimed — verified per applicable supplier/certificate only' },
		{ name: 'FSSC 22000', status: 'Not claimed — verified per applicable supplier/certificate only' },
		{ name: 'BRCGS', status: 'Not claimed — verified per applicable supplier/certificate only' },
		{ name: 'Organic Certification', status: 'Not claimed — conventional sourcing unless formally certified' },
		{ name: 'Phytosanitary Documentation', status: 'Coordinated per shipment where required by destination rules' }
	];
</script>

<Seo
	title="Quality Assurance | {COMPANY.name}"
	description="Discover how Crown & Crop International approaches supplier qualification, batch verification, packaging checks, and honest certification transparency for dehydrated onion exports."
	path="/quality"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Quality Assurance</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Quality Begins at the Source.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Our quality framework prioritizes clear written specifications, lot-level accountability, and
			complete honesty — never displaying certification badges that are not formally held.
		</p>
	</div>
</section>

<!-- Visual Overview -->
<section class="border-b border-border bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="lg:col-span-6">
				<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-white">
					<img
						src="{base}/images/quality-inspection.jpg"
						alt="Inspector examining dehydrated onion flakes on a stainless steel tray"
						class="h-full w-full object-cover"
					/>
				</div>
			</div>
			<div class="lg:col-span-6">
				<SectionHeading
					eyebrow="Verification Discipline"
					title="Agreed Specifications Before Dispatch."
					description="Before any commercial bulk order is finalized, we encourage sample evaluation and written alignment on cut size, visual appearance, moisture target, packing format, and any required destination lab testing."
				/>
				<div class="mt-6 rounded-[3px] border border-gold/40 bg-white p-5">
					<div class="flex items-start gap-3">
						<AlertCircle class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div class="text-xs leading-relaxed text-charcoal-muted">
							<strong class="font-semibold text-forest-deep">Transparency Notice:</strong>
							Inspection and testing processes described on this page distinguish planned
							coordination protocols from company-owned laboratories or certifications. Where
							independent third-party lab testing or specific certifications are required, they are
							arranged through accredited external bodies or confirmed solely against valid
							certificates.
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- 8-Stage QA Grid -->
<section class="bg-white py-20 lg:py-24">
	<div class="container-site">
		<SectionHeading
			eyebrow="Workflow Controls"
			title="Eight Checkpoints Across Every Export Order."
			align="center"
		/>

		<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each stages as stage, i}
				<div class="rounded-[3px] border border-border bg-ivory/50 p-6">
					<div class="flex items-center justify-between">
						<stage.icon class="h-5 w-5 text-forest" strokeWidth={1.6} />
						<span class="font-sans text-xs font-semibold text-gold-dark">0{i + 1}</span>
					</div>
					<h3 class="mt-4 font-display text-2xl font-medium text-forest-deep">{stage.title}</h3>
					<p class="mt-2.5 text-xs leading-relaxed text-charcoal-muted">{stage.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Certification Transparency Section -->
<section class="border-t border-border bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<SectionHeading
					eyebrow="Certifications & Compliance"
					title="Genuine Documents Only."
					description="We strictly avoid displaying fake certification seals or assuming unverified compliance. This table outlines common food-safety standards buyers inquire about and how we handle documentation requests transparently."
				/>
			</div>

			<div class="lg:col-span-7">
				<div class="overflow-hidden rounded-[3px] border border-border bg-white">
					<table class="w-full text-left text-sm">
						<thead class="border-b border-border bg-ivory-dark/60">
							<tr>
								<th class="px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest-deep">
									Standard / Document
								</th>
								<th class="px-5 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest-deep">
									Current Disclosure
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-border">
							{#each certFrameworks as item}
								<tr>
									<td class="px-5 py-4 font-medium text-forest-deep">{item.name}</td>
									<td class="px-5 py-4 text-xs leading-relaxed text-charcoal-muted">{item.status}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<div class="mt-7 flex flex-wrap gap-3">
					<a href="{base}/request-a-quote?product=dehydrated-onion-flakes&type=sample" class="btn-primary">
						Request Evaluation Sample
						<ArrowRight class="h-4 w-4" />
					</a>
					<a href="{base}/products/dehydrated-onion-flakes" class="btn-outline-dark">
						View Specification Sheet
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
