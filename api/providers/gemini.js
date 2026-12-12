import { createProvider } from "./provider-interface.js";

export default createProvider({
  name: "gemini",
  status: "not-configured",
  capabilities: [],
  async execute({ action }) {
    throw new Error(`Gemini provider is not configured for "${action}".`);
  },
});
