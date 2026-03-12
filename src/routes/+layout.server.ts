import { buildClerkProps } from 'svelte-clerk/server';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	return {
		// Makes initial auth state available to Clerk on the client
		...buildClerkProps(locals.auth())
	};
};
