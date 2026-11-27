<script lang="ts">
	import ProjectCard from './ProjectCard.svelte';
	import { OPEN_SOURCE_PROJECTS, PERSONAL_PROJECTS } from '$lib/data/portfolio';

	let expandPersonal = $state(false);
</script>

<section id="projects" aria-labelledby="projects-heading" class="py-12 border-b border-slate-200/80">
	<div class="flex flex-wrap items-center justify-between gap-2 mb-6">
		<h2 id="projects-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
			<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">06 /</span>
			Open-Source &amp; Personal Projects
		</h2>
	</div>

	<!-- Open Source (Standalone) -->
	<div class="mb-6 space-y-2.5">
		<h3 class="text-xs font-mono-meta uppercase tracking-wider text-slate-500">
			Open Source ({OPEN_SOURCE_PROJECTS.length})
		</h3>
		<div class="space-y-2.5">
			{#each OPEN_SOURCE_PROJECTS as project (project.id)}
				<ProjectCard {project} />
			{/each}
		</div>
	</div>

	<!-- Personal Projects (Separate) -->
	<div class="space-y-2.5">
		<div class="flex items-center justify-between gap-2">
			<h3 class="text-xs font-mono-meta uppercase tracking-wider text-slate-500">
				Personal Projects ({PERSONAL_PROJECTS.length})
			</h3>

			<button
				type="button"
				onclick={() => (expandPersonal = !expandPersonal)}
				class="text-xs font-mono-meta text-slate-600 hover:text-teal-700 underline underline-offset-4 cursor-pointer"
			>
				{expandPersonal ? 'Collapse all' : `Expand all (${PERSONAL_PROJECTS.length})`}
			</button>
		</div>

		<div class="grid gap-2.5 sm:grid-cols-2 items-start">
			{#each PERSONAL_PROJECTS as project (project.id)}
				<ProjectCard {project} forceExpanded={expandPersonal} />
			{/each}
		</div>
	</div>
</section>
