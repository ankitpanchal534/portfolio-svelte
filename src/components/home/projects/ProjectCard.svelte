<script lang="ts">
	import { slide } from 'svelte/transition';
	import { ArrowUpRight, Minus, Plus } from 'lucide-svelte';
	import type { ProjectItem } from '$lib/data/portfolio';

	let {
		project,
		forceExpanded = false
	}: { project: ProjectItem; forceExpanded?: boolean } = $props();

	let localExpanded = $state(false);

	$effect(() => {
		localExpanded = forceExpanded;
	});

	function toggle() {
		localExpanded = !localExpanded;
	}
</script>

<article
	class="rounded-xl border border-slate-200/90 bg-white transition-colors hover:border-teal-300"
>
	<div class="flex items-center justify-between gap-2 px-3.5 py-2.5">
		<button
			type="button"
			onclick={toggle}
			aria-expanded={localExpanded}
			class="min-w-0 flex-1 flex items-center gap-2 text-left cursor-pointer group"
		>
			<span
				class="shrink-0 rounded bg-teal-50 border border-teal-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-teal-800"
			>
				{project.category}
			</span>
			<h3
				class="truncate text-sm font-semibold text-slate-900 group-hover:text-teal-800 transition-colors"
			>
				{project.title}
			</h3>
		</button>

		<div class="flex items-center gap-1 shrink-0">
			<a
				href={project.url}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={project.linkLabel ?? `Visit ${project.title}`}
				class="inline-flex items-center justify-center rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-teal-700 transition-colors"
			>
				<ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
			</a>

			<button
				type="button"
				onclick={toggle}
				aria-expanded={localExpanded}
				aria-label={localExpanded ? `Collapse ${project.title}` : `Expand ${project.title}`}
				class="inline-flex items-center justify-center rounded-md border border-slate-200 bg-slate-50 p-1 text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
			>
				{#if localExpanded}
					<Minus class="w-3.5 h-3.5" aria-hidden="true" />
				{:else}
					<Plus class="w-3.5 h-3.5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</div>

	{#if localExpanded}
		<div
			transition:slide={{ duration: 150 }}
			class="px-3.5 pb-3.5 pt-2.5 border-t border-slate-100 space-y-2.5"
		>
			<p class="text-xs text-slate-600 leading-relaxed">
				{project.summary}
			</p>

			<div class="flex flex-wrap items-center justify-between gap-2">
				<div class="flex flex-wrap gap-1">
					{#each project.tags as tag}
						<span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-slate-700">
							{tag}
						</span>
					{/each}
				</div>

				<a
					href={project.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900"
				>
					<span>{project.linkLabel ?? 'Open'}</span>
					<ArrowUpRight class="w-3 h-3" aria-hidden="true" />
				</a>
			</div>
		</div>
	{/if}
</article>
