<script lang="ts">
	import type { Snippet } from 'svelte';

	export interface AuthFormErrors {
		email?: string;
		password?: string;
		confirmPassword?: string;
	}

	export interface AuthFormValues {
		email?: string;
	}

	interface Props {
		title: string;
		subtitle: string;
		actionLabel: string;
		showConfirmPassword?: boolean;
		values?: AuthFormValues;
		errors?: AuthFormErrors;
		footer?: Snippet;
	}

	let {
		title,
		subtitle,
		actionLabel,
		showConfirmPassword = false,
		values = {},
		errors = {},
		footer
	}: Props = $props();

	let email = $derived(values.email ?? '');
	let password = $state('');
	let confirmPassword = $state('');
</script>

<div class="min-h-[calc(100vh-2rem)] px-4 py-8 sm:py-12">
	<div class="mx-auto w-full max-w-md">
		<div
			class="rounded-xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60 sm:p-8 dark:border-slate-800 dark:bg-slate-950/60"
		>
			<div class="space-y-2">
				<h1
					class="text-2xl font-semibold tracking-tight text-balance text-slate-900 dark:text-slate-50"
				>
					{title}
				</h1>
				<p class="text-sm text-pretty text-slate-600 dark:text-slate-300">{subtitle}</p>
			</div>

			<form method="POST" class="mt-6 space-y-4">
				<div class="space-y-2">
					<label for="email" class="text-sm font-medium text-slate-900 dark:text-slate-100"
						>Email</label
					>
					<input
						id="email"
						name="email"
						type="email"
						inputmode="email"
						autocomplete="email"
						required
						class="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-900/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus-visible:ring-slate-50/20"
						aria-invalid={errors.email ? 'true' : 'false'}
						aria-describedby={errors.email ? 'email-error' : undefined}
						bind:value={email}
					/>
					{#if errors.email}
						<p id="email-error" class="text-sm text-red-600 dark:text-red-400">{errors.email}</p>
					{/if}
				</div>

				<div class="space-y-2">
					<label for="password" class="text-sm font-medium text-slate-900 dark:text-slate-100"
						>Password</label
					>
					<input
						id="password"
						name="password"
						type="password"
						autocomplete={showConfirmPassword ? 'new-password' : 'current-password'}
						required
						class="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-900/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus-visible:ring-slate-50/20"
						aria-invalid={errors.password ? 'true' : 'false'}
						aria-describedby={errors.password ? 'password-error' : undefined}
						bind:value={password}
					/>
					{#if errors.password}
						<p id="password-error" class="text-sm text-red-600 dark:text-red-400">
							{errors.password}
						</p>
					{/if}
				</div>

				{#if showConfirmPassword}
					<div class="space-y-2">
						<label
							for="confirmPassword"
							class="text-sm font-medium text-slate-900 dark:text-slate-100"
						>
							Confirm password
						</label>
						<input
							id="confirmPassword"
							name="confirmPassword"
							type="password"
							autocomplete="new-password"
							required
							class="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-900/40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus-visible:ring-slate-50/20"
							aria-invalid={errors.confirmPassword ? 'true' : 'false'}
							aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
							bind:value={confirmPassword}
						/>
						{#if errors.confirmPassword}
							<p id="confirmPassword-error" class="text-sm text-red-600 dark:text-red-400">
								{errors.confirmPassword}
							</p>
						{/if}
					</div>
				{/if}

				<button
					type="submit"
					class="inline-flex h-10 w-full items-center justify-center rounded-md bg-slate-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:ring-slate-50/30"
				>
					{actionLabel}
				</button>
			</form>

			{#if footer}
				<div class="mt-6 text-sm text-slate-600 dark:text-slate-300">
					{@render footer()}
				</div>
			{/if}
		</div>
	</div>
</div>
