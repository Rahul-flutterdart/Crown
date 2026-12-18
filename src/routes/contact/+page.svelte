<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowRight, CheckCircle2, Clock, Linkedin, Mail, MapPin, Phone } from 'lucide-svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import { COMPANY } from '$lib/data/company';

	let fullName = $state('');
	let email = $state('');
	let companyName = $state('');
	let message = $state('');
	let honeypot = $state('');
	let errorMsg = $state('');
	let submitted = $state(false);

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		errorMsg = '';

		if (honeypot.trim() !== '') {
			return;
		}

		if (!fullName.trim() || !email.trim() || !message.trim()) {
			errorMsg = 'Please complete your name, business email, and message.';
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			errorMsg = 'Please enter a valid business email address.';
			return;
		}

		try {
			const existing = JSON.parse(localStorage.getItem('cci_contact_messages') || '[]');
			existing.unshift({
				submittedAt: new Date().toISOString(),
				fullName: fullName.trim(),
				email: email.trim(),
				companyName: companyName.trim(),
				message: message.trim()
			});
			localStorage.setItem('cci_contact_messages', JSON.stringify(existing));
		} catch {
			// Ignore storage quota errors in frontend preview
		}

		submitted = true;
	}
</script>

<Seo
	title="Contact Us | {COMPANY.name}"
	description="Connect with Crown & Crop International's agricultural export desk in India for trade inquiries, sample discussions, and bulk sourcing."
	path="/contact"
/>

<section class="border-b border-ivory/10 bg-forest-deep py-20 text-ivory lg:py-24">
	<div class="container-site">
		<p class="eyebrow text-gold-light">Contact Trade Desk</p>
		<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1.08] font-medium sm:text-5xl lg:text-6xl">
			Speak Directly With Our Export Team.
		</h1>
		<p class="mt-5 max-w-2xl text-base leading-relaxed text-ivory/78">
			For bulk pricing, product specifications, or sample requests, use our structured
			<a href="{base}/request-a-quote" class="text-gold-light underline underline-offset-4 hover:text-ivory">Request a Quote</a>
			form. For general introductions or partnership notes, reach out below.
		</p>
	</div>
</section>

<section class="bg-ivory py-16 lg:py-24">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-12">
			<!-- Contact Details -->
			<div class="lg:col-span-5">
				<SectionHeading
					eyebrow="Direct Channels"
					title="Headquartered in India."
					description={COMPANY.responseTarget}
				/>

				<div class="mt-8 space-y-5 border-t border-border pt-7 text-sm">
					<div class="flex items-start gap-3.5">
						<Mail class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div>
							<p class="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-muted">Business Email</p>
							<a href="mailto:{COMPANY.email}" class="mt-0.5 block font-medium text-forest-deep hover:text-gold-dark">
								{COMPANY.email}
							</a>
						</div>
					</div>
					<div class="flex items-start gap-3.5">
						<Phone class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div>
							<p class="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-muted">Phone / WhatsApp</p>
							<a href="tel:{COMPANY.phoneRaw}" class="mt-0.5 block font-medium text-forest-deep hover:text-gold-dark">
								{COMPANY.phonePlaceholder}
							</a>
							<a
								href={COMPANY.whatsappUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold-dark"
							>
								Message on WhatsApp
								<ArrowRight class="h-3 w-3" />
							</a>
						</div>
					</div>
					<div class="flex items-start gap-3.5">
						<MapPin class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div>
							<p class="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-muted">Registered Office</p>
							<p class="mt-0.5 text-charcoal">{COMPANY.officeAddress}</p>
						</div>
					</div>
					<div class="flex items-start gap-3.5">
						<Clock class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div>
							<p class="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-muted">Business Hours</p>
							<p class="mt-0.5 text-charcoal">{COMPANY.workingHours}</p>
						</div>
					</div>
					<div class="flex items-start gap-3.5">
						<Linkedin class="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
						<div>
							<p class="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-muted">LinkedIn</p>
							<a
								href={COMPANY.linkedinUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="mt-0.5 block font-medium text-forest-deep hover:text-gold-dark"
							>
								Connect on LinkedIn
							</a>
						</div>
					</div>
				</div>
			</div>

			<!-- Quick Message Form -->
			<div class="lg:col-span-7">
				<div class="rounded-[3px] border border-border bg-white p-7 sm:p-10 shadow-[var(--shadow-subtle)]">
					{#if submitted}
						<div class="py-8 text-center">
							<CheckCircle2 class="mx-auto h-11 w-11 text-forest" strokeWidth={1.6} />
							<h2 class="mt-4 font-display text-3xl font-medium text-forest-deep">
								Message Saved (Frontend Preview)
							</h2>
							<p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-muted">
								Thank you, {fullName}. Your message has been validated and stored locally in this
								frontend preview. Once backend email services are connected, inquiries will route
								directly to {COMPANY.email}.
							</p>
							<div class="mt-7 flex justify-center gap-3">
								<button
									type="button"
									onclick={() => {
										fullName = '';
										email = '';
										companyName = '';
										message = '';
										submitted = false;
									}}
									class="btn-outline-dark"
								>
									Send Another Message
								</button>
								<a href="{base}/request-a-quote" class="btn-primary">Go to RFQ Form</a>
							</div>
						</div>
					{:else}
						<h2 class="font-display text-3xl font-medium text-forest-deep">Send a General Inquiry</h2>
						<p class="mt-2 text-sm text-charcoal-muted">
							Looking for a detailed quotation on Dehydrated Onion Flakes?
							<a href="{base}/request-a-quote" class="font-medium text-forest underline underline-offset-4">Use our RFQ form</a>.
						</p>

						<form onsubmit={handleSubmit} class="mt-7 space-y-5" novalidate>
							<input
								type="text"
								name="website_url"
								bind:value={honeypot}
								tabindex="-1"
								autocomplete="off"
								class="hidden"
								aria-hidden="true"
							/>

							{#if errorMsg}
								<div class="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
									{errorMsg}
								</div>
							{/if}

							<div class="grid gap-5 sm:grid-cols-2">
								<div>
									<label for="contact-name" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Full Name <span class="text-gold-dark">*</span>
									</label>
									<input
										id="contact-name"
										type="text"
										bind:value={fullName}
										required
										placeholder="Your name"
										class="mt-2 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
									/>
								</div>
								<div>
									<label for="contact-email" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
										Business Email <span class="text-gold-dark">*</span>
									</label>
									<input
										id="contact-email"
										type="email"
										bind:value={email}
										required
										placeholder="name@company.com"
										class="mt-2 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
									/>
								</div>
							</div>

							<div>
								<label for="contact-company" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
									Company Name
								</label>
								<input
									id="contact-company"
									type="text"
									bind:value={companyName}
									placeholder="Your organization"
									class="mt-2 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
								/>
							</div>

							<div>
								<label for="contact-message" class="block text-xs font-semibold uppercase tracking-[0.08em] text-forest-deep">
									Message <span class="text-gold-dark">*</span>
								</label>
								<textarea
									id="contact-message"
									rows="5"
									bind:value={message}
									required
									placeholder="Share your inquiry, destination country, or partnership question..."
									class="mt-2 w-full rounded-[2px] border border-border bg-ivory/40 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
								></textarea>
							</div>

							<button type="submit" class="btn-primary w-full sm:w-auto">
								Send Message
								<ArrowRight class="h-4 w-4" />
							</button>
							<p class="text-[0.7rem] text-charcoal-muted">
								Frontend preview mode: submissions are validated and saved locally until backend email delivery is configured.
							</p>
						</form>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
