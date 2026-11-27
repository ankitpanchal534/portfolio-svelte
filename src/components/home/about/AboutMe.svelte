<script lang="ts">
	import { GraduationCap } from 'lucide-svelte';
	import { PROFILE, STRENGTHS } from '$lib/data/portfolio';
</script>

<section id="about" aria-labelledby="about-heading" class="py-12 border-b border-slate-200/80">
	<div class="flex items-baseline justify-between gap-4 mb-6">
		<h2 id="about-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
			<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">01 /</span>
			About &amp; Engineering Foundation
		</h2>
	</div>

	<div class="grid gap-8 md:grid-cols-12">
		<div class="md:col-span-7 space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
			{#each PROFILE.aboutParagraphs as paragraph}
				<p>{paragraph}</p>
			{/each}

			<div
				class="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs text-slate-700"
			>
				<GraduationCap class="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
				<span>
					<strong class="font-semibold text-slate-900">{PROFILE.education.degree}</strong>
					· {PROFILE.education.institution} ({PROFILE.education.graduationYear})
				</span>
			</div>
		</div>

		<div class="md:col-span-5 space-y-2.5">
			<h3 class="text-xs font-mono-meta uppercase tracking-wider text-slate-500 mb-3">
				Core Strengths
			</h3>
			{#each STRENGTHS as item}
				<div
					class="rounded-xl border border-slate-200/90 bg-white p-3.5 transition-colors hover:border-slate-300"
				>
					<h4 class="text-sm font-semibold text-slate-900">{item.title}</h4>
					<p class="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
