// Copyright (c) 2026 Cloudflare, Inc.
// Licensed under the Apache 2.0 license found in the LICENSE file or at:
//     https://opensource.org/licenses/Apache-2.0

export interface Env extends Cloudflare.Env {
	POLICY_AUD: string;
	TEAM_DOMAIN: string;
	/**
	 * Workers AI. Not deployed while Workers AI is disabled (see
	 * `WORKERS_AI_ENABLED` in lib/ai.ts), so treat it as optional.
	 */
	AI?: Ai;
}
