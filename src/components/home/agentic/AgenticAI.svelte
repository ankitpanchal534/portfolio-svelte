<script lang="ts">
	import { slide } from 'svelte/transition';
	import { ArrowRight, Bot, Cpu, Layers, ShieldCheck } from 'lucide-svelte';
	import { AGENTIC_AI_DIRECTION } from '$lib/data/portfolio';

	let selectedId = $state(AGENTIC_AI_DIRECTION.pillars[0].id);

	const activePillar = $derived(
		AGENTIC_AI_DIRECTION.pillars.find((p) => p.id === selectedId) ?? AGENTIC_AI_DIRECTION.pillars[0]
	);

	function badgeClasses(status: string): string {
		if (status === 'Certified & Building' || status === 'Building') {
			return 'border-teal-200 bg-teal-50 text-teal-800';
		}
		if (status === 'Developing Expertise') return 'border-indigo-200 bg-indigo-50 text-indigo-800';
		return 'border-slate-200 bg-slate-100 text-slate-700';
	}
</script>

<section
	id="agentic-ai"
	aria-labelledby="agentic-heading"
	class="py-12 border-b border-slate-200/80"
>
	<div class="flex flex-wrap items-center justify-between gap-2 mb-4">
		<h2 id="agentic-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
			<span class="font-mono-meta text-xs font-normal text-indigo-700 mr-2">02 /</span>
			{AGENTIC_AI_DIRECTION.heading}
		</h2>
		<span
			class="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-mono-meta text-teal-800"
		>
			<ShieldCheck class="w-3 h-3" aria-hidden="true" />
			Claude Certified Associate
		</span>
	</div>

	<div class="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-3xl mb-6">
		{#each AGENTIC_AI_DIRECTION.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	<div class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
		<div class="flex items-center justify-between gap-2 mb-3">
			<span class="text-xs font-mono-meta uppercase tracking-wider text-slate-500">
				Agentic Architecture Focus (Select a stage)
			</span>
			<span class="text-[11px] font-mono-meta text-slate-400">
				Claude · MCP · Workflows
			</span>
		</div>

		<div class="grid grid-cols-1 sm:grid-cols-4 gap-2" role="tablist" aria-label="Agentic AI focus pillars">
			{#each AGENTIC_AI_DIRECTION.pillars as pillar, index}
				{@const isSelected = pillar.id === selectedId}
				<button
					type="button"
					role="tab"
					aria-selected={isSelected}
					onclick={() => (selectedId = pillar.id)}
					class="group relative flex flex-col items-start text-left rounded-xl border p-3 transition-all cursor-pointer {isSelected
						? 'border-indigo-400 bg-indigo-50/50 shadow-xs'
						: 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'}"
				>
					<div class="flex w-full items-center justify-between gap-2 mb-1.5">
						<span class="font-mono-meta text-[11px] text-slate-500">{pillar.step}</span>
						<span class="rounded-full border px-2 py-0.5 text-[10px] font-mono-meta {badgeClasses(pillar.status)}">
							{pillar.status}
						</span>
					</div>
					<span class="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
						{pillar.title}
					</span>
					{#if index < AGENTIC_AI_DIRECTION.pillars.length - 1}
						<ArrowRight
							class="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300 bg-white rounded-full z-10"
							aria-hidden="true"
						/>
					{/if}
				</button>
			{/each}
		</div>

		{#key activePillar.id}
			<div
				transition:slide={{ duration: 160 }}
				role="tabpanel"
				class="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
			>
				<div class="space-y-1.5">
					<div class="flex items-center gap-2 text-xs font-semibold text-slate-900">
						{#if activePillar.id === 'context-prompts'}
							<Bot class="w-4 h-4 text-indigo-600" aria-hidden="true" />
						{:else if activePillar.id === 'mcp-tools'}
							<Cpu class="w-4 h-4 text-teal-600" aria-hidden="true" />
						{:else}
							<Layers class="w-4 h-4 text-indigo-600" aria-hidden="true" />
						{/if}
						<span>{activePillar.title}</span>
					</div>
					<p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{activePillar.summary}</p>
				</div>

				<div class="flex flex-wrap gap-1.5 sm:max-w-xs sm:justify-end shrink-0">
					{#each activePillar.topics as topic}
						<span
							class="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-mono-meta text-slate-700"
						>
							{topic}
						</span>
					{/each}
				</div>
			</div>
		{/key}
	</div>
</section>
