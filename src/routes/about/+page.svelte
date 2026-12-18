<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, Compass, Eye, Globe2, ShieldCheck, Sprout, Target } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	const pillars = [
		{
			icon: Eye,
			title: 'Our Vision',
			text: 'To build a trusted, transparent Indian agricultural export house recognized globally for specification accuracy, honest communication, and disciplined supply-chain execution.'
		},
		{
			icon: Target,
			title: 'Our Mission',
			text: 'To connect international food manufacturers, distributors, and commercial kitchens with dependable Indian agricultural ingredients — starting with excellence in Dehydrated Onion Flakes and expanding carefully by buyer demand.'
		},
		{
			icon: Compass,
			title: 'Business Philosophy',
			text: 'We believe credibility in international trade is earned shipment by shipment: confirm realistic parameters up front, pack to protect product integrity, document accurately, and never over-promise.'
		}
	];
</script>

<Seo
	title="About Us | {COMPANY.name}"
	description="Learn about Crown & Crop International — an India-based agricultural sourcing and B2B export partner committed to transparency, quality coordination, and long-term global trade."
	path="/about"
/>

<!-- Page Hero -->
<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">About Crown &amp; Crop International</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			{COMPANY.positioning}
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			Headquartered in India, Crown &amp; Crop International is built as a focused, modern B2B
			agricultural export partner serving global wholesale buyers, food-service suppliers, and
			ingredient manufacturers.
		</p>
	</div>
</section>

<!-- Company Overview + Brand Emblem -->
<section class="border-b border-border bg-ivory py-20 lg:py-28">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="lg:col-span-7">
				<SectionHeading
					eyebrow="Company Overview"
					title="Deliberate Focus Before Broad Expansion."
				/>
				<div class="mt-6 space-y-5 text-sm leading-relaxed text-charcoal-muted sm:text-[0.98rem]">
					<p>
						Crown &amp; Crop International operates at the intersection of Indian agricultural
						sourcing and international B2B trade coordination. Rather than listing an unmanageable
						catalogue from day one, we are intentionally launching with a single core product —
						<strong class="font-medium text-forest-deep">Dehydrated Onion Flakes</strong> — so our
						team can maintain tight alignment across supplier coordination, quality verification,
						packaging, and export documentation.
					</p>
					<p>
						As verified supplier relationships and buyer requirements grow, our scalable trade
						platform will progressively introduce complementary dehydrated vegetables, spices,
						grains, and processed food ingredients.
					</p>
					<p>
						We hold ourselves to a strict transparency standard: we do not fabricate export
						volumes, founding histories, facility ownership, client testimonials, or certifications.
						Every commercial capability, specification, and certificate we share is confirmed
						honestly on an inquiry-by-inquiry basis.
					</p>
				</div>
			</div>

			<div class="lg:col-span-5">
				<div class="overflow-hidden rounded-[3px] border border-border bg-white p-3 shadow-[0_24px_60px_-28px_rgba(21,61,43,0.22)]">
					<img
						src="{base}/images/brand-logo-card.jpg"
						alt="Crown & Crop International embossed gold crown and wheat emblem"
						class="h-auto w-full rounded-[2px] object-cover"
					/>
				</div>
				<p class="mt-3 text-center text-xs tracking-[0.04em] text-charcoal-muted">
					{COMPANY.name} — {COMPANY.tagline}
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Vision / Mission / Philosophy -->
<section class="bg-white py-20 lg:py-28">
	<div class="container-site">
		<div class="grid gap-8 lg:grid-cols-3">
			{#each pillars as item}
				<div class="rounded-[3px] border border-border bg-ivory/60 p-8">
					<item.icon class="h-6 w-6 text-gold-dark" strokeWidth={1.6} />
					<h2 class="mt-5 font-display text-3xl font-medium text-forest-deep">{item.title}</h2>
					<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">{item.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Sourcing, Quality, and Trade Approach -->
<section class="border-t border-border bg-ivory py-20 lg:py-28">
	<div class="container-site">
		<SectionHeading
			eyebrow="How We Operate"
			title="Three Commitments Guiding Every Inquiry."
			align="center"
		/>

		<div class="mt-12 grid gap-8 lg:grid-cols-3">
			<div class="border-t-2 border-forest bg-white p-8 shadow-[var(--shadow-subtle)]">
				<Sprout class="h-5 w-5 text-forest" strokeWidth={1.7} />
				<h3 class="mt-4 font-display text-2xl font-medium text-forest-deep">
					Our Sourcing Approach
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">
					We coordinate directly with vetted Indian processing and sourcing partners aligned with
					food-grade handling, seasonal onion availability, and buyer-defined cut and moisture
					targets. Evaluation samples are prioritized before bulk commitment.
				</p>
			</div>

			<div class="border-t-2 border-gold bg-white p-8 shadow-[var(--shadow-subtle)]">
				<ShieldCheck class="h-5 w-5 text-gold-dark" strokeWidth={1.7} />
				<h3 class="mt-4 font-display text-2xl font-medium text-forest-deep">
					Our Commitment to Quality
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">
					Quality begins with clear specifications. Before shipment preparation, lots undergo
					structured visual checks, packaging inspection, and lot identification. Applicable
					third-party lab testing is coordinated when requested in the commercial agreement.
				</p>
			</div>

			<div class="border-t-2 border-forest bg-white p-8 shadow-[var(--shadow-subtle)]">
				<Globe2 class="h-5 w-5 text-forest" strokeWidth={1.7} />
				<h3 class="mt-4 font-display text-2xl font-medium text-forest-deep">
					Our International Trade Approach
				</h3>
				<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">
					International commerce demands documentation discipline. We work closely with buyers,
					customs requirements, and freight partners to align Incoterms, HS code verification,
					shipping marks, and port-ready paperwork before vessel departure.
				</p>
			</div>
		</div>

		<div class="mt-14 text-center">
			<a href="{base}/request-a-quote" class="btn-primary">
				Discuss Your Sourcing Requirements
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>
