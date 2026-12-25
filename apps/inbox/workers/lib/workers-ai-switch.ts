/**
 * Master switch for every Workers AI call made by the inbox.
 *
 * `false`: no call reaches Workers AI, even if an `AI` binding is still present.
 * Set it back to `true` only once a model router is wired in.
 *
 * Kept in its own module, without imports, so the repo's Deno tests can load it.
 */
export const WORKERS_AI_ENABLED = false;

/**
 * Returns the Workers AI binding when calls are allowed, or `undefined` when
 * Workers AI is disabled or the binding is absent.
 */
export function getWorkersAi<T>(ai: T | undefined): T | undefined {
	if (!WORKERS_AI_ENABLED || !ai) return undefined;
	return ai;
}
