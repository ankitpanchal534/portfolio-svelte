<script lang="ts">
	import { slide } from 'svelte/transition';
	import { ArrowUpRight, Minus, Plus } from 'lucide-svelte';
	import type { ProjectItem } from '$lib/data/portfolio';

	let { project }: { project: ProjectItem } = $props();

	let expanded = $state(false);
</script>

<article class="transition-colors hover:bg-slate-50/70">
	<div class="flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-4">
		<button
			type="button"
			onclick={() => (expanded = !expanded)}
			aria-expanded={expanded}
			class="min-w-0 flex-1 flex items-center gap-2.5 text-left cursor-pointer group"
		>
			<span
				class="shrink-0 rounded bg-teal-50 border border-teal-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-teal-800"
			>
				{project.category}
			</span>

			<h4
				class="shrink-0 text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-teal-800 transition-colors"
			>
				{project.title}
			</h4>

			{#if !expanded}
				<span class="hidden sm:inline truncate text-xs text-slate-500">
					— {project.summary}
				</span>
			{/if}
		</button>

		<div class="flex items-center gap-1.5 shrink-0">
			{#if !expanded}
				<div class="hidden md:flex items-center gap-1 mr-1">
					{#each project.tags.slice(0, 2) as tag}
						<span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-slate-600">
							{tag}
						</span>
					{/each}
				</div>
			{/if}

			<a
				href={project.url}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={project.linkLabel ?? `Visit ${project.title}`}
				class="inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:border-teal-300 hover:text-teal-800 transition-colors"
			>
				<span class="hidden sm:inline">Live</span>
				<ArrowUpRight class="w-3 h-3" aria-hidden="true" />
			</a>

			<button
				type="button"
				onclick={() => (expanded = !expanded)}
				aria-expanded={expanded}
				aria-label={expanded ? `Collapse ${project.title}` : `Expand ${project.title}`}
				class="inline-flex items-center justify-center rounded-md border border-slate-200 bg-slate-50 p-1 text-slate-600 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
			>
				{#if expanded}
					<Minus class="w-3.5 h-3.5" aria-hidden="true" />
				{:else}
					<Plus class="w-3.5 h-3.5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</div>

	{#if expanded}
		<div
			transition:slide={{ duration: 140 }}
			class="px-3.5 pb-2.5 pt-1 sm:px-4 space-y-1.5"
		>
			<p class="text-xs text-slate-600 leading-relaxed">{project.summary}</p>
			<div class="flex flex-wrap items-center justify-between gap-2">
				<div class="flex flex-wrap gap-1">
					{#each project.tags as tag}
						<span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-slate-700">
							{tag}
						</span>
					{/each}
				</div>
				{#if project.date}
					<span class="text-[10px] font-mono-meta text-slate-400">{project.date}</span>
				{/if}
			</div>
		</div>
	{/if}
</article>
