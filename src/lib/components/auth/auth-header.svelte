<script lang="ts">
	import { page } from '$app/stores';
	import { useClerkContext, Show, SignOutButton } from 'svelte-clerk';

	const clerk = useClerkContext();

	let lastUserId: string | null = null;

	async function logServerAuthState(reason: string) {
		try {
			const res = await fetch('/api/auth-state', {
				headers: { accept: 'application/json' }
			});
			const data = await res.json();
			console.log('[auth-state]', { reason, status: res.status, url: $page.url.pathname, data });
		} catch (err) {
			console.error('[auth-state] failed', err);
		}
	}

	$effect(() => {
		const userId = clerk.auth.userId ?? null;
		if (userId !== lastUserId) {
			lastUserId = userId;
			void logServerAuthState(userId ? 'signed-in' : 'signed-out');
		}
	});
</script>

<header
	class="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60"
>
	<div class="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3">
		<a class="font-semibold text-slate-900 dark:text-slate-50" href="/">auth-ui</a>

		<nav class="flex items-center gap-2">
			<Show when="signed-in">
				<SignOutButton />
			</Show>
		</nav>
	</div>
</header>
