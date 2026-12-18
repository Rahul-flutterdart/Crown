<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { ArrowLeft } from 'lucide-svelte';
</script>

<section class="flex min-h-[60vh] items-center bg-ivory py-20">
	<div class="container-site max-w-xl text-center">
		<p class="eyebrow-plain text-gold-dark">Error {page.status}</p>
		<h1 class="mt-4 font-display text-4xl font-medium text-forest-deep sm:text-5xl">
			{page.status === 404 ? 'Page Not Found.' : 'Something Went Wrong.'}
		</h1>
		<p class="mt-4 text-sm leading-relaxed text-charcoal-muted">
			{page.error?.message || 'The page you are looking for may have moved or does not exist.'}
		</p>
		<div class="mt-8 flex justify-center gap-3">
			<a href="{base}/" class="btn-primary">
				<ArrowLeft class="h-4 w-4" />
				Return Home
			</a>
			<a href="{base}/products" class="btn-outline-dark">Explore Products</a>
		</div>
	</div>
</section>
