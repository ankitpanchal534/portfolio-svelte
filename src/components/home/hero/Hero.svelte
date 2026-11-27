<script lang="ts">
	import {
		ArrowDownRight,
		Calendar,
		Check,
		Copy,
		FileText,
		Github,
		Linkedin,
		Mail
	} from 'lucide-svelte';
	import { PROFILE } from '$lib/data/portfolio';

	let copied = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			copied = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			window.location.href = `mailto:${PROFILE.email}`;
		}
	}
</script>

<section id="top" class="pt-12 sm:pt-16 pb-10 border-b border-slate-200/80">
	<div class="space-y-5">
		<div class="flex flex-wrap items-center gap-2 text-xs font-mono-meta">
			<span
				class="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3 py-1 text-teal-800 font-medium"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-teal-600 animate-pulse"></span>
				{PROFILE.currentRole} @ {PROFILE.currentOrganization}
			</span>
			<span
				class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-indigo-800 font-medium"
			>
				Claude Certified Associate
			</span>
				<span class="text-slate-500 px-1">{PROFILE.location}</span>

		</div>

		<div class="space-y-3">
			<h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-tight">
				{PROFILE.name} 
				
			</h1>
			
			<p class="text-lg sm:text-xl font-medium text-slate-800 leading-snug">
				Software Engineer <span class="text-slate-400 font-normal">|</span>
				<span class="text-teal-700">Agentic AI Engineer</span> 
			
			</p>
			<p class="max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed">
				{PROFILE.supportingLine}
				
			</p>
			
		</div>

		<div class="flex flex-wrap items-center gap-2.5 pt-1">
			<a
				href="#projects"
				class="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 active:scale-[0.99] transition-all"
			>
				Explore My Work
				<ArrowDownRight class="w-4 h-4" aria-hidden="true" />
			</a>

			<a
				href="#contact"
				class="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition-colors"
			>
				<Mail class="w-4 h-4 text-slate-500" aria-hidden="true" />
				Contact
			</a>

			<button
				type="button"
				onclick={copyEmail}
				class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-mono-meta text-slate-700 hover:border-teal-300 hover:text-teal-800 transition-colors cursor-pointer"
				aria-label="Copy email address"
			>
				{#if copied}
					<Check class="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
					<span class="text-teal-700">Copied</span>
				{:else}
					<Copy class="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
					<span>{PROFILE.email}</span>
				{/if}
			</button>

			<div class="flex items-center gap-1.5 sm:ml-auto">
				<a
					href={PROFILE.cvUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-950 transition-colors"
				>
					<FileText class="w-3.5 h-3.5" aria-hidden="true" />
					Resume
				</a>
				<a
					href={PROFILE.topmateUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-teal-300 hover:text-teal-800 transition-colors"
				>
					<Calendar class="w-3.5 h-3.5" aria-hidden="true" />
					Topmate
				</a>
				<a
					href={PROFILE.linkedinUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="LinkedIn profile"
					class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:border-slate-300 hover:text-slate-950 transition-colors"
				>
					<Linkedin class="w-4 h-4" aria-hidden="true" />
				</a>
				<a
					href={PROFILE.githubUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub profile"
					class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:border-slate-300 hover:text-slate-950 transition-colors"
				>
					<Github class="w-4 h-4" aria-hidden="true" />
				</a>
			</div>
		</div>
	</div>
</section>
