<script lang="ts">
	import { slide } from 'svelte/transition';
	import { Briefcase, ChevronDown } from 'lucide-svelte';
	import { EXPERIENCES } from '$lib/data/portfolio';

	let expandedIds = $state<Record<string, boolean>>({});

	function toggleExpand(id: string) {
		expandedIds[id] = !expandedIds[id];
	}
</script>

<section
	id="experience"
	aria-labelledby="experience-heading"
	class="py-12 border-b border-slate-200/80"
>
	<div class="flex flex-wrap items-baseline justify-between gap-2 mb-6">
		<h2 id="experience-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
			<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">05 /</span>
			Professional Experience
		</h2>
		<span class="text-xs font-mono-meta text-slate-500">Reverse chronological</span>
	</div>

	<ol class="relative border-l border-slate-200 ml-2.5 space-y-5">
		{#each EXPERIENCES as exp}
			{@const isExpanded = Boolean(expandedIds[exp.id])}
			{@const previewCount = 2}
			{@const hasExtra = exp.highlights.length > previewCount}
			{@const visibleBullets = isExpanded ? exp.highlights : exp.highlights.slice(0, previewCount)}
			<li class="pl-6 relative">
				<span
					aria-hidden="true"
					class="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white {exp.isCurrent
						? 'bg-teal-600 ring-2 ring-teal-100'
						: 'bg-slate-400'}"
				></span>

				<article
					class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 transition-colors hover:border-slate-300"
				>
					<div class="flex flex-wrap items-start justify-between gap-2">
						<div>
							<div class="flex flex-wrap items-center gap-2">
								<h3 class="text-base sm:text-lg font-semibold text-slate-950">
									{exp.role}
								</h3>
								{#if exp.badge}
									<span
										class="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-mono-meta text-teal-800"
									>
										{exp.badge}
									</span>
								{/if}
							</div>
							<p class="text-sm font-medium text-teal-700 flex items-center gap-1.5 mt-0.5">
								<Briefcase class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
								<span>{exp.company}</span>
							</p>
						</div>

						<time
							datetime={exp.isoStart ?? undefined}
							class="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-mono-meta text-slate-700 shrink-0"
						>
							{exp.period}
						</time>
					</div>

					<p class="mt-2.5 text-sm text-slate-700 leading-relaxed">
						{exp.summary}
					</p>

					<ul class="mt-2.5 space-y-1.5 text-xs sm:text-sm text-slate-600">
						{#each visibleBullets as bullet}
							<li class="flex items-start gap-2 leading-relaxed">
								<span class="mt-2 h-1 w-1 rounded-full bg-slate-400 shrink-0" aria-hidden="true"
								></span>
								<span>{bullet}</span>
							</li>
						{/each}
					</ul>

					{#if isExpanded && hasExtra}
						<div transition:slide={{ duration: 150 }} class="sr-only" aria-hidden="true"></div>
					{/if}

					<div class="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
						<div class="flex flex-wrap gap-1.5">
							{#each exp.stack as tech}
								<span
									class="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-mono-meta text-slate-700"
								>
									{tech}
								</span>
							{/each}
						</div>

						{#if hasExtra}
							<button
								type="button"
								onclick={() => toggleExpand(exp.id)}
								aria-expanded={isExpanded}
								class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
							>
								<span>
									{isExpanded
										? 'Show less'
										: `+${exp.highlights.length - previewCount} more highlights`}
								</span>
								<ChevronDown
									class="w-3.5 h-3.5 transition-transform duration-150 {isExpanded ? 'rotate-180' : ''}"
									aria-hidden="true"
								/>
							</button>
						{/if}
					</div>
				</article>
			</li>
		{/each}
	</ol>
</section>
