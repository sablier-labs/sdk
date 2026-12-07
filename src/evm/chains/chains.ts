import { buildChains } from "./builder.js";
import { chainSpecs } from "./specs.js";

const chains = buildChains(chainSpecs);

/* -------------------------------------------------------------------------- */
/*                             NORMAL DEFINITIONS                             */
/* -------------------------------------------------------------------------- */

export const {
  abstract,
  arbitrum,
  avalanche,
  base,
  baseSepolia,
  berachain,
  blast,

  bsc,
  gnosis,
  hyperevm,
  lightlink,
  linea,
  mainnet,
  mode,

  morph,
  optimism,
  polygon,
  scroll,
  sepolia,
  sonic,
} = chains;

/* -------------------------------------------------------------------------- */
/*                             CUSTOM DEFINITIONS                             */
/* -------------------------------------------------------------------------- */

export const { chiliz, denergy, monad, robinhood, zksync } = chains;
