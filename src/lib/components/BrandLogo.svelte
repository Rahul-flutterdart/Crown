<script lang="ts">
	interface Props {
		variant?: 'light' | 'dark';
		size?: 'sm' | 'md' | 'lg';
		showTagline?: boolean;
	}

	let { variant = 'dark', size = 'md', showTagline = false }: Props = $props();

	const iconSize = $derived(size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10');
	const titleSize = $derived(
		size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-[1.15rem]'
	);
	const textColor = $derived(variant === 'light' ? 'text-ivory' : 'text-forest-deep');
	const subColor = $derived(variant === 'light' ? 'text-gold-light' : 'text-gold-dark');
</script>

<span class="inline-flex items-center gap-3 select-none">
	<!-- Custom vector emblem inspired by the Crown & Crop International brand mark -->
	<svg
		class="{iconSize} shrink-0"
		viewBox="0 0 64 64"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<!-- Wheat wreath arcs -->
		<path
			d="M15 44C12 36 12 28 15 21M16 44C20 48 26 51 32 51M13 31C16 32 18 34 19 37M14 25C17 26 19 28 20 31M19 42C22 42 25 44 26 47"
			stroke="#C6A15B"
			stroke-width="1.6"
			stroke-linecap="round"
		/>
		<path
			d="M49 44C52 36 52 28 49 21M48 44C44 48 38 51 32 51M51 31C48 32 46 34 45 37M50 25C47 26 45 28 44 31M45 42C42 42 39 44 38 47"
			stroke="#C6A15B"
			stroke-width="1.6"
			stroke-linecap="round"
		/>
		<!-- Royal Crown -->
		<path
			d="M21 37L19 24L26.5 29L32 17L37.5 29L45 24L43 37H21Z"
			stroke="#C6A15B"
			stroke-width="1.9"
			stroke-linejoin="round"
			fill={variant === 'light' ? 'rgba(198,161,91,0.14)' : 'rgba(21,61,43,0.06)'}
		/>
		<path d="M22.5 40.5H41.5" stroke="#C6A15B" stroke-width="1.8" stroke-linecap="round" />
		<circle cx="32" cy="14.5" r="1.8" fill="#C6A15B" />
		<circle cx="19" cy="21.5" r="1.5" fill="#C6A15B" />
		<circle cx="45" cy="21.5" r="1.5" fill="#C6A15B" />
	</svg>

	<span class="flex flex-col leading-none">
		<span class="font-display {titleSize} font-semibold tracking-[0.04em] {textColor}">
			CROWN <span class="text-gold font-normal italic">&amp;</span> CROP
		</span>
		<span class="mt-1 text-[0.62rem] font-semibold tracking-[0.26em] uppercase {subColor}">
			International
		</span>
		{#if showTagline}
			<span
				class="mt-1.5 text-[0.7rem] tracking-[0.02em] {variant === 'light'
					? 'text-sage'
					: 'text-charcoal-muted'}"
			>
				Sourcing Nature's Finest for Global Markets
			</span>
		{/if}
	</span>
</span>
