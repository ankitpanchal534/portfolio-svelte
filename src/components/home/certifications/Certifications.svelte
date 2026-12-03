<script lang="ts">
	import { fade, slide } from 'svelte/transition';
	import {
		ArrowUpRight,
		ChevronDown,
		ExternalLink,
		Minus,
		Plus,
		ShieldCheck,
		X
	} from 'lucide-svelte';
	import { CERTIFICATIONS, PROFILE, type CertificationItem } from '$lib/data/portfolio';

	let openDetails = $state<Record<string, boolean>>({});
	let previewCert = $state<CertificationItem | null>(null);

	const highlightedCerts = $derived(CERTIFICATIONS.filter((cert) => cert.highlight));
	const standardCerts = $derived(CERTIFICATIONS.filter((cert) => !cert.highlight));

	function toggleDetails(key: string) {
		openDetails[key] = !openDetails[key];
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

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && previewCert) {
			previewCert = null;
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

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

	<div class="space-y-3.5">
		<!-- Highlighted Certifications (highlight: true) -->
		{#each highlightedCerts as cert}
			{@const featKey = cert.credentialId ?? cert.name}
			{@const featOpen = Boolean(openDetails[featKey])}
			<article
				class="group rounded-2xl border border-teal-200/90 bg-gradient-to-br from-white via-white to-teal-50/40 p-4 sm:p-5 transition-all hover:border-teal-300 hover:shadow-xs"
			>
				<div class="flex flex-col sm:flex-row sm:items-center gap-4">
					{#if cert.badgeAsset}
						<button
							type="button"
							onclick={() => (previewCert = cert)}
							aria-label={`Preview ${cert.name} badge`}
							class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-slate-200/80 bg-white p-2 flex items-center justify-center shrink-0 shadow-2xs cursor-pointer overflow-hidden"
						>
							<img
								src={cert.badgeAsset}
								alt={`${cert.name} badge`}
								class="w-full h-full object-contain drop-shadow-xs transition-transform duration-200 group-hover:scale-105"
							/>
						</button>
					{/if}

					<div class="min-w-0 flex-1 space-y-2">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<div class="flex flex-wrap items-center gap-2 text-[11px] font-mono-meta">
								<span class="font-semibold text-teal-800">{cert.issuer}</span>
								<span class="text-slate-300">·</span>
								{#if cert.issueDate}
									<span class="text-slate-500">
										{formatMonthYear(cert.issueDate)}
										{#if cert.expiryDate}
											– {formatMonthYear(cert.expiryDate)}
										{/if}
									</span>
								{/if}
								<span
									class="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] text-teal-800"
								>
									<ShieldCheck class="w-3 h-3" aria-hidden="true" />
									Proctored
								</span>
							</div>

							{#if cert.credentialUrl}
								<a
									href={cert.credentialUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 hover:border-teal-300 hover:text-teal-800 transition-colors"
								>
									Verify
									<ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
								</a>
							{/if}
						</div>

						<h3 class="text-base sm:text-lg font-bold text-slate-950 leading-snug">
							{cert.name}
						</h3>

						{#if cert.description}
							<p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed whitespace-pre-line">
								{cert.description}
							</p>
						{/if}

						{#if cert.skills && cert.skills.length > 0}
							<div class="pt-1">
								<button
									type="button"
									onclick={() => toggleDetails(featKey)}
									aria-expanded={featOpen}
									class="inline-flex items-center gap-1 text-[11px] font-mono-meta text-slate-600 hover:text-teal-700 cursor-pointer"
								>
									<span>{featOpen ? 'Hide' : 'Show'} validated skills ({cert.skills.length})</span>
									<ChevronDown
										class="w-3.5 h-3.5 transition-transform duration-150 {featOpen
											? 'rotate-180'
											: ''}"
										aria-hidden="true"
									/>
								</button>

								{#if featOpen}
									<ul transition:slide={{ duration: 150 }} class="mt-2 flex flex-wrap gap-1.5">
										{#each cert.skills as skill}
											<li
												class="rounded-md border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] font-mono-meta text-slate-700"
											>
												{skill}
											</li>
										{/each}
									</ul>
								{/if}
							</div>
						{/if}
					</div>
				</div>
			</article>
		{/each}

		<!-- Remaining Certifications (2-Column Grid with Larger Badges) -->
		{#if standardCerts.length > 0}
			<div class="grid gap-3 sm:grid-cols-2 items-start">
				{#each standardCerts as cert, idx}
					{@const key = cert.credentialId ?? `${cert.issuer}-${cert.name}`}
					{@const isOpen = Boolean(openDetails[key])}
					{@const isTrailingOdd = standardCerts.length % 2 === 1 && idx === standardCerts.length - 1}
					<article
						class="group rounded-2xl border border-slate-200/90 bg-white p-3.5 transition-all hover:border-teal-300 hover:shadow-xs {isTrailingOdd
							? 'sm:col-span-2'
							: ''}"
					>
						<div class="flex items-center gap-3.5 min-h-[5.25rem]">
							{#if cert.badgeAsset}
								<button
									type="button"
									onclick={() => (previewCert = cert)}
									aria-label={`Preview ${cert.name}`}
									class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-slate-200/80 bg-slate-50/60 p-1.5 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer hover:border-teal-300 transition-colors"
								>
									<img
										src={cert.badgeAsset}
										alt={`${cert.name} badge`}
										loading="lazy"
										class="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
									/>
								</button>
							{/if}

							<div class="min-w-0 flex-1 flex flex-col justify-between gap-2">
								<div>
									<p class="text-[11px] font-mono-meta text-slate-500 truncate">
										<span class="font-medium text-teal-700">{cert.issuer}</span>
										{#if cert.issueDate}
											<span> · {formatMonthYear(cert.issueDate)}</span>
										{/if}
									</p>
									<h3 class="mt-0.5 text-xs sm:text-sm font-semibold text-slate-950 leading-snug line-clamp-2">
										{cert.name}
									</h3>
								</div>

								<div class="flex items-center justify-between gap-2">
									{#if cert.credentialUrl}
										<a
											href={cert.credentialUrl}
											target="_blank"
											rel="noopener noreferrer"
											class="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 hover:border-teal-400 hover:text-teal-800 transition-colors"
										>
											<span>Verify</span>
											<ExternalLink class="w-3 h-3" aria-hidden="true" />
										</a>
									{:else}
										<span></span>
									{/if}

									<button
										type="button"
										onclick={() => toggleDetails(key)}
										aria-expanded={isOpen}
										aria-label={isOpen
											? `Hide details for ${cert.name}`
											: `Show details for ${cert.name}`}
										class="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 p-1 text-slate-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
									>
										{#if isOpen}
											<Minus class="w-3.5 h-3.5" aria-hidden="true" />
										{:else}
											<Plus class="w-3.5 h-3.5" aria-hidden="true" />
										{/if}
									</button>
								</div>
							</div>
						</div>

						{#if isOpen}
							<div
								transition:slide={{ duration: 150 }}
								class="mt-3 pt-2.5 border-t border-slate-100 space-y-2"
							>
								{#if cert.expiryDate}
									<p class="text-[11px] font-mono-meta text-slate-500">
										Expires {formatMonthYear(cert.expiryDate)}
									</p>
								{/if}

								{#if cert.description}
									<p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
										{cert.description}
									</p>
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
							</div>
						{/if}
					</article>
				{/each}
			</div>
		{/if}
	</div>
</section>

<!-- Certificate / Badge Preview Modal -->
{#if previewCert}
	<div
		transition:fade={{ duration: 120 }}
		role="dialog"
		aria-modal="true"
		aria-label={previewCert.name}
		class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
	>
		<button
			type="button"
			aria-label="Close preview backdrop"
			onclick={() => (previewCert = null)}
			class="absolute inset-0 w-full h-full cursor-default"
		></button>

		<div
			class="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-4"
		>
			<div class="flex items-start justify-between gap-3">
				<div>
					<p class="text-xs font-mono-meta text-teal-700 font-medium">
						{previewCert.issuer}
						{#if previewCert.issueDate}
							· {formatMonthYear(previewCert.issueDate)}
						{/if}
					</p>
					<h3 class="text-base font-bold text-slate-950 mt-0.5">{previewCert.name}</h3>
				</div>

				<button
					type="button"
					onclick={() => (previewCert = null)}
					aria-label="Close certificate preview"
					class="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
				>
					<X class="w-4 h-4" aria-hidden="true" />
				</button>
			</div>

			{#if previewCert.badgeAsset}
				<div
					class="rounded-xl border border-slate-100 bg-slate-50 p-4 flex items-center justify-center max-h-80 overflow-hidden"
				>
					<img
						src={previewCert.badgeAsset}
						alt={previewCert.name}
						class="max-h-72 w-auto object-contain rounded-lg"
					/>
				</div>
			{/if}

			{#if previewCert.credentialUrl}
				<div class="flex justify-end">
					<a
						href={previewCert.credentialUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
					>
						<span>Verify Official Credential</span>
						<ExternalLink class="w-3.5 h-3.5" aria-hidden="true" />
					</a>
				</div>
			{/if}
		</div>
	</div>
{/if}
