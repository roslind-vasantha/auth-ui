import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	const auth = locals.auth();

	return json({
		userId: auth.userId ?? null,
		sessionId: auth.sessionId ?? null,
		orgId: auth.orgId ?? null,
		orgRole: auth.orgRole ?? null,
		orgSlug: auth.orgSlug ?? null,
		factorVerificationAge: auth.factorVerificationAge ?? null
	});
};
