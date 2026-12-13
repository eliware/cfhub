import promptLine from "../prompts.mjs";

export default function defaultPromptAccountId() {
  return promptLine("Cloudflare account ID: ");
}
