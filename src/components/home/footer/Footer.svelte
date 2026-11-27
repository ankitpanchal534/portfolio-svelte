<script lang="ts">
	import { Award, Calendar, Github, Linkedin } from 'lucide-svelte';
	import { PROFILE } from '$lib/data/portfolio';

	const currentYear = new Date().getFullYear();
</script>

<footer class="border-t border-slate-200/80 bg-white/60 py-8 px-4">
	<div
		class="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"
	>
		<div class="flex flex-wrap items-center justify-center gap-4">
			<span class="font-medium text-slate-700">{PROFILE.name}</span>
			<span>© {currentYear}</span>
			<a href="/llms.txt" class="font-mono-meta hover:text-teal-700 transition-colors">llms.txt</a>
			<a href="/resume.json" class="font-mono-meta hover:text-teal-700 transition-colors"
				>resume.json</a
			>
			<a href="/sitemap.xml" class="font-mono-meta hover:text-teal-700 transition-colors"
				>sitemap.xml</a
			>
		</div>

		<div class="flex items-center gap-4">
			<a
				target="_blank"
				rel="noopener noreferrer"
				href={PROFILE.githubUrl}
				aria-label="GitHub"
				class="text-slate-500 hover:text-slate-900 transition-colors"
			>
				<Github class="w-4 h-4" aria-hidden="true" />
			</a>
			<a
				target="_blank"
				rel="noopener noreferrer"
				href={PROFILE.linkedinUrl}
				aria-label="LinkedIn"
				class="text-slate-500 hover:text-slate-900 transition-colors"
			>
				<Linkedin class="w-4 h-4" aria-hidden="true" />
			</a>
			<a
				target="_blank"
				rel="noopener noreferrer"
				href={PROFILE.credlyUrl}
				aria-label="Credly Badges"
				class="text-slate-500 hover:text-slate-900 transition-colors"
			>
				<Award class="w-4 h-4" aria-hidden="true" />
			</a>
			<a
				target="_blank"
				rel="noopener noreferrer"
				href={PROFILE.topmateUrl}
				aria-label="Topmate 1:1 Mentorship"
				class="text-slate-500 hover:text-slate-900 transition-colors"
			>
				<Calendar class="w-4 h-4" aria-hidden="true" />
			</a>
		</div>
	</div>
</footer>
