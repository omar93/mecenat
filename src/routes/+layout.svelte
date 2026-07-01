<script>
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap"
	/>
</svelte:head>

{@render children()}

<style>
	/* Mecenat design tokens — values taken from mecenat.com/se (core.css design system) */
	:global(:root) {
		--mec-orange: #ef6e00; /* --orange-900 */
		--mec-orange-hover: #f17d1a; /* --orange-800 */
		--mec-teal: #10a5c5; /* --petrol-blue-900 (primary CTA) */
		--mec-teal-dark: #0d849e; /* --dark-petrol-blue-900 (links / active) */
		--mec-cyan: #11b5d8; /* --sea-900 */

		--mec-text: #1c1917; /* --text-primary */
		--mec-muted: #6b7280; /* --grayscale-500 */
		--mec-border: #e5e7eb; /* --border-primary */
		--mec-surface: #ffffff; /* --background-secondary */
		--mec-bg: #f0f0f0; /* app canvas */

		--mec-font: Roboto, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
			"Segoe UI", "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji",
			"Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
		--mec-font-accent: "Poppins", var(--mec-font);

		--mec-radius-sm: 0.375rem; /* rounded-md (6px) */
		--mec-radius-card: 0.5rem; /* .mec-card (8px) */
		--mec-radius-pill: 9999px;

		--mec-shadow-card: 0 1px 10px 1px rgba(0, 0, 0, 0.15); /* .mec-card */
	}

	:global(html) {
		font-family: var(--mec-font);
		color: var(--mec-text);
	}
</style>
