/**
 * AIR Music provider adapter.
 *
 * This is the integration boundary for AIR.
 * Do not place AIR credentials in frontend code.
 * Do not invent an AIR endpoint here; configure the adapter
 * only when an authorized API contract is available.
 */

const airProvider = {
  name: "air",
  status: "not-configured",

  async execute({ action, payload }) {
    throw new Error(
      `AIR provider is registered but not configured for "${action}".`
    );
  },
};

export default airProvider;
