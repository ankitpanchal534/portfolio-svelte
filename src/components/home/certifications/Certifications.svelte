<script lang="ts">
	import { slide } from 'svelte/transition';
	import { Award, ExternalLink, Minus, Plus, ShieldCheck } from 'lucide-svelte';
	import { CERTIFICATIONS, PROFILE } from '$lib/data/portfolio';

	let expandedIds = $state<Record<string, boolean>>({});
	let expandAll = $state(false);

	function isOpen(key: string): boolean {
		return expandedIds[key] ?? expandAll;
	}

	function toggleOne(key: string) {
		expandedIds[key] = !isOpen(key);
	}

	function toggleAll() {
		expandAll = !expandAll;
		expandedIds = {};
	}

	function formatMonthYear(dateStr?: string): string {
		if (!dateStr) return '';
		const parsed = new Date(`${dateStr}T00:00:00Z`);
		if (Number.isNaN(parsed.getTime())) return dateStr;
		return parsed.toLocaleDateString('en-US', {
			month: 'short',
			year: 'numeric',
			timeZone: 'UTC'
		});
	}

	function isSquareBadge(url?: string): boolean {
		return Boolean(url && url.includes('images.credly.com'));
	}
</script>

<section
	id="certifications"
	aria-labelledby="certifications-heading"
	class="py-12 border-b border-slate-200/80"
>
	<div class="flex flex-wrap items-center justify-between gap-2 mb-5">
		<h2
			id="certifications-heading"
			class="text-xl sm:text-2xl font-bold tracking-tight text-slate-950"
		>
			<span class="font-mono-meta text-xs font-normal text-teal-700 mr-2">03 /</span>
			Certifications &amp; Badges ({CERTIFICATIONS.length})
		</h2>

		<div class="flex items-center gap-4">
			<button
				type="button"
				onclick={toggleAll}
				class="text-xs font-mono-meta text-slate-600 hover:text-teal-700 underline underline-offset-4 cursor-pointer"
			>
				{expandAll ? 'Collapse all' : 'Expand all'}
			</button>

			<a
				href={PROFILE.credlyUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-1 text-xs font-mono-meta text-teal-700 hover:text-teal-900 underline underline-offset-4"
			>
				Credly Profile
				<ExternalLink class="w-3 h-3" aria-hidden="true" />
			</a>
		</div>
	</div>

	<div class="rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-100 shadow-xs overflow-hidden">
		{#each CERTIFICATIONS as cert, index}
			{@const key = cert.credentialId ?? `${cert.issuer}-${cert.name}`}
			{@const open = isOpen(key)}
			{@const squareBadge = isSquareBadge(cert.badgeAsset)}
			<article class="transition-colors hover:bg-slate-50/70">
				<div class="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5">
					<button
						type="button"
						onclick={() => toggleOne(key)}
						aria-expanded={open}
						class="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer group"
					>
						<div
							class="w-10 h-10 rounded-xl border border-slate-200/80 bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-2xs"
						>
							{#if squareBadge && cert.badgeAsset}
								<img
									src={cert.badgeAsset}
									alt={`${cert.name} badge`}
									width="36"
									height="36"
									loading="lazy"
									class="w-8 h-8 object-contain"
								/>
							{:else}
								<Award class="w-5 h-5 text-teal-700" aria-hidden="true" />
							{/if}
						</div>

						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center gap-2">
								<h3
									class="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug"
								>
									{cert.name}
								</h3>
								{#if index === 0}
									<span
										class="hidden sm:inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-mono-meta text-teal-800"
									>
										<ShieldCheck class="w-3 h-3" aria-hidden="true" />
										Proctored
									</span>
								{/if}
							</div>

							<div class="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono-meta text-slate-500">
								<span class="font-medium text-teal-700">{cert.issuer}</span>
								{#if cert.issueDate}
									<span>· {formatMonthYear(cert.issueDate)}</span>
								{/if}
								{#if cert.expiryDate}
									<span class="hidden sm:inline">· Exp {formatMonthYear(cert.expiryDate)}</span>
								{/if}
								{#if cert.skills && cert.skills.length > 0}
									<span class="hidden md:inline text-slate-400">· {cert.skills.length} skills</span>
								{/if}
							</div>
						</div>
					</button>

					<div class="flex items-center gap-1.5 shrink-0">
						{#if cert.credentialUrl}
							<a
								href={cert.credentialUrl}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Verify ${cert.name}`}
								class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:border-teal-300 hover:text-teal-800 transition-colors"
							>
								<span class="hidden sm:inline">Verify</span>
								<ExternalLink class="w-3 h-3" aria-hidden="true" />
							</a>
						{/if}

						<button
							type="button"
							onclick={() => toggleOne(key)}
							aria-expanded={open}
							aria-label={open ? `Collapse ${cert.name}` : `Expand ${cert.name}`}
							class="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
						>
							{#if open}
								<Minus class="w-3.5 h-3.5" aria-hidden="true" />
							{:else}
								<Plus class="w-3.5 h-3.5" aria-hidden="true" />
							{/if}
						</button>
					</div>
				</div>

				{#if open}
					<div
						transition:slide={{ duration: 150 }}
						class="px-4 pb-4 pt-1 sm:px-5 sm:pl-[4.75rem] space-y-2.5"
					>
						{#if cert.description}
							<p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed whitespace-pre-line">
								{cert.description}
							</p>
						{/if}

						{#if cert.skills && cert.skills.length > 0}
							<ul class="flex flex-wrap gap-1.5">
								{#each cert.skills as skill}
									<li
										class="rounded-md border border-slate-200/70 bg-slate-50 px-2 py-0.5 text-[11px] font-mono-meta text-slate-700"
									>
										{skill}
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/if}
			</article>
		{/each}
	</div>
</section>
