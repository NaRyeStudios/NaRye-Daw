import { createProvider } from "./provider-interface.js";

export default createProvider({
  name: "air",
  status: "not-configured",
  capabilities: [],
  async execute({ action }) {
    throw new Error(`AIR provider is not configured for "${action}".`);
  },
});
