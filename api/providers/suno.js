import { createProvider } from "./provider-interface.js";

export default createProvider({
  name: "suno",
  status: "not-configured",
  capabilities: [],
  async execute({ action }) {
    throw new Error(`Suno provider is not configured for "${action}".`);
  },
});
