import { chains } from "@/src/evm/chains/index.js";
import { Protocol } from "@/src/evm/enums.js";
import { resolvers } from "@/src/evm/releases/resolvers.js";
import type { Sablier } from "@/src/types.js";
import aliases from "./aliases.js";
import manifest from "./manifest.js";

function get(chainId: number, contractMap: Sablier.EVM.ContractMap): Sablier.EVM.Deployment {
  return resolvers.deployment.standard({
    aliasMap: aliases,
    chainId,
    contractMap,
    protocol: Protocol.Airdrops,
    version: "v1.3",
  });
}

/**
 * @description Mainnet deployments for Airdrops v1.3
 */
export const mainnets: Sablier.EVM.Deployment[] = [
  get(chains.abstract.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x0C72b957347B51285854f015e4D20641655B939A", 332_977],
  }),
  get(chains.arbitrum.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x7efd170e3e32Dc1b4c17eb4cFFf92c81FF43a6cb", 299_968_163],
  }),
  get(chains.avalanche.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x6bCD2260825CFed440Bb765f7A92f6CDBDc90f43", 56_449_933],
  }),
  get(chains.base.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xD9e108f26fe104CE1058D48070438deDB3aD826A", 25_615_347],
  }),
  get(chains.berachain.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x7868Af143cc5e6Cd03f9B4f5cdD2832695A85d6B", 780_306],
  }),
  get(chains.blast.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xDd40b4F5B216F524a55E2e8F75637E8b453E4bd2", 14_605_120],
  }),
  get(chains.bsc.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xf9f89d99fb702b06fba16a294b7614089defe068", 46_146_255],
  }),
  get(chains.chiliz.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xf978034bb3CAB5fe88d23DB5Cb38D510485DaB90", 20_432_619],
  }),
  get(chains.gnosis.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x64ba580946985B4b87f4D9f7b6598C2156026775", 38_262_199],
  }),
  get(chains.hyperevm.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xe0548364372f3b842e6f89e2DAC2E53b5eA0a35b", 8_665_370],
  }),
  get(chains.lightlink.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xC0107f368FBB50075d2190549055d9E6bf75c5c9", 125_554_946],
  }),
  get(chains.linea.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xAa122611E0e3a0771127aA4cd4995A896BB2c20B", 15_122_291],
  }),
  get(chains.mainnet.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x71DD3Ca88E7564416E5C2E350090C12Bf8F6144a", 21_719_243],
  }),
  get(chains.mode.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xc472391DB89e7BE07170f18c4fdb010242507F2C", 18_926_259],
  }),
  get(chains.morph.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xBE64e8718D82C598EBCDA5149D10eB68b79632a4", 4_040_364],
  }),
  get(chains.optimism.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x2455bff7a71E6e441b2d0B1b1e480fe36EbF6D1E", 131_210_682],
  }),
  get(chains.polygon.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xf0d61b42311C810dfdE191D58427d81E87c5d5F6", 67_225_665],
  }),
  get(chains.scroll.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x6dF0bfFDb106b19d1e954853f4d14003E21B7854", 13_015_821],
  }),
  get(chains.sonic.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xbD73389Cbdd4f31F374F2815ecb7f9dEc0F124D3", 43_945_441],
  }),
  get(chains.zksync.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x8E7E78799F8cC87d4816112A758281dabc158452", 54_755_983],
  }),
];

/**
 * @description Testnet deployments for Airdrops v1.3
 */
export const testnets: Sablier.EVM.Deployment[] = [
  get(chains.baseSepolia.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0x6a3466398A66c7Ce801989B45C390cdC8717102D", 21_167_425],
  }),

  get(chains.sepolia.id, {
    [manifest.SABLIER_MERKLE_FACTORY]: ["0xf642751d1271c88bBb8786067de808B32a016Fd4", 7_596_143],
  }),
];
