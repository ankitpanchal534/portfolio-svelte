<script lang="ts">
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import { Compass, X } from 'lucide-svelte';

	const sections = [
		{ id: 'top', num: '00', label: 'Intro', href: '#top' },
		{ id: 'about', num: '01', label: 'About', href: '#about' },
		{ id: 'agentic-ai', num: '02', label: 'Agentic AI', href: '#agentic-ai' },
		{ id: 'certifications', num: '03', label: 'Certifications', href: '#certifications' },
		{ id: 'skills', num: '04', label: 'Skills', href: '#skills' },
		{ id: 'experience', num: '05', label: 'Experience', href: '#experience' },
		{ id: 'projects', num: '06', label: 'Projects', href: '#projects' },
		{ id: 'contact', num: '07', label: 'Contact', href: '#contact' }
	];

	let activeId = $state('top');
	let mobileOpen = $state(false);

	const activeSection = $derived(sections.find((s) => s.id === activeId) ?? sections[0]);

	onMount(() => {
		const elements = sections
			.map((s) => document.getElementById(s.id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeId = entry.target.id;
					}
				}
			},
			{
				rootMargin: '-22% 0px -62% 0px',
				threshold: 0.05
			}
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	});
</script>

<!-- Desktop Minimal Right-Side Index Rail -->
<nav
	aria-label="Section index"
	class="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5"
>
	{#each sections as item}
		{@const active = activeId === item.id}
		<a
			href={item.href}
			aria-current={active ? 'location' : undefined}
			class="group flex items-center gap-2.5 py-1 pl-3 transition-all"
		>
			<span
				class="font-mono-meta text-[11px] transition-all duration-150 {active
					? 'text-slate-950 font-semibold opacity-100 translate-x-0'
					: 'text-slate-400 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-slate-700'}"
			>
				{item.label}
			</span>
			<span
				aria-hidden="true"
				class="h-[2px] rounded-full transition-all duration-200 {active
					? 'w-6 bg-teal-600'
					: 'w-2.5 bg-slate-300 group-hover:w-4 group-hover:bg-slate-500'}"
			></span>
		</a>
	{/each}
</nav>

<!-- Mobile & Tablet Floating Bottom-Right Quick Jump -->
<div class="xl:hidden fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
	{#if mobileOpen}
		<nav
			transition:slide={{ duration: 150 }}
			aria-label="Quick section jump"
			class="w-48 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur-md"
		>
			<ul class="space-y-0.5">
				{#each sections as item}
					{@const active = activeId === item.id}
					<li>
						<a
							href={item.href}
							onclick={() => (mobileOpen = false)}
							aria-current={active ? 'location' : undefined}
							class="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors {active
								? 'bg-slate-900 text-white font-medium'
								: 'text-slate-700 hover:bg-slate-100'}"
						>
							<span>{item.label}</span>
							<span class="font-mono-meta text-[10px] opacity-70">{item.num}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}

	<button
		type="button"
		onclick={() => (mobileOpen = !mobileOpen)}
		aria-expanded={mobileOpen}
		aria-label="Toggle section navigation"
		class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-medium text-slate-800 shadow-md backdrop-blur-md hover:border-teal-300 transition-colors cursor-pointer"
	>
		{#if mobileOpen}
			<X class="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
			<span>Close</span>
		{:else}
			<Compass class="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
			<span class="font-mono-meta text-[11px] text-teal-700">{activeSection.num}</span>
			<span>{activeSection.label}</span>
		{/if}
	</button>
</div>
