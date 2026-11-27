<script lang="ts">
	import {
		ArrowUpRight,
		Calendar,
		Check,
		Copy,
		FileCode2,
		FileText,
		Github,
		Linkedin,
		Mail
	} from 'lucide-svelte';
	import { PROFILE, TOPMATE_INFO } from '$lib/data/portfolio';

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			copied = true;
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			window.location.href = `mailto:${PROFILE.email}`;
		}
	}
</script>

<section id="contact" aria-labelledby="contact-heading" class="py-12">
	<div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
		<div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
			<div class="space-y-2 max-w-xl">
				<h2 id="contact-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
					<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">07 /</span>
					Get in Touch &amp; 1:1 Mentorship
				</h2>
				<p class="text-sm text-slate-600 leading-relaxed">
					Open to Software Engineering &amp; Agentic AI opportunities worldwide, as well as 1:1
					frontend discussions and mock interviews on Topmate.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-2.5">
				<a
					href={`mailto:${PROFILE.email}`}
					class="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
				>
					<Mail class="w-4 h-4" aria-hidden="true" />
					Email Me
				</a>

				<button
					type="button"
					onclick={copyEmail}
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono-meta text-slate-700 hover:border-teal-300 hover:text-teal-800 transition-colors cursor-pointer"
				>
					{#if copied}
						<Check class="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
						<span class="text-teal-700">Copied email</span>
					{:else}
						<Copy class="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
						<span>{PROFILE.email}</span>
					{/if}
				</button>

				<a
					href={PROFILE.linkedinUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-slate-300 transition-colors"
				>
					<Linkedin class="w-3.5 h-3.5" aria-hidden="true" />
					LinkedIn
				</a>

				<a
					href={PROFILE.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-slate-300 transition-colors"
				>
					<Github class="w-3.5 h-3.5" aria-hidden="true" />
					GitHub
				</a>
			</div>
		</div>

		<!-- Topmate Mentorship Strip -->
		<div
			class="rounded-xl border border-teal-100 bg-teal-50/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
		>
			<div class="space-y-1">
				<div class="flex items-center gap-2 text-sm font-semibold text-slate-900">
					<Calendar class="w-4 h-4 text-teal-700" aria-hidden="true" />
					<span>{TOPMATE_INFO.headline}</span>
				</div>
				<div class="flex flex-wrap gap-1.5 pt-1">
					{#each TOPMATE_INFO.offerings as offering}
						<span
							class="rounded-md border border-teal-200/80 bg-white px-2.5 py-0.5 text-xs text-slate-700"
							title={offering.detail}
						>
							{offering.title}
						</span>
					{/each}
				</div>
			</div>

			<a
				href={TOPMATE_INFO.url}
				target="_blank"
				rel="noopener noreferrer"
				class="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-teal-300 bg-white px-3.5 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50 transition-colors"
			>
				Book on Topmate
				<ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
			</a>
		</div>

		<div
			class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta text-slate-500"
		>
			<span>Machine-readable profile endpoints for AI agents &amp; ATS parsers:</span>
			<div class="flex flex-wrap items-center gap-3">
				<a
					href="/llms.txt"
					class="inline-flex items-center gap-1 text-slate-700 hover:text-teal-700 underline underline-offset-2"
				>
					<FileText class="w-3.5 h-3.5" aria-hidden="true" />
					/llms.txt
				</a>
				<a
					href="/llms-full.txt"
					class="inline-flex items-center gap-1 text-slate-700 hover:text-teal-700 underline underline-offset-2"
				>
					<FileText class="w-3.5 h-3.5" aria-hidden="true" />
					/llms-full.txt
				</a>
				<a
					href="/resume.json"
					class="inline-flex items-center gap-1 text-slate-700 hover:text-teal-700 underline underline-offset-2"
				>
					<FileCode2 class="w-3.5 h-3.5" aria-hidden="true" />
					/resume.json
				</a>
			</div>
		</div>
	</div>
</section>
