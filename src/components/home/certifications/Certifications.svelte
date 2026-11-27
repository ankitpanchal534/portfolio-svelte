<script lang="ts">
	import { slide } from 'svelte/transition';
	import { Award, ExternalLink, Minus, Plus } from 'lucide-svelte';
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

	<div class="grid gap-2.5 sm:grid-cols-2 items-start">
		{#each CERTIFICATIONS as cert}
			{@const key = cert.credentialId ?? `${cert.issuer}-${cert.name}`}
			{@const open = isOpen(key)}
			<article
				class="rounded-xl border border-slate-200/90 bg-white transition-colors hover:border-teal-300"
			>
				<div class="flex items-start justify-between gap-2.5 p-3">
					<div class="flex items-start gap-2.5 min-w-0 flex-1">
						{#if cert.badgeAsset}
							<img
								src={cert.badgeAsset}
								alt={`${cert.name} badge`}
								width="36"
								height="36"
								loading="lazy"
								class="w-9 h-9 rounded-lg object-contain border border-slate-100 bg-slate-50 p-0.5 shrink-0"
							/>
						{:else}
							<div
								class="w-9 h-9 rounded-lg border border-slate-100 bg-slate-50 flex items-center justify-center shrink-0"
							>
								<Award class="w-4 h-4 text-teal-700" aria-hidden="true" />
							</div>
						{/if}

						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono-meta">
								<span class="font-medium text-teal-700">{cert.issuer}</span>
								{#if cert.issueDate}
									<span class="text-slate-400">· {cert.issueDate}</span>
								{/if}
							</div>
							<h3 class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
								{cert.name}
							</h3>
						</div>
					</div>

					<div class="flex items-center gap-1 shrink-0">
						{#if cert.credentialUrl}
							<a
								href={cert.credentialUrl}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Verify ${cert.name}`}
								class="inline-flex items-center justify-center rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-teal-700 transition-colors"
							>
								<ExternalLink class="w-3.5 h-3.5" aria-hidden="true" />
							</a>
						{/if}

						<button
							type="button"
							onclick={() => toggleOne(key)}
							aria-expanded={open}
							aria-label={open ? `Collapse ${cert.name}` : `Expand ${cert.name}`}
							class="inline-flex items-center justify-center rounded-md border border-slate-200 bg-slate-50 p-1 text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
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
						class="px-3 pb-3 pt-2.5 border-t border-slate-100 space-y-2"
					>
						{#if cert.description}
							<p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
								{cert.description}
							</p>
						{/if}

						{#if cert.expiryDate || cert.verified === false}
							<div class="flex flex-wrap gap-2 text-[11px] font-mono-meta text-slate-500">
								{#if cert.expiryDate}
									<span>Expires: {cert.expiryDate}</span>
								{/if}
								{#if cert.verified === false}
									<span class="text-amber-700">Verification status: pending external sync</span>
								{/if}
							</div>
						{/if}

						{#if cert.skills && cert.skills.length > 0}
							<ul class="flex flex-wrap gap-1">
								{#each cert.skills as skill}
									<li
										class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono-meta text-slate-700"
									>
										{skill}
									</li>
								{/each}
							</ul>
						{/if}

						{#if cert.credentialUrl}
							<div>
								<a
									href={cert.credentialUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900"
								>
									View credential
									<ExternalLink class="w-3 h-3" aria-hidden="true" />
								</a>
							</div>
						{/if}
					</div>
				{/if}
			</article>
		{/each}
	</div>
</section>
