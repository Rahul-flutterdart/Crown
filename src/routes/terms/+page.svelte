<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { COMPANY } from '$lib/data/company';
</script>

<Seo
	title="Terms & Conditions | {COMPANY.name}"
	description="Website terms and conditions for Crown & Crop International's B2B agricultural export catalogue and inquiry platform."
	path="/terms"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-16 text-ivory">
	<div class="container-site max-w-4xl">
		<p class="eyebrow text-gold-light">Legal</p>
		<h1 class="mt-4 font-display text-4xl font-medium sm:text-5xl">Terms &amp; Conditions</h1>
		<p class="mt-3 text-sm text-ivory/75">
			Draft template for review by qualified legal counsel prior to production launch.
		</p>
	</div>
</section>

<section class="bg-ivory py-14 lg:py-20">
	<div class="container-site max-w-4xl space-y-8 rounded-[3px] border border-border bg-white p-8 sm:p-12 text-sm leading-relaxed text-charcoal-muted">
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">1. Website Purpose</h2>
			<p class="mt-2">
				This website provides general business information about {COMPANY.name} and facilitates
				initial B2B trade inquiries. Information displayed on this site does not constitute a
				binding commercial offer, contract, or guarantee of stock availability.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">2. Product Specifications &amp; Imagery</h2>
			<p class="mt-2">
				Agricultural commodities are subject to natural seasonal variation. Final product
				specifications, pricing, MOQs, Incoterms, and packaging formats are confirmed exclusively
				in signed proforma invoices or formal commercial contracts. Representative photography on
				this website is for illustrative context only.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">3. Regulatory Compliance</h2>
			<p class="mt-2">
				Importing buyers remain responsible for verifying destination-country import permits,
				HS codes, labeling obligations, and customs requirements prior to placing confirmed orders.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">4. Intellectual Property</h2>
			<p class="mt-2">
				All brand marks, written copy, layouts, and visual elements published by {COMPANY.name}
				remain protected and may not be reproduced commercially without written permission.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">5. Commercial Inquiries</h2>
			<p class="mt-2">
				Questions regarding these terms may be sent to
				<a href="mailto:{COMPANY.email}" class="font-medium text-forest underline underline-offset-4">{COMPANY.email}</a>.
			</p>
		</section>
	</div>
</section>
