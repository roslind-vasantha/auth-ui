<script lang="ts">
	import { page } from '$app/stores';

	const signedIn = () => $page.url.searchParams.get('signedIn') === '1';
	const signedUp = () => $page.url.searchParams.get('signedUp') === '1';
</script>

<div class="min-h-[calc(100vh-2rem)] px-4 py-10">
	<div class="mx-auto w-full max-w-3xl">
		<div class="space-y-3">
			<h1
				class="text-3xl font-semibold tracking-tight text-balance text-slate-900 dark:text-slate-50"
			>
				Auth UI (Clerk-ready)
			</h1>
			<p class="text-pretty text-slate-600 dark:text-slate-300">
				Basic email + password sign-in and sign-up forms. Server actions currently validate and
				redirect; we’ll wire these to Clerk next.
			</p>
		</div>

		{#if signedIn() || signedUp()}
			<div
				class="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-100"
			>
				{#if signedIn()}Signed in (placeholder).{/if}
				{#if signedUp()}Account created (placeholder).{/if}
			</div>
		{/if}

		<div class="mt-8 grid gap-3 sm:grid-cols-2">
			<a
				href="/sign-in"
				class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900/40"
			>
				<div class="text-lg font-semibold text-slate-900 dark:text-slate-50">Sign in</div>
				<div class="mt-1 text-sm text-slate-600 dark:text-slate-300">Existing users</div>
			</a>

			<a
				href="/sign-up"
				class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900/40"
			>
				<div class="text-lg font-semibold text-slate-900 dark:text-slate-50">Sign up</div>
				<div class="mt-1 text-sm text-slate-600 dark:text-slate-300">New account</div>
			</a>
		</div>
	</div>
</div>
