<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ClerkProvider } from 'svelte-clerk';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import AuthHeader from '$lib/components/auth/auth-header.svelte';

	const { children }: { children: Snippet } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<ClerkProvider>
	<AuthHeader />
	{@render children()}
</ClerkProvider>
