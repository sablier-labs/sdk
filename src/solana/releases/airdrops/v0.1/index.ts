import { Protocol } from "@/src/solana/enums.js";
import { sortDeployments } from "@/src/solana/releases/helpers.js";
import { resolvers } from "@/src/solana/releases/resolvers.js";
import aliases from "./aliases.js";
import { mainnets } from "./deployments.js";
import { idl } from "./idl.js";
import manifest from "./manifest.js";

export const release = resolvers.release.standard({
  aliases,
  deployments: sortDeployments(mainnets),
  idl,
  isLatest: true,
  manifest,
  protocol: Protocol.Airdrops,
  version: "v0.1",
});
