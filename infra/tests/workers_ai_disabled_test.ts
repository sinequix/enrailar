import { assert, assertEquals } from "@std/assert";
import { getWorkersAi, WORKERS_AI_ENABLED } from "../../apps/inbox/workers/lib/workers-ai-switch.ts";

// Workers AI queda apagado en el inbox hasta migrar a otro router.
// Estos tests fallan si alguien vuelve a declarar el binding o a llamar a un modelo sin pasar por el interruptor.

const workers = new URL("../../apps/inbox/workers/", import.meta.url);

async function sources(): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  async function walk(dir: URL) {
    for await (const entry of Deno.readDir(dir)) {
      const child = new URL(entry.name + (entry.isDirectory ? "/" : ""), dir);
      if (entry.isDirectory) await walk(child);
      else if (entry.name.endsWith(".ts")) out.set(child.pathname.slice(workers.pathname.length), await Deno.readTextFile(child));
    }
  }
  await walk(workers);
  return out;
}

Deno.test("Workers AI está desactivado por código", () => {
  assertEquals(WORKERS_AI_ENABLED, false);
});

Deno.test("el interruptor no entrega el binding aunque exista", () => {
  const ai = { run: () => Promise.resolve({ response: "NO" }) };
  assertEquals(getWorkersAi(ai), undefined);
  assertEquals(getWorkersAi(undefined), undefined);
});

Deno.test("Alchemy no declara el binding AI en el inbox", async () => {
  const text = await Deno.readTextFile(new URL("../alchemy.run.ts", import.meta.url));
  assert(!text.includes("Cloudflare.Workers.AI("), "infra/alchemy.run.ts vuelve a declarar Workers AI");
  assert(!/^\s*AI:\s/m.test(text), "infra/alchemy.run.ts vuelve a declarar un binding AI");
});

Deno.test("wrangler.jsonc del inbox no declara el binding ai", async () => {
  const text = await Deno.readTextFile(new URL("../../apps/inbox/wrangler.jsonc", import.meta.url));
  assert(!/"ai"\s*:/.test(text), "apps/inbox/wrangler.jsonc vuelve a declarar el binding ai");
  assert(!/"binding"\s*:\s*"AI"/.test(text), "apps/inbox/wrangler.jsonc vuelve a declarar el binding AI");
});

Deno.test("los helpers de IA cortan antes de llamar a Workers AI", async () => {
  const text = await Deno.readTextFile(new URL("lib/ai.ts", workers));
  assert(text.includes('from "./workers-ai-switch"'), "lib/ai.ts no usa el interruptor");
  const verify = text.slice(text.indexOf("export async function verifyDraft"));
  const guard = verify.indexOf("if (!ai) return body;");
  const call = verify.indexOf("ai.run(");
  assert(guard >= 0 && call >= 0 && guard < call, "verifyDraft no devuelve el cuerpo antes de ai.run cuando Workers AI está apagado");
  const scan = text.slice(text.indexOf("export async function isPromptInjection"), text.indexOf("export async function verifyDraft"));
  const scanGuard = scan.indexOf("if (!ai) {");
  const scanCall = scan.indexOf("ai.run(");
  assert(scanGuard >= 0 && scanCall >= 0 && scanGuard < scanCall, "isPromptInjection no corta antes de ai.run cuando Workers AI está apagado");
});

Deno.test("el agente solo usa Workers AI a través del interruptor", async () => {
  const text = await Deno.readTextFile(new URL("agent/index.ts", workers));
  assert(!text.includes("binding: env.AI"), "el agente pasa env.AI directo a createWorkersAI");
  assert(!text.includes("(env.AI,"), "el agente pasa env.AI directo a un helper de IA");
  const guarded = text.match(/const ai = getWorkersAi\(env\.AI\);/g) ?? [];
  assertEquals(guarded.length, 2);
  // Cada createWorkersAI recibe el binding ya filtrado por el interruptor.
  const providers = text.match(/createWorkersAI\(\{ binding: (\w+) \}\)/g) ?? [];
  assertEquals(providers, ["createWorkersAI({ binding: ai })", "createWorkersAI({ binding: ai })"]);
});

Deno.test("ningún otro módulo del inbox llama a Workers AI por su cuenta", async () => {
  const offenders: string[] = [];
  for (const [path, text] of await sources()) {
    if (path === "lib/ai.ts") continue;
    if (/\bai\.run\(|\.AI\.run\(|createWorkersAI\(/.test(text) && path !== "agent/index.ts") offenders.push(path);
    if (/\bai\.run\(|\.AI\.run\(/.test(text)) offenders.push(path);
  }
  assertEquals(offenders, []);
});

Deno.test("las herramientas de borrador y envío toleran la falta del binding AI", async () => {
  const text = await Deno.readTextFile(new URL("lib/tools.ts", workers));
  // verifyDraft sin IA devuelve el cuerpo tal cual, así que estas llamadas siguen funcionando sin binding.
  const calls = text.match(/verifyDraft\(([^,]+),/g) ?? [];
  assert(calls.length > 0);
  for (const call of calls) assertEquals(call, "verifyDraft(env.AI,");
});
