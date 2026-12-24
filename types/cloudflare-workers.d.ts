declare module "cloudflare:workers" {
  interface WorkersAiBinding {
    run(
      model: "@cf/meta/m2m100-1.2b",
      input: { text: string; source_lang: string; target_lang: string }
    ): Promise<unknown>;
    run(
      model: string,
      input: { prompt: string; steps?: number; seed?: number }
    ): Promise<unknown>;
  }

  export const env: { AI?: WorkersAiBinding };
}
