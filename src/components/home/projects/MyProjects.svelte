<script lang="ts">
	import { ArrowUpRight, Github, Package } from 'lucide-svelte';
	import ProjectCard from './ProjectCard.svelte';
	import { OPEN_SOURCE_PROJECTS, PERSONAL_PROJECTS } from '$lib/data/portfolio';
</script>

<section id="projects" aria-labelledby="projects-heading" class="py-10 border-b border-slate-200/80">
	<h2 id="projects-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mb-4">
		<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">06 /</span>
		Open-Source &amp; Personal Projects
	</h2>

	<div class="space-y-4">
		<!-- Open Source (Compact Spotlight Row) -->
		<div class="space-y-2">
			<h3 class="text-[11px] font-mono-meta uppercase tracking-wider text-slate-500">
				Open Source ({OPEN_SOURCE_PROJECTS.length})
			</h3>

			{#each OPEN_SOURCE_PROJECTS as project (project.id)}
				<article
					class="group rounded-xl border border-teal-200/90 bg-gradient-to-r from-white to-teal-50/40 px-4 py-3 transition-colors hover:border-teal-300"
				>
					<div class="flex items-center justify-between gap-3">
						<div class="flex items-center gap-3 min-w-0">
							<div
								class="w-9 h-9 rounded-lg border border-teal-200/80 bg-white flex items-center justify-center shrink-0"
							>
								<Package class="w-4 h-4 text-teal-700" aria-hidden="true" />
							</div>

							<div class="min-w-0">
								<div class="flex flex-wrap items-center gap-2">
									<h4 class="text-sm font-bold text-slate-950">{project.title}</h4>
									<span
										class="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-mono-meta text-teal-800"
									>
										55+ Hooks · Docusaurus
									</span>
								</div>
								<p class="text-xs text-slate-600 truncate">
									{project.summary}
								</p>
							</div>
						</div>

						<div class="shrink-0 flex items-center gap-1.5">
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
							>
								<span>Live</span>
								<ArrowUpRight class="w-3 h-3" aria-hidden="true" />
							</a>

							{#if project.repoUrl}
								<a
									href={project.repoUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900 hover:border-teal-300 hover:text-teal-800 transition-colors"
								>
									<Github class="w-3.5 h-3.5" aria-hidden="true" />
									<span class="hidden sm:inline">GitHub</span>
									<ArrowUpRight class="w-3 h-3" aria-hidden="true" />
								</a>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>

		<!-- Personal Projects (Minimal Compact List) -->
		<div class="space-y-2">
			<h3 class="text-[11px] font-mono-meta uppercase tracking-wider text-slate-500">
				Personal Projects ({PERSONAL_PROJECTS.length})
			</h3>

			<div
				class="rounded-xl border border-slate-200/90 bg-white divide-y divide-slate-100 overflow-hidden"
			>
				{#each PERSONAL_PROJECTS as project (project.id)}
					<ProjectCard {project} />
				{/each}
			</div>
		</div>
	</div>
</section>
