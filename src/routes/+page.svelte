<script lang="ts">
	import { base } from '$app/paths';
	import {
		ArrowRight,
		ArrowUpRight,
		CheckCircle2,
		ClipboardCheck,
		Compass,
		Globe2,
		Handshake,
		PackageCheck,
		ShieldCheck,
		Sprout,
		Truck
	} from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import WorldMap from '$lib/components/WorldMap.svelte';
	import { COMPANY, EXPORT_PROCESS_STEPS, WHY_CHOOSE_US } from '$lib/data/company';
	import { PRODUCT_CATEGORIES, getActiveProducts } from '$lib/data/products';

	const activeProducts = getActiveProducts();
	const flagship = activeProducts[0];

	const orgJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: COMPANY.name,
		url: COMPANY.domain,
		email: COMPANY.email,
		description:
			'India-based agricultural products exporter and B2B sourcing partner specializing in dehydrated onion flakes for international markets.'
	};
</script>

<Seo
	title="{COMPANY.name} | Dehydrated Onion Flakes Exporter India"
	description="Trusted Indian B2B agricultural export partner connecting global markets with premium Dehydrated Onion Flakes, structured sourcing, bulk packaging, and export documentation."
	path="/"
	keywords={[
		'dehydrated onion flakes exporter India',
		'Indian agricultural products exporter',
		'bulk dehydrated onion supplier',
		'food ingredient export company',
		'Crown and Crop International'
	]}
	jsonLd={orgJsonLd}
/>

<!-- SECTION A: CINEMATIC HERO -->
<section class="relative overflow-hidden bg-forest-deep text-ivory">
	<img
		src="{base}/images/hero-export.jpg"
		alt="Golden-hour Indian agricultural onion farmland representing quality sourcing at origin"
		class="absolute inset-0 h-full w-full object-cover object-center opacity-55"
	/>
	<div
		class="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/78 to-forest-deep/35"
	></div>
	<div
		class="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/30"
	></div>

	<div class="container-site relative py-24 sm:py-32 lg:py-36">
		<div class="max-w-3xl">
			<p class="eyebrow text-gold-light animate-fade-up">
				{COMPANY.name} · Origin India
			</p>
			<h1
				class="mt-6 font-display text-[2.75rem] leading-[1.06] font-medium text-ivory sm:text-6xl lg:text-[4.35rem] animate-fade-up delay-100"
			>
				Delivering Quality Agricultural Products to Global Markets.
			</h1>
			<p
				class="mt-6 max-w-2xl text-base leading-relaxed text-ivory/82 sm:text-lg animate-fade-up delay-200"
			>
				Your trusted partner for premium agricultural commodities, beginning with our flagship
				export line of <strong class="font-medium text-ivory">Dehydrated Onion Flakes</strong> —
				sourced from India with specification-led coordination for international B2B buyers.
			</p>

			<div class="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center animate-fade-up delay-300">
				<a href="{base}/products" class="btn-gold">
					Explore Our Products
					<ArrowRight class="h-4 w-4" />
				</a>
				<a href="{base}/request-a-quote" class="btn-outline-light">
					Request a Quote
				</a>
			</div>

			<div class="mt-14 grid max-w-2xl grid-cols-2 gap-6 border-t border-ivory/15 pt-7 sm:grid-cols-3">
				<div>
					<p class="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-gold-light">
						Origin
					</p>
					<p class="mt-1 font-display text-xl text-ivory">India</p>
				</div>
				<div>
					<p class="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-gold-light">
						Flagship Line
					</p>
					<p class="mt-1 font-display text-xl text-ivory">Onion Flakes</p>
				</div>
				<div class="col-span-2 sm:col-span-1">
					<p class="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-gold-light">
						Bulk Trade
					</p>
					<p class="mt-1 font-display text-xl text-ivory">20 / 25 kg Packs</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- SECTION B: BUSINESS INTRODUCTION -->
<section class="border-b border-border bg-ivory py-20 lg:py-28">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="lg:col-span-6">
				<SectionHeading
					eyebrow="Who We Are"
					title="Connecting Agricultural Excellence with Global Demand."
					description="Crown & Crop International bridges Indian agricultural sourcing with overseas wholesale buyers, commercial kitchens, seasoning blenders, and food manufacturers. We focus on clear specifications, disciplined documentation, and dependable B2B trade coordination — starting intentionally with one flagship product so every lot receives full attention."
				/>

				<div class="mt-9 grid gap-5 sm:grid-cols-3">
					<div class="border-t border-gold/60 pt-4">
						<Sprout class="h-5 w-5 text-forest" strokeWidth={1.6} />
						<h3 class="mt-3 font-sans text-sm font-semibold text-forest-deep">
							Quality-Focused Sourcing
						</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
							Structured partner evaluation and raw-material alignment from origin.
						</p>
					</div>
					<div class="border-t border-gold/60 pt-4">
						<Compass class="h-5 w-5 text-forest" strokeWidth={1.6} />
						<h3 class="mt-3 font-sans text-sm font-semibold text-forest-deep">
							Supply-Chain Coordination
						</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
							Unified management across processing, packing, inspection, and freight.
						</p>
					</div>
					<div class="border-t border-gold/60 pt-4">
						<Handshake class="h-5 w-5 text-forest" strokeWidth={1.6} />
						<h3 class="mt-3 font-sans text-sm font-semibold text-forest-deep">
							Global Trade Partnerships
						</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
							Transparent communication built for repeat, long-term buyer relationships.
						</p>
					</div>
				</div>

				<div class="mt-9">
					<a href="{base}/about" class="btn-outline-dark">
						About Crown &amp; Crop
						<ArrowRight class="h-4 w-4" />
					</a>
				</div>
			</div>

			<div class="lg:col-span-6">
				<div class="relative">
					<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-white shadow-[0_24px_60px_-28px_rgba(21,61,43,0.22)]">
						<img
							src="{base}/images/indian-farmland.jpg"
							alt="Fertile Indian farmland growing onions in neat rows under golden sunlight"
							class="h-full w-full object-cover"
							loading="lazy"
						/>
					</div>
					<div
						class="mt-4 rounded-[3px] border border-border bg-white p-5 sm:absolute sm:-bottom-7 sm:-left-7 sm:mt-0 sm:max-w-xs sm:shadow-[0_18px_40px_-20px_rgba(21,61,43,0.25)]"
					>
						<p class="eyebrow-plain text-[0.65rem] text-gold-dark">Brand Philosophy</p>
						<p class="mt-2 font-display text-lg leading-snug text-forest-deep">
							“{COMPANY.tagline}”
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- SECTION C: FLAGSHIP PRODUCT SPOTLIGHT (SINGLE ACTIVE PRODUCT) -->
<section class="bg-white py-20 lg:py-28">
	<div class="container-site">
		<div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
			<SectionHeading
				eyebrow="Active Export Product"
				title="Our Flagship Ingredient: Dehydrated Onion Flakes."
				description="We are launching with a single, sharply focused product line to uphold spec alignment, responsive service, and reliable bulk execution — expanding our catalogue progressively based on buyer demand."
			/>
			<a href="{base}/products/{flagship.slug}" class="btn-primary shrink-0">
				View Full Specifications
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>

		<div class="mt-12 grid overflow-hidden rounded-[3px] border border-border bg-ivory lg:grid-cols-12">
			<div class="relative aspect-[4/3] lg:col-span-6 lg:aspect-auto">
				<img
					src="{base}{flagship.heroImage}"
					alt={flagship.gallery[0].alt}
					class="h-full w-full object-cover"
					loading="lazy"
				/>
				<span
					class="absolute left-5 top-5 rounded-[2px] bg-forest-deep/90 px-3 py-1.5 text-[0.66rem] font-semibold tracking-[0.14em] uppercase text-gold-light backdrop-blur-sm"
				>
					Available Now · Flagship Line
				</span>
			</div>

			<div class="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
				<div>
					<p class="text-xs font-semibold tracking-[0.14em] uppercase text-gold-dark">
						{flagship.categoryName}
					</p>
					<h3 class="mt-2 font-display text-3xl font-medium text-forest-deep sm:text-4xl">
						{flagship.name}
					</h3>
					<p class="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-[0.95rem]">
						{flagship.summary}
					</p>

					<!-- Commercial Forms -->
					<div class="mt-7 border-t border-border pt-6">
						<p class="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-forest">
							Formats &amp; Cut Options
						</p>
						<div class="mt-3 flex flex-wrap gap-2">
							{#each flagship.forms as form}
								<span
									class="rounded-[2px] border px-3 py-1.5 text-xs font-medium {form.status === 'available'
										? 'border-forest bg-forest text-ivory'
										: 'border-border bg-white text-charcoal-muted'}"
								>
									{form.name}
									{#if form.status === 'on_request'}
										<span class="ml-1 text-[0.64rem] opacity-70">(On Request)</span>
									{/if}
								</span>
							{/each}
						</div>
					</div>

					<!-- Packaging & Sample Summary -->
					<div class="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
						<div>
							<p class="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-charcoal-muted">
								Bulk Packaging
							</p>
							<p class="mt-1 text-sm font-medium text-forest-deep">
								20 kg / 25 kg Export Options
							</p>
						</div>
						<div>
							<p class="text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-charcoal-muted">
								Specifications &amp; Samples
							</p>
							<p class="mt-1 text-sm font-medium text-forest-deep">
								Available on Request
							</p>
						</div>
					</div>
				</div>

				<div class="mt-8 flex flex-wrap items-center gap-3 pt-2">
					<a href="{base}/request-a-quote?product={flagship.slug}" class="btn-primary">
						Request Specifications &amp; Quote
					</a>
					<a href="{base}/products/{flagship.slug}" class="btn-outline-dark">
						Product Details
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- SECTION D: PRODUCT CATEGORIES (SCALABLE ROADMAP) -->
<section class="border-y border-border bg-ivory py-20 lg:py-28">
	<div class="container-site">
		<SectionHeading
			eyebrow="Catalogue Roadmap"
			title="Built to Scale Across Indian Agricultural Categories."
			description="While Dehydrated Onion Flakes is our sole active export product today, our sourcing architecture is designed to grow thoughtfully into complementary categories as we onboard verified supply partners."
			align="center"
		/>

		<div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each PRODUCT_CATEGORIES as category}
				<article
					class="group flex flex-col justify-between rounded-[3px] border p-7 transition-all duration-200 {category.status === 'active'
						? 'border-forest bg-forest-deep text-ivory shadow-[0_18px_45px_-24px_rgba(15,44,31,0.45)]'
						: 'border-border bg-white text-charcoal hover:border-sage'}"
				>
					<div>
						<div class="flex items-center justify-between gap-3">
							<span
								class="rounded-[2px] px-2.5 py-1 text-[0.64rem] font-semibold tracking-[0.14em] uppercase {category.status === 'active'
									? 'bg-gold text-forest-deep'
									: 'border border-border bg-ivory text-charcoal-muted'}"
							>
								{category.status === 'active' ? 'Active · 1 Product' : 'Planned Expansion'}
							</span>
							{#if category.status === 'active'}
								<ArrowUpRight class="h-4 w-4 text-gold-light" />
							{/if}
						</div>

						<h3
							class="mt-5 font-display text-2xl font-medium {category.status === 'active'
								? 'text-ivory'
								: 'text-forest-deep'}"
						>
							{category.name}
						</h3>
						<p
							class="mt-3 text-sm leading-relaxed {category.status === 'active'
								? 'text-ivory/76'
								: 'text-charcoal-muted'}"
						>
							{category.shortDescription}
						</p>
					</div>

					<div class="mt-7 border-t pt-4 {category.status === 'active' ? 'border-ivory/15' : 'border-border'}">
						{#if category.status === 'active'}
							<a
								href="{base}/products/dehydrated-onion-flakes"
								class="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-gold-light hover:text-ivory"
							>
								Explore Dehydrated Onion Flakes
								<ArrowRight class="h-3.5 w-3.5" />
							</a>
						{:else}
							<a
								href="{base}/request-a-quote?inquiry=future-sourcing"
								class="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
							>
								Register future interest
								<ArrowRight class="h-3.5 w-3.5" />
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- SECTION E: WHY CHOOSE US -->
<section class="bg-white py-20 lg:py-28">
	<div class="container-site">
		<SectionHeading
			eyebrow="Why Partner With Us"
			title="Structured Execution Over Exaggerated Claims."
			description="International buyers value clarity, accurate documentation, and dependable follow-through. Every value commitment below reflects the operating workflow we apply to trade inquiries."
		/>

		<div class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
			{#each WHY_CHOOSE_US as item}
				<div class="border-t border-border pt-6">
					<span class="font-display text-3xl font-medium text-gold-dark">{item.number}</span>
					<h3 class="mt-3 font-display text-2xl font-medium text-forest-deep">{item.title}</h3>
					<p class="mt-2.5 text-sm leading-relaxed text-charcoal-muted">{item.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- SECTION F: SIX-STEP EXPORT PROCESS -->
<section class="border-y border-border bg-ivory py-20 lg:py-28">
	<div class="container-site">
		<SectionHeading
			eyebrow="How We Trade"
			title="Our Six-Step Export Process."
			description="A transparent, specification-first workflow from initial buyer inquiry through vessel dispatch and trade documentation."
			align="center"
		/>

		<!-- Horizontal on desktop, vertical timeline on mobile -->
		<div class="relative mt-14">
			<!-- Connecting line on desktop -->
			<div
				class="absolute left-0 right-0 top-[1.65rem] hidden h-px bg-border lg:block"
				aria-hidden="true"
			></div>

			<ol class="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
				{#each EXPORT_PROCESS_STEPS as item}
					<li class="relative pl-12 lg:pl-0">
						<!-- Vertical mobile line -->
						<span
							class="absolute bottom-0 left-[1.1rem] top-10 w-px bg-border lg:hidden"
							aria-hidden="true"
						></span>

						<div
							class="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-gold bg-ivory font-sans text-xs font-semibold text-forest-deep lg:relative lg:h-[3.3rem] lg:w-[3.3rem] lg:text-sm"
						>
							{item.step}
						</div>

						<h3 class="font-display text-xl leading-snug font-medium text-forest-deep lg:mt-6">
							{item.title}
						</h3>
						<p class="mt-2 text-xs leading-relaxed text-charcoal-muted">
							{item.summary}
						</p>
					</li>
				{/each}
			</ol>
		</div>

		<div class="mt-12 text-center">
			<a href="{base}/logistics" class="btn-outline-dark">
				Explore Logistics &amp; Documentation
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>
	</div>
</section>

<!-- SECTION G: GLOBAL TARGET MARKETS -->
<section class="bg-forest-deep py-20 text-ivory lg:py-28">
	<div class="container-site">
		<div class="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
			<SectionHeading
				eyebrow="Global Reach"
				title="Target International Trade Regions."
				description="From India to high-demand food-service and manufacturing corridors worldwide. Regions shown below represent our target export markets — not claims of existing export volumes or client lists."
				tone="light"
			/>
			<a href="{base}/export-markets" class="btn-outline-light shrink-0">
				View Market Details
				<ArrowRight class="h-4 w-4" />
			</a>
		</div>

		<WorldMap />
	</div>
</section>

<!-- SECTION H: QUALITY COMMITMENT -->
<section class="bg-white py-20 lg:py-28">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12 lg:items-center">
			<div class="order-2 lg:order-1 lg:col-span-5">
				<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-ivory">
					<img
						src="{base}/images/quality-inspection.jpg"
						alt="Quality specialist inspecting dehydrated onion flakes on a stainless steel tray"
						class="h-full w-full object-cover"
						loading="lazy"
					/>
				</div>
				<p class="mt-3 text-xs text-charcoal-muted">
					Illustrative quality-control photography. Buyer-specific lab testing and valid certificates are coordinated and shared only where genuinely held or formally verified for a lot.
				</p>
			</div>

			<div class="order-1 lg:order-2 lg:col-span-7">
				<SectionHeading
					eyebrow="Quality Assurance"
					title="Quality Begins at the Source."
					description="Every commercial shipment follows a documented verification checklist agreed with the buyer before packing — clearly distinguishing current inspection processes from optional third-party certifications."
				/>

				<ul class="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
					{#each [
						{ icon: ShieldCheck, text: 'Supplier evaluation & suitability review' },
						{ icon: ClipboardCheck, text: 'Product specification confirmation' },
						{ icon: PackageCheck, text: 'Batch identification & lot traceability' },
						{ icon: CheckCircle2, text: 'Visual & flake-uniformity inspection' },
						{ icon: Globe2, text: 'Moisture & quality parameters where applicable' },
						{ icon: Truck, text: 'Packaging, container & documentation verification' }
					] as point}
						<li class="flex items-start gap-3 border-b border-border/70 pb-3.5 text-sm text-charcoal">
							<point.icon class="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.8} />
							<span>{point.text}</span>
						</li>
					{/each}
				</ul>

				<div class="mt-8">
					<a href="{base}/quality" class="btn-outline-dark">
						Read Our Quality Approach
						<ArrowRight class="h-4 w-4" />
					</a>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- SECTION I: BUSINESS CTA -->
<section class="relative overflow-hidden bg-forest py-20 text-ivory lg:py-24">
	<img
		src="{base}/images/global-logistics.jpg"
		alt="International shipping containers ready for maritime export at dusk"
		class="absolute inset-0 h-full w-full object-cover opacity-22"
		loading="lazy"
	/>
	<div class="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest/90 to-forest-deep/85"></div>

	<div class="container-site relative">
		<div class="mx-auto max-w-3xl text-center">
			<p class="eyebrow-plain text-gold-light">Start a Commercial Conversation</p>
			<h2 class="mt-4 font-display text-3xl leading-[1.12] font-medium sm:text-5xl">
				Looking for a Reliable Agricultural Export Partner?
			</h2>
			<p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ivory/80">
				Share your product requirements, target quantity, packaging preferences, and destination
				market. Our team will help you explore suitable sourcing, sample evaluation, and export
				options for Dehydrated Onion Flakes.
			</p>
			<div class="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
				<a href="{base}/request-a-quote" class="btn-gold">
					Start Your Inquiry
					<ArrowRight class="h-4 w-4" />
				</a>
				<a href="{base}/contact" class="btn-outline-light">
					Contact Our Trade Desk
				</a>
			</div>
		</div>
	</div>
</section>
