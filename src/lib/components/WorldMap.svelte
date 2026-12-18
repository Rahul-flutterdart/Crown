<script lang="ts">
	import { EXPORT_REGIONS, INDIA_HUB } from '$lib/data/markets';

	let activeRegionId = $state<string>('middle-east');
	const activeRegion = $derived(
		EXPORT_REGIONS.find((r) => r.id === activeRegionId) ?? EXPORT_REGIONS[0]
	);

	function curvePath(toX: number, toY: number): string {
		const midX = (INDIA_HUB.x + toX) / 2;
		const dist = Math.hypot(toX - INDIA_HUB.x, toY - INDIA_HUB.y);
		const lift = Math.min(95, dist * 0.28);
		const midY = Math.min(INDIA_HUB.y, toY) - lift;
		return `M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${midX} ${midY} ${toX} ${toY}`;
	}
</script>

<div class="grid gap-8 lg:grid-cols-12 lg:items-center">
	<!-- Interactive Trade Map -->
	<div class="lg:col-span-8">
		<div class="relative overflow-hidden rounded-[3px] border border-ivory/15 bg-forest-deep/70 p-4 sm:p-6">
			<svg
				viewBox="0 0 1000 480"
				class="h-auto w-full"
				role="img"
				aria-label="Indicative world map showing India export hub and target international trade regions"
			>
				<!-- Subtle latitude/longitude grid -->
				<g stroke="rgba(166,184,159,0.10)" stroke-width="0.75">
					{#each [100, 180, 260, 340, 420] as y}
						<line x1="20" y1={y} x2="980" y2={y} />
					{/each}
					{#each [150, 300, 450, 600, 750, 900] as x}
						<line x1={x} y1="20" x2={x} y2="460" />
					{/each}
				</g>

				<!-- Stylized minimalist continent silhouettes -->
				<g fill="rgba(166,184,159,0.20)" stroke="rgba(166,184,159,0.34)" stroke-width="0.8">
					<!-- North America -->
					<path d="M90,75 L180,55 L265,70 L295,120 L255,155 L235,195 L195,215 L165,200 L145,160 L95,140 Z" />
					<!-- Greenland -->
					<path d="M310,35 L365,30 L380,60 L335,75 Z" />
					<!-- South America -->
					<path d="M225,245 L285,255 L325,305 L300,375 L265,435 L235,415 L220,335 L205,280 Z" />
					<!-- Europe -->
					<path d="M435,75 L515,60 L565,80 L555,125 L505,140 L460,138 L430,118 Z" />
					<!-- Africa -->
					<path d="M435,168 L520,160 L565,205 L585,260 L545,355 L505,390 L470,355 L455,285 L418,235 Z" />
					<!-- Middle East -->
					<path d="M535,165 L595,165 L615,208 L575,232 L542,205 Z" />
					<!-- Eurasia & Russia -->
					<path d="M555,60 L720,48 L875,68 L905,120 L840,168 L745,188 L665,185 L605,165 L560,130 Z" />
					<!-- India -->
					<path d="M622,185 L672,188 L668,235 L645,268 L624,232 Z" fill="rgba(198,161,91,0.45)" stroke="#C6A15B" stroke-width="1.2" />
					<!-- Southeast Asia & Japan -->
					<path d="M695,215 L750,222 L775,265 L750,295 L708,285 L692,248 Z" />
					<path d="M845,165 L865,175 L858,205 L842,195 Z" />
					<!-- Australia / Oceania -->
					<path d="M765,325 L865,315 L905,360 L875,405 L785,395 L755,360 Z" />
				</g>

				<!-- Route arcs from India hub -->
				{#each EXPORT_REGIONS as region}
					<path
						d={curvePath(region.coordinates.x, region.coordinates.y)}
						fill="none"
						stroke={activeRegionId === region.id ? '#C6A15B' : 'rgba(198,161,91,0.28)'}
						stroke-width={activeRegionId === region.id ? 2 : 1.1}
						stroke-dasharray={activeRegionId === region.id ? 'none' : '4 5'}
						class="transition-all duration-300"
					/>
				{/each}

				<!-- India Origin Hub -->
				<g>
					<circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="13" fill="rgba(198,161,91,0.22)" />
					<circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="5.5" fill="#C6A15B" stroke="#0F2C1F" stroke-width="1.5" />
					<text
						x={INDIA_HUB.x}
						y={INDIA_HUB.y + 24}
						text-anchor="middle"
						class="fill-gold-light font-sans text-[10px] font-semibold tracking-[0.14em] uppercase"
					>
						India (Origin)
					</text>
				</g>

				<!-- Target Market Nodes -->
				{#each EXPORT_REGIONS as region}
					<g
						class="cursor-pointer"
						role="button"
						tabindex="0"
						aria-label="Inspect target market: {region.name}"
						onclick={() => (activeRegionId = region.id)}
						onkeydown={(e) => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								activeRegionId = region.id;
							}
						}}
					>
						{#if activeRegionId === region.id}
							<circle cx={region.coordinates.x} cy={region.coordinates.y} r="12" fill="rgba(247,246,240,0.16)" />
						{/if}
						<circle
							cx={region.coordinates.x}
							cy={region.coordinates.y}
							r={activeRegionId === region.id ? 6 : 4.2}
							fill={activeRegionId === region.id ? '#F7F6F0' : '#A6B89F'}
							stroke="#153D2B"
							stroke-width="1.4"
							class="transition-all duration-200"
						/>
						<text
							x={region.coordinates.x}
							y={region.coordinates.y - 12}
							text-anchor="middle"
							class="font-sans text-[9.5px] font-medium transition-colors {activeRegionId === region.id
								? 'fill-ivory'
								: 'fill-ivory/65'}"
						>
							{region.name.split(' ')[0]}
						</text>
					</g>
				{/each}
			</svg>

			<div class="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-3 text-[0.7rem] text-ivory/60">
				<div class="flex items-center gap-4">
					<span class="inline-flex items-center gap-1.5">
						<span class="h-2 w-2 rounded-full bg-gold"></span> Origin Hub (India)
					</span>
					<span class="inline-flex items-center gap-1.5">
						<span class="h-2 w-2 rounded-full bg-sage"></span> Target Export Market
					</span>
				</div>
				<span>Indicative target corridors — not a claim of existing client volumes.</span>
			</div>
		</div>
	</div>

	<!-- Region Selector & Details Panel -->
	<div class="lg:col-span-4">
		<div class="flex flex-wrap gap-2">
			{#each EXPORT_REGIONS as region}
				<button
					type="button"
					onclick={() => (activeRegionId = region.id)}
					class="rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer {activeRegionId === region.id
						? 'border-gold bg-gold text-forest-deep'
						: 'border-ivory/20 bg-transparent text-ivory/75 hover:border-ivory/45 hover:text-ivory'}"
				>
					{region.name}
				</button>
			{/each}
		</div>

		<div class="mt-5 rounded-[3px] border border-ivory/15 bg-forest/60 p-6">
			<span class="inline-block rounded-[2px] border border-gold/40 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
				{activeRegion.marketStatus} · {activeRegion.subLabel}
			</span>
			<h3 class="mt-3 font-display text-2xl font-medium text-ivory">
				{activeRegion.name}
			</h3>
			<p class="mt-3 text-sm leading-relaxed text-ivory/75">
				{activeRegion.description}
			</p>

			<div class="mt-5 border-t border-ivory/12 pt-4">
				<p class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage">
					Key Reference Ports / Gateways
				</p>
				<div class="mt-2.5 flex flex-wrap gap-1.5">
					{#each activeRegion.focusPorts as port}
						<span class="rounded-[2px] bg-ivory/10 px-2.5 py-1 text-xs text-ivory/85">
							{port}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
