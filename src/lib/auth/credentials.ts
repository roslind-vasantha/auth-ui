export interface AuthFieldErrors {
	email?: string;
	password?: string;
	confirmPassword?: string;
}

export interface AuthValues {
	email: string;
	password: string;
	confirmPassword?: string;
}

export function normalizeEmail(value: string): string {
	return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
	const email = normalizeEmail(value);
	if (email.length < 3 || email.length > 254) return false;
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(value: string): string | null {
	if (!value) return 'Password is required.';
	if (value.length < 8) return 'Password must be at least 8 characters.';
	if (value.length > 128) return 'Password must be at most 128 characters.';
	return null;
}

export function validateSignIn(values: AuthValues): AuthFieldErrors {
	const errors: AuthFieldErrors = {};
	if (!values.email) errors.email = 'Email is required.';
	else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';

	const passwordError = validatePassword(values.password);
	if (passwordError) errors.password = passwordError;

	return errors;
}

export function validateSignUp(values: AuthValues): AuthFieldErrors {
	const errors = validateSignIn(values);

	if (!values.confirmPassword) errors.confirmPassword = 'Please confirm your password.';
	else if (values.confirmPassword !== values.password)
		errors.confirmPassword = 'Passwords do not match.';

	return errors;
}

export function hasErrors(errors: AuthFieldErrors): boolean {
	return Boolean(errors.email || errors.password || errors.confirmPassword);
}
