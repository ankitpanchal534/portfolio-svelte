<script lang="ts">
	import { slide } from 'svelte/transition';
	import { Blocks, Bot, Code2, GitBranch, Wrench } from 'lucide-svelte';
	import { SKILL_GROUPS, type MaturityLevel } from '$lib/data/portfolio';

	let selectedId = $state(SKILL_GROUPS[0].id);
	let showAll = $state(false);

	const visibleGroups = $derived(
		showAll ? SKILL_GROUPS : SKILL_GROUPS.filter((group) => group.id === selectedId)
	);

	function maturityBadgeClass(level: MaturityLevel): string {
		if (level === 'Proven Core') return 'border-teal-200 bg-teal-50 text-teal-800';
		if (level === 'Certified & Building') return 'border-indigo-200 bg-indigo-50 text-indigo-800';
		return 'border-slate-200 bg-slate-100 text-slate-700';
	}
</script>

<section id="skills" aria-labelledby="skills-heading" class="py-12 border-b border-slate-200/80">
	<div class="flex flex-wrap items-center justify-between gap-3 mb-4">
		<h2 id="skills-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
			<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">04 /</span>
			Skills &amp; Technical Stack
		</h2>

		<button
			type="button"
			onclick={() => (showAll = !showAll)}
			class="text-xs font-mono-meta text-slate-600 hover:text-teal-700 underline underline-offset-4 cursor-pointer"
		>
			{showAll ? 'Compact view' : `View all (${SKILL_GROUPS.length})`}
		</button>
	</div>

	{#if !showAll}
		<div
			class="flex flex-wrap gap-1.5 mb-3"
			role="tablist"
			aria-label="Skill categories"
		>
			{#each SKILL_GROUPS as group}
				{@const active = selectedId === group.id}
				<button
					type="button"
					role="tab"
					aria-selected={active}
					onclick={() => (selectedId = group.id)}
					class="rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer {active
						? 'border-slate-900 bg-slate-900 text-white'
						: 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'}"
				>
					{group.shortLabel}
					<span class="ml-1 font-mono-meta text-[10px] opacity-70">{group.items.length}</span>
				</button>
			{/each}
		</div>
	{/if}

	<div class={showAll ? 'grid gap-3 sm:grid-cols-2' : ''}>
		{#each visibleGroups as group (group.id)}
			<div
				transition:slide={{ duration: 150 }}
				class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5"
			>
				<div class="flex flex-wrap items-start justify-between gap-2 mb-2">
					<div class="flex items-center gap-2">
						{#if group.id === 'agentic-ai'}
							<Bot class="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
						{:else if group.id === 'frontend-languages'}
							<Code2 class="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
						{:else if group.id === 'state-routing'}
							<GitBranch class="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
						{:else if group.id === 'engineering'}
							<Blocks class="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
						{:else}
							<Wrench class="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
						{/if}
						<h3 class="text-sm sm:text-base font-semibold text-slate-950">{group.title}</h3>
					</div>

					<span
						class="shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-mono-meta {maturityBadgeClass(
							group.maturity
						)}"
					>
						{group.maturity}
					</span>
				</div>

				<p class="text-xs text-slate-600 mb-3 leading-relaxed">{group.description}</p>

				<ul class="flex flex-wrap gap-1.5">
					{#each group.items as skill}
						<li
							class="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 hover:border-slate-300 hover:bg-white transition-colors"
						>
							{skill}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
