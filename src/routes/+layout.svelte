<script lang="ts">
	import '@fontsource/fira-mono/400.css';
	import '@fontsource/fira-mono/500.css';
	import '../app.css';
	import Footer from '../components/home/footer/Footer.svelte';
	import Header from '../components/home/header/Header.svelte';

	let { children } = $props();
</script>

<div class="page-backdrop min-h-screen flex flex-col text-slate-900">
	<Header />
	<main class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>
