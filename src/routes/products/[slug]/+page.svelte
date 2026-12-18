<script lang="ts">
	import { base } from '$app/paths';
	import {
		ArrowLeft,
		ArrowRight,
		CheckCircle2,
		FileText,
		Info,
		Package,
		ShieldCheck
	} from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const product = $derived(data.product);

	let activeImageIndex = $state(0);
	const activeImage = $derived(product.gallery[activeImageIndex] ?? product.gallery[0]);

	const productJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: product.name,
		description: product.summary,
		category: product.categoryName,
		image: `${COMPANY.domain}${product.heroImage}`,
		brand: {
			'@type': 'Brand',
			name: COMPANY.name
		},
		countryOfOrigin: 'IN'
	});
</script>

<Seo
	title={product.seo.title}
	description={product.seo.description}
	path="/products/{product.slug}"
	ogImage={product.heroImage}
	keywords={product.seo.keywords}
	type="product"
	jsonLd={productJsonLd}
/>

<!-- Breadcrumb Bar -->
<div class="border-b border-border bg-white">
	<div class="container-site flex h-12 items-center gap-2 text-xs text-charcoal-muted">
		<a href="{base}/" class="hover:text-forest">Home</a>
		<span>/</span>
		<a href="{base}/products" class="hover:text-forest">Products</a>
		<span>/</span>
		<span class="font-medium text-forest-deep">{product.name}</span>
	</div>
</div>

<!-- Product Hero & Gallery -->
<section class="bg-ivory py-12 lg:py-20">
	<div class="container-site">
		<a
			href="{base}/products"
			class="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
		>
			<ArrowLeft class="h-3.5 w-3.5" />
			Back to Catalogue
		</a>

		<div class="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
			<!-- Interactive Gallery -->
			<div class="lg:col-span-6">
				<div class="aspect-[4/3] overflow-hidden rounded-[3px] border border-border bg-white">
					<img
						src="{base}{activeImage.src}"
						alt={activeImage.alt}
						class="h-full w-full object-cover transition-opacity duration-300"
					/>
				</div>
				{#if activeImage.caption}
					<p class="mt-2.5 text-xs text-charcoal-muted">{activeImage.caption}</p>
				{/if}

				<div class="mt-4 grid grid-cols-4 gap-3">
					{#each product.gallery as image, idx}
						<button
							type="button"
							onclick={() => (activeImageIndex = idx)}
							class="aspect-[4/3] overflow-hidden rounded-[2px] border transition-all cursor-pointer {activeImageIndex === idx
								? 'border-gold ring-1 ring-gold'
								: 'border-border opacity-75 hover:opacity-100'}"
							aria-label="View image {idx + 1}: {image.alt}"
						>
							<img src="{base}{image.src}" alt={image.alt} class="h-full w-full object-cover" />
						</button>
					{/each}
				</div>
			</div>

			<!-- Product Summary -->
			<div class="lg:col-span-6">
				<div class="flex flex-wrap items-center gap-2.5">
					<span class="rounded-[2px] bg-forest px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-ivory">
						{product.tagline}
					</span>
					<span class="rounded-[2px] border border-border bg-white px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-charcoal-muted">
						{product.categoryName}
					</span>
				</div>

				<h1 class="mt-4 font-display text-4xl leading-[1.08] font-medium text-forest-deep sm:text-5xl">
					{product.name}
				</h1>

				<div class="mt-5 space-y-4 text-sm leading-relaxed text-charcoal-muted sm:text-[0.98rem]">
					{#each product.description as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>

				<div class="mt-8 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
					<div>
						<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
							Origin
						</p>
						<p class="mt-1 text-sm font-semibold text-forest-deep">India</p>
					</div>
					<div>
						<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
							Bulk Options
						</p>
						<p class="mt-1 text-sm font-semibold text-forest-deep">20 kg / 25 kg</p>
					</div>
					<div>
						<p class="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
							Evaluation Samples
						</p>
						<p class="mt-1 text-sm font-semibold text-forest-deep">On Request</p>
					</div>
				</div>

				<div class="mt-8 flex flex-col gap-3 sm:flex-row">
					<a href="{base}/request-a-quote?product={product.slug}" class="btn-primary">
						Request Specifications &amp; Quote
						<ArrowRight class="h-4 w-4" />
					</a>
					<a href="{base}/request-a-quote?product={product.slug}&type=sample" class="btn-outline-dark">
						Request Test Sample
					</a>
				</div>

				<div class="mt-6 flex items-start gap-2.5 rounded-[2px] border border-border bg-white p-4 text-xs leading-relaxed text-charcoal-muted">
					<Info class="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
					<p>{product.samplePolicy}</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Available Product Forms -->
<section class="border-y border-border bg-white py-20 lg:py-24">
	<div class="container-site">
		<SectionHeading
			eyebrow="Formats & Cuts"
			title="Dehydrated Onion Forms."
			description="Flakes (kibbled) is our primary flagship offering. Additional cuts below may be coordinated upon inquiry subject to lot availability and MOQ."
		/>

		<div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
			{#each product.forms as form}
				<div
					class="flex flex-col justify-between rounded-[3px] border p-5 {form.status === 'available'
						? 'border-forest bg-forest-deep text-ivory'
						: 'border-border bg-ivory/60 text-charcoal'}"
				>
					<div>
						<span
							class="text-[0.62rem] font-semibold tracking-[0.14em] uppercase {form.status === 'available'
								? 'text-gold-light'
								: 'text-gold-dark'}"
						>
							{form.cut}
						</span>
						<h3
							class="mt-2 font-display text-2xl font-medium {form.status === 'available'
								? 'text-ivory'
								: 'text-forest-deep'}"
						>
							{form.name}
						</h3>
						<p
							class="mt-2.5 text-xs leading-relaxed {form.status === 'available'
								? 'text-ivory/76'
								: 'text-charcoal-muted'}"
						>
							{form.description}
						</p>
					</div>
					<a
						href="{base}/request-a-quote?product={product.slug}&form={encodeURIComponent(form.name)}"
						class="mt-5 inline-flex items-center gap-1 text-[0.72rem] font-semibold uppercase tracking-[0.08em] {form.status === 'available'
							? 'text-gold-light hover:text-ivory'
							: 'text-forest hover:text-gold-dark'}"
					>
						Inquire
						<ArrowRight class="h-3 w-3" />
					</a>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Dynamic Specification Table -->
<section class="bg-ivory py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12">
			<div class="lg:col-span-4">
				<SectionHeading
					eyebrow="Technical Parameters"
					title="Product Specifications."
					description="To preserve complete accuracy, we never publish unverified lab values. Parameters confirmed per lot are clearly indicated as “Available on request.”"
				/>
				<div class="mt-7 rounded-[3px] border border-border bg-white p-5">
					<div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
						<FileText class="h-4 w-4 text-gold-dark" />
						HS Code Note
					</div>
					<p class="mt-2.5 text-xs leading-relaxed text-charcoal-muted">
						{product.hsCodeNote}
					</p>
				</div>
			</div>

			<div class="lg:col-span-8">
				<div class="overflow-hidden rounded-[3px] border border-border bg-white">
					<table class="w-full text-left text-sm">
						<thead class="border-b border-border bg-ivory-dark/60">
							<tr>
								<th class="px-5 py-3.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-forest-deep">
									Parameter
								</th>
								<th class="px-5 py-3.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-forest-deep">
									Status / Details
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-border">
							{#each product.specifications as spec}
								<tr class="align-top transition-colors hover:bg-ivory/40">
									<td class="w-2/5 px-5 py-4 font-medium text-forest-deep">
										{spec.label}
									</td>
									<td class="px-5 py-4">
										<p class="{spec.value === 'Available on request' ? 'italic text-charcoal-muted' : 'font-medium text-charcoal'}">
											{spec.value}
										</p>
										{#if spec.note}
											<p class="mt-1 text-xs text-charcoal-muted/85">{spec.note}</p>
										{/if}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Packaging & Applications -->
<section class="border-t border-border bg-white py-20 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12">
			<div class="lg:col-span-7">
				<SectionHeading
					eyebrow="Export Packaging"
					title="Bulk Packaging Options."
					description="Designed to shield hygroscopic dehydrated onion flakes from humidity and handling stress across ocean and inland transit."
				/>
				<div class="mt-8 grid gap-4 sm:grid-cols-3">
					{#each product.packagingOptions as pack}
						<div class="rounded-[3px] border border-border bg-ivory/60 p-5">
							<Package class="h-5 w-5 text-gold-dark" strokeWidth={1.6} />
							<p class="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
								{pack.weight}
							</p>
							<h3 class="mt-1 font-display text-xl font-medium text-forest-deep">
								{pack.title}
							</h3>
							<p class="mt-2 text-xs leading-relaxed text-charcoal-muted">
								{pack.details}
							</p>
						</div>
					{/each}
				</div>
			</div>

			<div class="lg:col-span-5">
				<SectionHeading
					eyebrow="End Uses"
					title="Commercial Applications."
				/>
				<ul class="mt-6 space-y-3">
					{#each product.applications as app}
						<li class="flex items-start gap-3 border-b border-border/70 pb-3 text-sm text-charcoal">
							<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-forest" />
							<span>{app}</span>
						</li>
					{/each}
				</ul>
				<div class="mt-6 flex items-center gap-2 text-xs text-charcoal-muted">
					<ShieldCheck class="h-4 w-4 text-gold-dark" />
					<a href="{base}/quality" class="underline underline-offset-4 hover:text-forest">
						Review our quality assurance workflow
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
