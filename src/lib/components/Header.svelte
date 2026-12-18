<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-svelte';
	import BrandLogo from './BrandLogo.svelte';
	import { NAV_LINKS } from '$lib/data/company';
	import { PRODUCT_CATEGORIES, getActiveProducts } from '$lib/data/products';

	let mobileOpen = $state(false);
	let productsOpen = $state(false);
	let scrolled = $state(false);

	const activeProducts = getActiveProducts();
	const currentPath = $derived(page.url.pathname);

	$effect(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function isActive(href: string): boolean {
		const target = `${base}${href}`;
		if (href === '/') return currentPath === (base || '/') || currentPath === `${base}/`;
		return currentPath === target || currentPath.startsWith(`${target}/`);
	}

	function closeMenus() {
		mobileOpen = false;
		productsOpen = false;
	}
</script>

<header
	class="sticky top-0 z-50 w-full transition-all duration-300 {scrolled
		? 'border-b border-border bg-ivory/95 shadow-[0_6px_28px_-16px_rgba(21,61,43,0.18)] backdrop-blur-md'
		: 'border-b border-border/70 bg-ivory'}"
>
	<!-- Subtle top corporate utility bar -->
	<div class="hidden border-b border-ivory/10 bg-forest-deep text-ivory/80 lg:block">
		<div class="container-site flex h-9 items-center justify-between text-[0.72rem] tracking-[0.06em]">
			<p class="uppercase">
				Indian Agricultural Products Exporter · B2B Bulk Sourcing Partner
			</p>
			<div class="flex items-center gap-6">
				<a href="{base}/processing-packaging" class="transition-colors hover:text-gold-light">
					Processing &amp; Packaging
				</a>
				<a href="{base}/logistics" class="transition-colors hover:text-gold-light">
					Logistics &amp; Documentation
				</a>
				<a href="{base}/sustainability" class="transition-colors hover:text-gold-light">
					Sustainability
				</a>
			</div>
		</div>
	</div>

	<div class="container-site flex h-[4.75rem] items-center justify-between gap-4">
		<a href="{base}/" class="shrink-0 focus:outline-none" onclick={closeMenus} aria-label="Crown & Crop International Home">
			<BrandLogo variant="dark" size="sm" />
		</a>

		<!-- Desktop Navigation -->
		<nav class="hidden items-center gap-1 xl:gap-2 lg:flex" aria-label="Main navigation">
			{#each NAV_LINKS as item}
				{#if 'hasDropdown' in item && item.hasDropdown}
					<div
						class="relative"
						role="presentation"
						onmouseenter={() => (productsOpen = true)}
						onmouseleave={() => (productsOpen = false)}
					>
						<a
							href="{base}{item.href}"
							class="inline-flex items-center gap-1 px-3 py-2 text-[0.84rem] font-medium transition-colors {isActive(item.href)
								? 'text-forest'
								: 'text-charcoal/80 hover:text-forest'}"
							aria-expanded={productsOpen}
							aria-haspopup="true"
							onclick={() => (productsOpen = false)}
						>
							{item.label}
							<ChevronDown
								class="h-3.5 w-3.5 transition-transform duration-200 {productsOpen
									? 'rotate-180 text-gold-dark'
									: 'text-charcoal/50'}"
							/>
						</a>

						{#if productsOpen}
							<div
								class="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-2"
							>
								<div
									class="grid grid-cols-12 overflow-hidden rounded-[3px] border border-border bg-white shadow-[0_24px_60px_-20px_rgba(15,44,31,0.22)]"
								>
									<div class="col-span-7 p-5">
										<p class="eyebrow-plain text-[0.65rem] text-gold-dark">Active Export Line</p>
										{#each activeProducts as product}
											<a
												href="{base}/products/{product.slug}"
												onclick={closeMenus}
												class="mt-3 block rounded-[2px] border border-border/80 bg-ivory/60 p-3.5 transition-colors hover:border-gold hover:bg-ivory"
											>
												<div class="flex items-start justify-between gap-2">
													<span class="font-display text-lg font-semibold text-forest-deep">
														{product.name}
													</span>
													<ArrowUpRight class="mt-1 h-4 w-4 shrink-0 text-gold-dark" />
												</div>
												<p class="mt-1 text-xs leading-relaxed text-charcoal-muted">
													Flagship dehydrated vegetable ingredient · 20 kg / 25 kg bulk options
												</p>
											</a>
										{/each}

										<a
											href="{base}/products"
											onclick={closeMenus}
											class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-forest hover:text-gold-dark"
										>
											View Full Catalogue Roadmap
											<ArrowUpRight class="h-3.5 w-3.5" />
										</a>
									</div>

									<div class="col-span-5 border-l border-border bg-ivory/50 p-5">
										<p class="eyebrow-plain text-[0.65rem] text-charcoal-muted">Future Categories</p>
										<ul class="mt-3 space-y-2">
											{#each PRODUCT_CATEGORIES.filter((c) => c.status === 'coming_soon') as cat}
												<li class="flex items-center justify-between text-xs text-charcoal-muted">
													<span>{cat.name}</span>
													<span class="text-[0.62rem] uppercase tracking-wider text-gold-dark/80">Soon</span>
												</li>
											{/each}
										</ul>
									</div>
								</div>
							</div>
						{/if}
					</div>
				{:else}
					<a
						href="{base}{item.href}"
						class="relative px-3 py-2 text-[0.84rem] font-medium transition-colors {isActive(item.href)
							? 'text-forest'
							: 'text-charcoal/80 hover:text-forest'}"
					>
						{item.label}
						{#if isActive(item.href)}
							<span class="absolute bottom-0.5 left-3 right-3 h-[1.5px] bg-gold"></span>
						{/if}
					</a>
				{/if}
			{/each}
		</nav>

		<div class="flex items-center gap-3">
			<a href="{base}/request-a-quote" class="btn-primary hidden !px-5 !py-2.5 !text-[0.82rem] sm:inline-flex">
				Request a Quote
			</a>

			<button
				type="button"
				class="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-border text-forest transition-colors hover:bg-ivory-dark lg:hidden"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={mobileOpen}
			>
				{#if mobileOpen}
					<X class="h-5 w-5" />
				{:else}
					<Menu class="h-5 w-5" />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Navigation Drawer -->
	{#if mobileOpen}
		<div class="border-t border-border bg-ivory lg:hidden">
			<div class="container-site max-h-[calc(100vh-5rem)] overflow-y-auto py-5">
				<nav class="flex flex-col divide-y divide-border/70" aria-label="Mobile navigation">
					{#each NAV_LINKS as item}
						<a
							href="{base}{item.href}"
							onclick={closeMenus}
							class="flex items-center justify-between py-3.5 text-[0.95rem] font-medium {isActive(item.href)
								? 'text-forest'
								: 'text-charcoal'}"
						>
							<span>{item.label}</span>
							{#if isActive(item.href)}
								<span class="h-1.5 w-1.5 rounded-full bg-gold"></span>
							{/if}
						</a>
					{/each}
					<a href="{base}/processing-packaging" onclick={closeMenus} class="py-3 text-sm text-charcoal-muted">
						Processing &amp; Packaging
					</a>
					<a href="{base}/logistics" onclick={closeMenus} class="py-3 text-sm text-charcoal-muted">
						Logistics &amp; Supply Chain
					</a>
					<a href="{base}/sustainability" onclick={closeMenus} class="py-3 text-sm text-charcoal-muted">
						Sustainability
					</a>
				</nav>

				<div class="mt-5 pt-4 border-t border-border">
					<a href="{base}/request-a-quote" onclick={closeMenus} class="btn-primary w-full">
						Request a Quote
					</a>
				</div>
			</div>
		</div>
	{/if}
</header>
