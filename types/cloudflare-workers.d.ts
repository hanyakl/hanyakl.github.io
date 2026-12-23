declare module "cloudflare:workers" {
  interface WorkersAiBinding {
    run(
      model: string,
      input: { prompt: string; steps?: number; seed?: number }
    ): Promise<unknown>;
  }

  export const env: { AI?: WorkersAiBinding };
}
