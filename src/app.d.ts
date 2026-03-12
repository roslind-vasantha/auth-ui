/// <reference types="svelte-clerk/env" />

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// Clerk adds `auth()` to `event.locals`
		// interface Locals {
		// 	auth: import('svelte-clerk/server').AuthObject;
		// }
	}
}

export {};
