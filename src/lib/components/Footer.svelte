<script lang="ts">
	import { base } from '$app/paths';
	import { Mail, MapPin, Phone, Linkedin, ArrowUpRight } from 'lucide-svelte';
	import BrandLogo from './BrandLogo.svelte';
	import { COMPANY } from '$lib/data/company';
	import { PRODUCT_CATEGORIES } from '$lib/data/products';

	const year = new Date().getFullYear();
</script>

<footer class="bg-forest-deep text-ivory">
	<div class="container-site py-16 lg:py-20">
		<div class="grid gap-12 lg:grid-cols-12">
			<!-- Brand Column -->
			<div class="lg:col-span-4">
				<BrandLogo variant="light" size="md" showTagline={true} />
				<p class="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
					An India-based international agricultural sourcing and export partner, launching with
					premium Dehydrated Onion Flakes for wholesale buyers, commercial kitchens, and food
					manufacturers worldwide.
				</p>
				<div class="mt-6 flex items-center gap-3">
					<a
						href={COMPANY.linkedinUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-ivory/20 text-ivory/80 transition-colors hover:border-gold hover:text-gold-light"
						aria-label="Crown & Crop International on LinkedIn"
					>
						<Linkedin class="h-4 w-4" />
					</a>
					<a
						href="{base}/request-a-quote"
						class="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-gold-light hover:text-ivory"
					>
						Start an RFQ
						<ArrowUpRight class="h-3.5 w-3.5" />
					</a>
				</div>
			</div>

			<!-- Navigation -->
			<div class="sm:col-span-1 lg:col-span-2">
				<h3 class="font-sans text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-gold-light">
					Company
				</h3>
				<ul class="mt-5 space-y-3 text-sm text-ivory/75">
					<li><a href="{base}/" class="transition-colors hover:text-ivory">Home</a></li>
					<li><a href="{base}/about" class="transition-colors hover:text-ivory">About Us</a></li>
					<li><a href="{base}/quality" class="transition-colors hover:text-ivory">Quality Assurance</a></li>
					<li><a href="{base}/processing-packaging" class="transition-colors hover:text-ivory">Processing &amp; Packaging</a></li>
					<li><a href="{base}/export-markets" class="transition-colors hover:text-ivory">Export Markets</a></li>
					<li><a href="{base}/logistics" class="transition-colors hover:text-ivory">Logistics &amp; Supply Chain</a></li>
					<li><a href="{base}/sustainability" class="transition-colors hover:text-ivory">Sustainability</a></li>
					<li><a href="{base}/insights" class="transition-colors hover:text-ivory">Insights</a></li>
				</ul>
			</div>

			<!-- Product Categories -->
			<div class="sm:col-span-1 lg:col-span-3">
				<h3 class="font-sans text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-gold-light">
					Product Categories
				</h3>
				<ul class="mt-5 space-y-3 text-sm text-ivory/75">
					{#each PRODUCT_CATEGORIES as cat}
						<li class="flex items-center gap-2">
							<a
								href={cat.status === 'active' ? `${base}/products/dehydrated-onion-flakes` : `${base}/products`}
								class="transition-colors hover:text-ivory"
							>
								{cat.name}
							</a>
							{#if cat.status === 'active'}
								<span class="rounded-[2px] border border-gold/40 px-1.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wider text-gold-light">
									Active
								</span>
							{/if}
						</li>
					{/each}
				</ul>
			</div>

			<!-- Contact -->
			<div class="lg:col-span-3">
				<h3 class="font-sans text-[0.72rem] font-semibold tracking-[0.18em] uppercase text-gold-light">
					Trade Desk
				</h3>
				<ul class="mt-5 space-y-4 text-sm text-ivory/75">
					<li class="flex items-start gap-3">
						<Mail class="mt-0.5 h-4 w-4 shrink-0 text-gold" />
						<a href="mailto:{COMPANY.email}" class="break-all transition-colors hover:text-ivory">
							{COMPANY.email}
						</a>
					</li>
					<li class="flex items-start gap-3">
						<Phone class="mt-0.5 h-4 w-4 shrink-0 text-gold" />
						<div class="flex flex-col gap-1">
							<a href="tel:{COMPANY.phoneRaw}" class="transition-colors hover:text-ivory">
								{COMPANY.phonePlaceholder}
							</a>
							<a
								href={COMPANY.whatsappUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="text-xs text-gold-light hover:text-ivory"
							>
								Chat on WhatsApp →
							</a>
						</div>
					</li>
					<li class="flex items-start gap-3">
						<MapPin class="mt-0.5 h-4 w-4 shrink-0 text-gold" />
						<span>{COMPANY.officeAddress}</span>
					</li>
				</ul>
				<div class="mt-6">
					<a href="{base}/contact" class="btn-outline-light !px-4 !py-2 !text-xs">
						Contact Our Team
					</a>
				</div>
			</div>
		</div>

		<!-- Bottom Legal Bar -->
		<div
			class="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center"
		>
			<p>© {year} {COMPANY.name}. All rights reserved. Origin: India.</p>
			<div class="flex flex-wrap items-center gap-6">
				<a href="{base}/privacy-policy" class="transition-colors hover:text-ivory">Privacy Policy</a>
				<a href="{base}/terms" class="transition-colors hover:text-ivory">Terms &amp; Conditions</a>
				<a href="{base}/request-a-quote" class="transition-colors hover:text-gold-light">Request a Quote</a>
			</div>
		</div>
	</div>
</footer>
