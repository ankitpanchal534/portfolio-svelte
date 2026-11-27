<script lang="ts">
	import AboutMe from '../components/home/about/AboutMe.svelte';
	import AgenticAI from '../components/home/agentic/AgenticAI.svelte';
	import Certifications from '../components/home/certifications/Certifications.svelte';
	import ContactMe from '../components/home/contact/ContactMe.svelte';
	import MyExperience from '../components/home/experience/MyExperience.svelte';
	import Hero from '../components/home/hero/Hero.svelte';
	import MyProjects from '../components/home/projects/MyProjects.svelte';
	import MySkills from '../components/home/skills/MySkills.svelte';
	import { PROFILE, SITE_URL } from '$lib/data/portfolio';
	import { buildStructuredData } from '$lib/seo/structuredData';

	const jsonLd = JSON.stringify(buildStructuredData()).replace(/</g, '\\u003c');
	const jsonLdScript = `<script type="application/ld+json">${jsonLd}<\/script>`;
</script>

<svelte:head>
	<title>{PROFILE.seoTitle}</title>
	<meta name="description" content={PROFILE.seoDescription} />
	<meta
		name="robots"
		content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
	/>
	<meta name="author" content={PROFILE.name} />
	<link rel="canonical" href={`${SITE_URL}/`} />

	<!-- AI Agent / LLM & ATS Discovery -->
	<link rel="alternate" type="text/plain" title="LLM Profile Summary" href="/llms.txt" />
	<link rel="alternate" type="text/plain" title="LLM Full Engineering Dossier" href="/llms-full.txt" />
	<link rel="alternate" type="application/json" title="JSON Resume" href="/resume.json" />

	<!-- Open Graph -->
	<meta property="og:type" content="profile" />
	<meta property="og:site_name" content={PROFILE.name} />
	<meta property="og:title" content={PROFILE.seoTitle} />
	<meta property="og:description" content={PROFILE.seoDescription} />
	<meta property="og:url" content={`${SITE_URL}/`} />
	<meta property="og:image" content={`${SITE_URL}/android-chrome-512x512.png`} />
	<meta property="og:image:alt" content="Ankit Kumar — Software Engineer & Agentic AI Engineer" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={PROFILE.seoTitle} />
	<meta name="twitter:description" content={PROFILE.seoDescription} />
	<meta name="twitter:image" content={`${SITE_URL}/android-chrome-512x512.png`} />

	<!-- Structured Data (JSON-LD) -->
	{@html jsonLdScript}
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6">
	<Hero />
	<AboutMe />
	<AgenticAI />
	<Certifications />
	<MySkills />
	<MyExperience />
	<MyProjects />
	<ContactMe />
</div>
