<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { COMPANY } from '$lib/data/company';
</script>

<Seo
	title="Privacy Policy | {COMPANY.name}"
	description="Privacy policy outlining how Crown & Crop International collects, handles, and protects B2B inquiry information."
	path="/privacy-policy"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-16 text-ivory">
	<div class="container-site max-w-4xl">
		<p class="eyebrow text-gold-light">Legal</p>
		<h1 class="mt-4 font-display text-4xl font-medium sm:text-5xl">Privacy Policy</h1>
		<p class="mt-3 text-sm text-ivory/75">
			Draft template for review by qualified legal counsel prior to production launch.
		</p>
	</div>
</section>

<section class="bg-ivory py-14 lg:py-20">
	<div class="container-site max-w-4xl space-y-8 rounded-[3px] border border-border bg-white p-8 sm:p-12 text-sm leading-relaxed text-charcoal-muted">
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">1. Information We Collect</h2>
			<p class="mt-2">
				When you submit a Request for Quotation (RFQ) or contact inquiry, {COMPANY.name} may
				collect your name, company name, business email address, phone number, country, destination
				port, product requirements, and any optional specification files you upload.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">2. How We Use Information</h2>
			<p class="mt-2">
				Inquiry details are used exclusively to respond to commercial requests, confirm product
				specifications, coordinate sample dispatch, prepare export quotations, and comply with
				applicable international trade regulations. We do not sell buyer contact information.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">3. Frontend Preview Notice</h2>
			<p class="mt-2">
				During the current frontend preview phase, form submissions are stored locally in your
				browser storage only and are not transmitted to an external server or database.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">4. Data Protection &amp; Retention</h2>
			<p class="mt-2">
				Upon backend deployment, inquiry records and uploaded documents will be stored securely
				with restricted administrative access and retained only as long as commercially or legally
				necessary.
			</p>
		</section>
		<section>
			<h2 class="font-display text-2xl font-medium text-forest-deep">5. Contact Regarding Privacy</h2>
			<p class="mt-2">
				To request updates or deletion of your inquiry data, contact us at
				<a href="mailto:{COMPANY.email}" class="font-medium text-forest underline underline-offset-4">{COMPANY.email}</a>.
			</p>
		</section>
	</div>
</section>
