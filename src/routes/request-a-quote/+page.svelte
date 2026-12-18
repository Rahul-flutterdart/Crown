<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import {
		ArrowRight,
		Check,
		CheckCircle2,
		Copy,
		FileUp,
		ShieldCheck,
		Trash2
	} from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { COMPANY } from '$lib/data/company';
	import { COUNTRIES } from '$lib/data/countries';
	import { getActiveProducts } from '$lib/data/products';
	import type { RfqInquiry } from '$lib/types';

	const activeProducts = getActiveProducts();
	const flagship = activeProducts[0];

	let fullName = $state('');
	let companyName = $state('');
	let businessEmail = $state('');
	let phoneNumber = $state('');
	let country = $state('');
	let productName = $state(flagship.name);
	let productForm = $state('Onion Flakes (Kibbled)');
	let requiredQuantity = $state('');
	let quantityUnit = $state('Metric Tons (MT)');
	let preferredPackaging = $state('20 kg Bulk Export Pack');
	let destinationPort = $state('');
	let targetDeliveryDate = $state('');
	let productSpecifications = $state('');
	let additionalRequirements = $state('');
	let honeypot = $state('');

	let attachedFile = $state<File | null>(null);
	let fileError = $state('');
	let errors = $state<Record<string, string>>({});
	let isSubmitting = $state(false);
	let receipt = $state<RfqInquiry | null>(null);
	let copied = $state(false);

	$effect(() => {
		const params = page.url.searchParams;
		const formParam = params.get('form');
		const inquiryParam = params.get('inquiry');
		const typeParam = params.get('type');

		if (formParam) {
			productForm = formParam;
		}
		if (inquiryParam === 'future-sourcing') {
			productName = 'Future / Other Agricultural Product (Custom Inquiry)';
		}
		if (typeParam === 'sample' && !additionalRequirements) {
			additionalRequirements = 'Requesting a kitchen / buyer evaluation sample prior to bulk order.';
		}
	});

	function handleFileChange(e: Event) {
		fileError = '';
		const input = e.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		const allowedTypes = [
			'application/pdf',
			'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			'application/msword',
			'image/jpeg',
			'image/png'
		];
		const maxBytes = 10 * 1024 * 1024;

		if (!allowedTypes.includes(file.type)) {
			fileError = 'Please upload a PDF, DOC/DOCX, JPG, or PNG file.';
			input.value = '';
			return;
		}
		if (file.size > maxBytes) {
			fileError = 'File size must be under 10 MB.';
			input.value = '';
			return;
		}
		attachedFile = file;
	}

	function validate(): boolean {
		const next: Record<string, string> = {};
		if (!fullName.trim()) next.fullName = 'Full name is required.';
		if (!companyName.trim()) next.companyName = 'Company name is required.';
		if (!businessEmail.trim()) {
			next.businessEmail = 'Business email is required.';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
			next.businessEmail = 'Enter a valid email address.';
		}
		if (!phoneNumber.trim()) next.phoneNumber = 'Phone or WhatsApp number is required.';
		if (!country) next.country = 'Please select your country.';
		if (!productName) next.productName = 'Select a product.';
		if (!requiredQuantity.trim()) next.requiredQuantity = 'Enter estimated quantity or "Sample".';
		if (!destinationPort.trim()) next.destinationPort = 'Enter destination port or country.';

		errors = next;
		return Object.keys(next).length === 0;
	}

	function generateRefId(): string {
		const year = new Date().getFullYear();
		const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
		const num = Math.floor(100 + Math.random() * 900);
		return `CCI-RFQ-${year}-${num}${rand}`;
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (honeypot.trim() !== '') return;
		if (!validate()) return;

		isSubmitting = true;

		setTimeout(() => {
			const record: RfqInquiry = {
				referenceId: generateRefId(),
				submittedAt: new Date().toISOString(),
				status: 'New',
				fullName: fullName.trim(),
				companyName: companyName.trim(),
				businessEmail: businessEmail.trim(),
				phoneNumber: phoneNumber.trim(),
				country,
				productName,
				productForm,
				requiredQuantity: requiredQuantity.trim(),
				quantityUnit,
				preferredPackaging,
				destinationPort: destinationPort.trim(),
				targetDeliveryDate,
				productSpecifications: productSpecifications.trim(),
				additionalRequirements: additionalRequirements.trim(),
				attachedFileName: attachedFile?.name,
				attachedFileSize: attachedFile?.size
			};

			try {
				const existing = JSON.parse(localStorage.getItem('cci_rfq_inquiries') || '[]');
				existing.unshift(record);
				localStorage.setItem('cci_rfq_inquiries', JSON.stringify(existing));
			} catch {
				// Ignore local storage errors
			}

			receipt = record;
			isSubmitting = false;
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}, 450);
	}

	async function copyRef() {
		if (!receipt) return;
		try {
			await navigator.clipboard.writeText(receipt.referenceId);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			// Fallback silent
		}
	}

	function resetForm() {
		receipt = null;
		fullName = '';
		companyName = '';
		businessEmail = '';
		phoneNumber = '';
		country = '';
		requiredQuantity = '';
		destinationPort = '';
		targetDeliveryDate = '';
		productSpecifications = '';
		additionalRequirements = '';
		attachedFile = null;
		errors = {};
	}
</script>

<Seo
	title="Request a Quote (RFQ) | {COMPANY.name}"
	description="Submit a structured B2B Request for Quotation for Indian Dehydrated Onion Flakes, bulk export packaging, product specifications, and evaluation samples."
	path="/request-a-quote"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-16 text-ivory lg:py-20">
	<div class="container-site">
		<p class="eyebrow text-gold-light">B2B Request for Quotation</p>
		<h1 class="mt-4 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl">
			Request a Bulk Export Quote or Sample.
		</h1>
		<p class="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/78 sm:text-base">
			Share your target product specifications, volume, packaging format, and destination port. Our
			system assigns a unique reference number immediately for seamless trade follow-up.
		</p>
	</div>
</section>

<section class="bg-ivory py-14 lg:py-20">
	<div class="container-site">
		{#if receipt}
			<div class="mx-auto max-w-3xl rounded-[3px] border border-border bg-white p-8 sm:p-12 shadow-[var(--shadow-subtle)]">
				<div class="text-center">
					<CheckCircle2 class="mx-auto h-12 w-12 text-forest" strokeWidth={1.6} />
					<p class="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
						Inquiry Recorded · Status: {receipt.status}
					</p>
					<h2 class="mt-2 font-display text-3xl font-medium text-forest-deep sm:text-4xl">
						Thank You for Your RFQ Submission.
					</h2>
					<p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal-muted">
						Your request has been validated and saved locally in this frontend preview with the
						reference number below. When the backend database and email service are connected, this
						exact payload will route straight to the sales dashboard and trigger confirmation emails.
					</p>

					<div class="mt-6 inline-flex items-center gap-3 rounded-[2px] border border-gold bg-ivory px-5 py-3">
						<span class="font-mono text-base font-semibold tracking-wider text-forest-deep">
							{receipt.referenceId}
						</span>
						<button
							type="button"
							onclick={copyRef}
							class="inline-flex items-center gap-1 rounded-[2px] border border-border bg-white px-2.5 py-1 text-xs font-medium text-forest hover:border-forest cursor-pointer"
						>
							{#if copied}
								<Check class="h-3.5 w-3.5 text-forest" /> Copied
							{:else}
								<Copy class="h-3.5 w-3.5" /> Copy
							{/if}
						</button>
					</div>
				</div>

				<div class="mt-9 grid gap-4 border-y border-border py-6 text-sm sm:grid-cols-2">
					<div>
						<span class="text-xs uppercase tracking-wider text-charcoal-muted">Buyer</span>
						<p class="font-medium text-forest-deep">{receipt.fullName} · {receipt.companyName}</p>
					</div>
					<div>
						<span class="text-xs uppercase tracking-wider text-charcoal-muted">Contact</span>
						<p class="font-medium text-forest-deep">{receipt.businessEmail}</p>
					</div>
					<div>
						<span class="text-xs uppercase tracking-wider text-charcoal-muted">Product / Format</span>
						<p class="font-medium text-forest-deep">{receipt.productName} ({receipt.productForm})</p>
					</div>
					<div>
						<span class="text-xs uppercase tracking-wider text-charcoal-muted">Quantity &amp; Packing</span>
						<p class="font-medium text-forest-deep">
							{receipt.requiredQuantity} {receipt.quantityUnit} · {receipt.preferredPackaging}
						</p>
					</div>
					<div>
						<span class="text-xs uppercase tracking-wider text-charcoal-muted">Destination</span>
						<p class="font-medium text-forest-deep">{receipt.destinationPort}, {receipt.country}</p>
					</div>
					{#if receipt.attachedFileName}
						<div>
							<span class="text-xs uppercase tracking-wider text-charcoal-muted">Specification File</span>
							<p class="font-medium text-forest-deep">{receipt.attachedFileName}</p>
						</div>
					{/if}
				</div>

				<div class="mt-8 flex flex-wrap justify-center gap-3">
					<button type="button" onclick={resetForm} class="btn-outline-dark">
						Submit Another RFQ
					</button>
					<a href="{base}/products/dehydrated-onion-flakes" class="btn-primary">
						Back to Product Details
					</a>
				</div>
			</div>
		{:else}
			<div class="grid gap-10 lg:grid-cols-12">
				<!-- Main RFQ Form -->
				<div class="lg:col-span-8">
					<form
						onsubmit={handleSubmit}
						class="space-y-8 rounded-[3px] border border-border bg-white p-7 sm:p-10 shadow-[var(--shadow-subtle)]"
						novalidate
					>
						<!-- Spam Honeypot -->
						<input
							type="text"
							name="company_fax"
							bind:value={honeypot}
							tabindex="-1"
							autocomplete="off"
							class="hidden"
							aria-hidden="true"
						/>

						<!-- Group 1: Buyer Contact -->
						<div>
							<h2 class="border-b border-border pb-3 font-display text-2xl font-medium text-forest-deep">
								1. Buyer Information
							</h2>
							<div class="mt-5 grid gap-5 sm:grid-cols-2">
								<div>
									<label for="rfq-name" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Full Name <span class="text-gold-dark">*</span>
									</label>
									<input
										id="rfq-name"
										type="text"
										bind:value={fullName}
										placeholder="Enter full name"
										class="mt-1.5 w-full rounded-[2px] border {errors.fullName ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
									{#if errors.fullName}<p class="mt-1 text-xs text-red-700">{errors.fullName}</p>{/if}
								</div>

								<div>
									<label for="rfq-company" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Company Name <span class="text-gold-dark">*</span>
									</label>
									<input
										id="rfq-company"
										type="text"
										bind:value={companyName}
										placeholder="Organization / Trading company"
										class="mt-1.5 w-full rounded-[2px] border {errors.companyName ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
									{#if errors.companyName}<p class="mt-1 text-xs text-red-700">{errors.companyName}</p>{/if}
								</div>

								<div>
									<label for="rfq-email" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Business Email <span class="text-gold-dark">*</span>
									</label>
									<input
										id="rfq-email"
										type="email"
										bind:value={businessEmail}
										placeholder="procurement@company.com"
										class="mt-1.5 w-full rounded-[2px] border {errors.businessEmail ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
									{#if errors.businessEmail}<p class="mt-1 text-xs text-red-700">{errors.businessEmail}</p>{/if}
								</div>

								<div>
									<label for="rfq-phone" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Phone / WhatsApp Number <span class="text-gold-dark">*</span>
									</label>
									<input
										id="rfq-phone"
										type="tel"
										bind:value={phoneNumber}
										placeholder="+971 / +44 / +1 ..."
										class="mt-1.5 w-full rounded-[2px] border {errors.phoneNumber ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
									{#if errors.phoneNumber}<p class="mt-1 text-xs text-red-700">{errors.phoneNumber}</p>{/if}
								</div>

								<div class="sm:col-span-2">
									<label for="rfq-country" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Buyer Country <span class="text-gold-dark">*</span>
									</label>
									<select
										id="rfq-country"
										bind:value={country}
										class="mt-1.5 w-full rounded-[2px] border {errors.country ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									>
										<option value="">Select country</option>
										{#each COUNTRIES as c}
											<option value={c}>{c}</option>
										{/each}
									</select>
									{#if errors.country}<p class="mt-1 text-xs text-red-700">{errors.country}</p>{/if}
								</div>
							</div>
						</div>

						<!-- Group 2: Product & Volume -->
						<div>
							<h2 class="border-b border-border pb-3 font-display text-2xl font-medium text-forest-deep">
								2. Product &amp; Shipment Requirements
							</h2>
							<div class="mt-5 grid gap-5 sm:grid-cols-2">
								<div>
									<label for="rfq-product" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Product Interested In <span class="text-gold-dark">*</span>
									</label>
									<select
										id="rfq-product"
										bind:value={productName}
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									>
										<option value="Dehydrated Onion Flakes">Dehydrated Onion Flakes (Active Flagship)</option>
										<option value="Future / Other Agricultural Product (Custom Inquiry)">
											Future / Other Agricultural Product (Custom Inquiry)
										</option>
									</select>
								</div>

								<div>
									<label for="rfq-form" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Preferred Form / Cut
									</label>
									<select
										id="rfq-form"
										bind:value={productForm}
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									>
										<option value="Onion Flakes (Kibbled)">Onion Flakes (Kibbled — Primary)</option>
										<option value="Onion Chopped">Onion Chopped (On Request)</option>
										<option value="Onion Minced">Onion Minced (On Request)</option>
										<option value="Onion Granules">Onion Granules (On Request)</option>
										<option value="Onion Powder">Onion Powder (On Request)</option>
										<option value="Not Sure / Recommend">Not Sure / Recommend</option>
									</select>
								</div>

								<div>
									<label for="rfq-qty" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Required Quantity <span class="text-gold-dark">*</span>
									</label>
									<div class="mt-1.5 flex gap-2">
										<input
											id="rfq-qty"
											type="text"
											bind:value={requiredQuantity}
											placeholder="e.g. 14 or Sample"
											class="w-full rounded-[2px] border {errors.requiredQuantity ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
										/>
										<select
											aria-label="Quantity unit"
											bind:value={quantityUnit}
											class="w-40 shrink-0 rounded-[2px] border border-border bg-ivory/40 px-2.5 py-2.5 text-xs focus:border-forest focus:bg-white focus:outline-none"
										>
											<option>Metric Tons (MT)</option>
											<option>Kilograms (kg)</option>
											<option>20ft FCL</option>
											<option>40ft FCL</option>
											<option>Test Sample</option>
										</select>
									</div>
									{#if errors.requiredQuantity}<p class="mt-1 text-xs text-red-700">{errors.requiredQuantity}</p>{/if}
								</div>

								<div>
									<label for="rfq-pack" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Preferred Packaging
									</label>
									<select
										id="rfq-pack"
										bind:value={preferredPackaging}
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									>
										<option>20 kg Bulk Export Pack</option>
										<option>25 kg Bulk Export Pack</option>
										<option>Custom Private Label / Retail</option>
										<option>Sample Pouch</option>
									</select>
								</div>

								<div>
									<label for="rfq-port" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Destination Port / Country <span class="text-gold-dark">*</span>
									</label>
									<input
										id="rfq-port"
										type="text"
										bind:value={destinationPort}
										placeholder="e.g. Jebel Ali Port, UAE"
										class="mt-1.5 w-full rounded-[2px] border {errors.destinationPort ? 'border-red-500' : 'border-border'} bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
									{#if errors.destinationPort}<p class="mt-1 text-xs text-red-700">{errors.destinationPort}</p>{/if}
								</div>

								<div>
									<label for="rfq-date" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Target Delivery Window
									</label>
									<input
										id="rfq-date"
										type="date"
										bind:value={targetDeliveryDate}
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									/>
								</div>
							</div>
						</div>

						<!-- Group 3: Specs & Upload -->
						<div>
							<h2 class="border-b border-border pb-3 font-display text-2xl font-medium text-forest-deep">
								3. Specifications &amp; Documentation
							</h2>
							<div class="mt-5 space-y-5">
								<div>
									<label for="rfq-specs" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Product Specifications
									</label>
									<textarea
										id="rfq-specs"
										rows="3"
										bind:value={productSpecifications}
										placeholder="Preferred moisture max %, color tone, cut size range, microbiological or destination testing requirements..."
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									></textarea>
								</div>

								<div>
									<label for="rfq-notes" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Additional Requirements
									</label>
									<textarea
										id="rfq-notes"
										rows="3"
										bind:value={additionalRequirements}
										placeholder="Incoterms preference (FOB/CIF/CFR), sample request details, labeling needs, or customs permit notes..."
										class="mt-1.5 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm focus:border-forest focus:bg-white focus:outline-none"
									></textarea>
								</div>

								<div>
									<label for="rfq-file" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Upload Specification Sheet (Optional)
									</label>
									<label
										for="rfq-file"
										class="mt-1.5 flex cursor-pointer items-center justify-between gap-4 rounded-[2px] border border-dashed border-border bg-ivory/50 px-4 py-4 transition-colors hover:border-gold hover:bg-ivory"
									>
										<div class="flex items-center gap-3">
											<FileUp class="h-5 w-5 shrink-0 text-gold-dark" />
											<div class="text-xs">
												{#if attachedFile}
													<p class="font-semibold text-forest-deep">{attachedFile.name}</p>
													<p class="text-charcoal-muted">{(attachedFile.size / 1024).toFixed(1)} KB attached</p>
												{:else}
													<p class="font-medium text-forest-deep">Click to attach buyer spec sheet</p>
													<p class="text-charcoal-muted">PDF, DOC/DOCX, JPG, or PNG · Max 10 MB</p>
												{/if}
											</div>
										</div>
										{#if attachedFile}
											<button
												type="button"
												onclick={(e) => {
													e.preventDefault();
													attachedFile = null;
												}}
												class="rounded-[2px] p-1.5 text-charcoal-muted hover:bg-white hover:text-red-700"
												aria-label="Remove file"
											>
												<Trash2 class="h-4 w-4" />
											</button>
										{/if}
									</label>
									<input
										id="rfq-file"
										type="file"
										accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
										onchange={handleFileChange}
										class="sr-only"
									/>
									{#if fileError}<p class="mt-1 text-xs text-red-700">{fileError}</p>{/if}
								</div>
							</div>
						</div>

						<div class="border-t border-border pt-6">
							<button type="submit" disabled={isSubmitting} class="btn-primary w-full sm:w-auto disabled:opacity-60">
								{isSubmitting ? 'Submitting Inquiry...' : 'Submit Request for Quotation'}
								<ArrowRight class="h-4 w-4" />
							</button>
							<p class="mt-3 text-[0.72rem] text-charcoal-muted">
								Frontend phase note: Inquiries are validated client-side and assigned a reference ID
								in local storage. Backend database persistence, file upload storage, and email alerts
								will be connected in the next phase.
							</p>
						</div>
					</form>
				</div>

				<!-- Sidebar Guidance -->
				<aside class="space-y-6 lg:col-span-4">
					<div class="rounded-[3px] border border-border bg-white p-6">
						<h3 class="font-display text-2xl font-medium text-forest-deep">What Happens Next?</h3>
						<ol class="mt-4 space-y-3.5 text-xs leading-relaxed text-charcoal-muted">
							<li class="flex gap-3">
								<span class="font-semibold text-gold-dark">01</span>
								<span>Receive an immediate RFQ reference number for tracking.</span>
							</li>
							<li class="flex gap-3">
								<span class="font-semibold text-gold-dark">02</span>
								<span>Our trade desk reviews your specification, packing, and destination rules.</span>
							</li>
							<li class="flex gap-3">
								<span class="font-semibold text-gold-dark">03</span>
								<span>We respond with clarifying questions, sample options, and commercial quotation guidance.</span>
							</li>
						</ol>
					</div>

					<div class="rounded-[3px] border border-border bg-forest-deep p-6 text-ivory">
						<ShieldCheck class="h-6 w-6 text-gold-light" strokeWidth={1.6} />
						<h3 class="mt-3 font-display text-2xl font-medium">Direct Trade Desk</h3>
						<p class="mt-2 text-xs leading-relaxed text-ivory/76">
							Prefer sharing specs via email? Write directly to our export desk referencing your
							company name and destination port.
						</p>
						<a
							href="mailto:{COMPANY.email}"
							class="mt-4 inline-block text-sm font-medium text-gold-light hover:text-ivory"
						>
							{COMPANY.email}
						</a>
					</div>
				</aside>
			</div>
		{/if}
	</div>
</section>
