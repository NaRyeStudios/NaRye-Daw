/**
 * Suno provider adapter.
 *
 * This is the integration boundary for Suno.
 * Keep credentials server-side and add API calls only when
 * an authorized API contract is available.
 */

const sunoProvider = {
  name: "suno",
  status: "not-configured",

  async execute({ action, payload }) {
    throw new Error(
      `Suno provider is registered but not configured for "${action}".`
    );
  },
};

export default sunoProvider;
