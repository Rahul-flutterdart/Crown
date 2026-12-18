<script lang="ts">
	interface Props {
		eyebrow: string;
		title: string;
		description?: string;
		align?: 'left' | 'center';
		tone?: 'dark' | 'light';
	}

	let { eyebrow, title, description, align = 'left', tone = 'dark' }: Props = $props();
</script>

<div class="max-w-3xl {align === 'center' ? 'mx-auto text-center' : ''}">
	<p
		class="{align === 'center' ? 'eyebrow-plain' : 'eyebrow'} {tone === 'light'
			? 'text-gold-light'
			: 'text-gold-dark'}"
	>
		{eyebrow}
	</p>
	<h2
		class="mt-4 font-display text-3xl leading-[1.12] font-medium sm:text-4xl lg:text-[2.85rem] {tone ===
		'light'
			? 'text-ivory'
			: 'text-forest-deep'}"
	>
		{title}
	</h2>
	{#if description}
		<p
			class="mt-4 text-base leading-relaxed sm:text-[1.03rem] {tone === 'light'
				? 'text-ivory/78'
				: 'text-charcoal-muted'}"
		>
			{description}
		</p>
	{/if}
</div>
