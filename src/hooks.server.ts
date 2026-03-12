import { withClerkHandler } from 'svelte-clerk/server';

// This wires Clerk into SvelteKit and gives you `event.locals.auth()`.
export const handle = withClerkHandler();
