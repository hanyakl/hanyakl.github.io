export const env = new Proxy(
  {},
  {
    get(_target, property) {
      if (property === "AI") return undefined;
      throw new Error(
        "Cloudflare Worker bindings are available only in the vinext Cloudflare deployment."
      );
    }
  }
);
