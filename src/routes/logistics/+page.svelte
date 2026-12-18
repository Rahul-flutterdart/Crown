<script lang="ts">
	import { base } from '$app/paths';
	import {
		Anchor,
		ArrowRight,
		Boxes,
		ClipboardList,
		FileText,
		Info,
		PackageCheck,
		ShieldCheck,
		Ship,
		Truck
	} from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	const workflow = [
		{ num: '01', icon: ClipboardList, title: 'Supplier Coordination', desc: 'Aligning production or stock schedules with agreed buyer specification and delivery window.' },
		{ num: '02', icon: Boxes, title: 'Product Procurement', desc: 'Confirming lot allocation and raw-material consistency prior to packing initiation.' },
		{ num: '03', icon: ShieldCheck, title: 'Quality Verification', desc: 'Conducting visual checks, weight verification, and coordinated lab testing where required.' },
		{ num: '04', icon: PackageCheck, title: 'Export Packaging', desc: 'Moisture-barrier inner sealing, outer sack/carton packing, and accurate lot marking.' },
		{ num: '05', icon: Truck, title: 'Container Planning', desc: 'Selecting appropriate container type, pallet configuration, and inland transport to port.' },
		{ num: '06', icon: Anchor, title: 'Freight Coordination', desc: 'Working with licensed freight forwarders on booking, port cutoffs, and agreed Incoterms.' },
		{ num: '07', icon: FileText, title: 'Export Documentation', desc: 'Compiling accurate commercial, origin, and destination-specific compliance documents.' },
		{ num: '08', icon: Ship, title: 'Shipment Tracking', desc: 'Sharing dispatch confirmations, vessel schedules, and document copies through arrival.' }
	];

	const documents = [
		{ name: 'Commercial Invoice', note: 'Core valuation and trade terms document matching the agreed purchase contract.' },
		{ name: 'Packing List', note: 'Detailed breakdown of bag/carton counts, net and gross weights, and lot markings.' },
		{ name: 'Certificate of Origin', note: 'Issued through authorized channels confirming Indian origin where applicable.' },
		{ name: 'Phytosanitary Certificate', note: 'Coordinated where mandated by destination plant-quarantine regulations.' },
		{ name: 'Fumigation Certificate', note: 'Arranged where required for wooden pallets or importing country rules.' },
		{ name: 'Bill of Lading', note: 'Carrier-issued transport document governing sea cargo receipt and release.' },
		{ name: 'Shipping Instructions', note: 'Structured consignee, notify party, HS code, and description filings.' },
		{ name: 'Destination-Specific Documents', note: 'Additional permits, lab certificates, or labeling declarations evaluated per market.' }
	];
</script>

<Seo
	title="Logistics & Supply Chain | {COMPANY.name}"
	description="Explore Crown & Crop International's eight-step international trade workflow and export documentation checklist for Indian agricultural shipments."
	path="/logistics"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Logistics &amp; Supply Chain</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Disciplined Execution From Origin to Destination Port.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Our international trade workflow is built to keep product packing, container preparation,
			freight bookings, and customs paperwork synchronized.
		</p>
	</div>
</section>

<!-- 8-Step Workflow -->
<section class="bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<SectionHeading
			eyebrow="Trade Coordination"
			title="Eight-Stage Export Logistics Workflow."
		/>

		<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each workflow as item}
				<div class="rounded-[3px] border border-border bg-white p-6">
					<div class="flex items-center justify-between">
						<item.icon class="h-5 w-5 text-forest" strokeWidth={1.6} />
						<span class="font-sans text-xs font-semibold text-gold-dark">{item.num}</span>
					</div>
					<h2 class="mt-4 font-display text-2xl font-medium text-forest-deep">{item.title}</h2>
					<p class="mt-2 text-xs leading-relaxed text-charcoal-muted">{item.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Banner Photo -->
<section class="bg-white py-6">
	<div class="container-site">
		<div class="aspect-[21/9] w-full overflow-hidden rounded-[3px] border border-border">
			<img
				src="{base}/images/global-logistics.jpg"
				alt="International container port showing organized freight readiness"
				class="h-full w-full object-cover"
				loading="lazy"
			/>
		</div>
	</div>
</section>

<!-- Export Documents Checklist -->
<section class="bg-white py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12">
			<div class="lg:col-span-5">
				<SectionHeading
					eyebrow="Paperwork & Compliance"
					title="Export Documentation Overview."
					description="Accurate documentation prevents avoidable port delays and demurrage. Below are common trade documents coordinated during agricultural exports."
				/>
				<div class="mt-7 flex items-start gap-3 rounded-[3px] border border-gold/40 bg-ivory p-5 text-xs leading-relaxed text-charcoal-muted">
					<Info class="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
					<p>
						Document requirements depend on the specific product, HS code, origin regulations,
						destination country customs rules, and agreed buyer requirements. Final documentation
						checklists are confirmed prior to order acceptance.
					</p>
				</div>
			</div>

			<div class="lg:col-span-7">
				<div class="grid gap-4 sm:grid-cols-2">
					{#each documents as doc}
						<div class="rounded-[3px] border border-border bg-ivory/50 p-5">
							<div class="flex items-center gap-2 text-forest-deep">
								<FileText class="h-4 w-4 text-gold-dark" />
								<h3 class="font-sans text-sm font-semibold">{doc.name}</h3>
							</div>
							<p class="mt-2 text-xs leading-relaxed text-charcoal-muted">{doc.note}</p>
						</div>
					{/each}
				</div>

				<div class="mt-8">
					<a href="{base}/request-a-quote" class="btn-primary">
						Request a Logistics &amp; Trade Quote
						<ArrowRight class="h-4 w-4" />
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
