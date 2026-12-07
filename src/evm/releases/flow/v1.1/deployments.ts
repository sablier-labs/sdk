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
    protocol: Protocol.Flow,
    version: "v1.1",
  });
}

/**
 * @description Mainnet deployments for Flow v1.1
 */
export const mainnets: Sablier.EVM.Deployment[] = [
  get(chains.abstract.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x6CefdBc5Ba80937235F012c83d6aA83F1200d6cC",
    [manifest.SABLIER_FLOW]: ["0x555B0766f494c641bb522086da4E728AC08c1420", 281_608],
  }),
  get(chains.arbitrum.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x5F23eF12A7e861CB92c24B4314Af2A5F363CDD4F",
    [manifest.SABLIER_FLOW]: ["0x87CF87ec5de33DeB4a88787065373563Ba85Ee72", 299_902_462],
  }),
  get(chains.avalanche.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xb09b714B0feC83675E09fc997B7D532cF6620326",
    [manifest.SABLIER_FLOW]: ["0xac7CB985d4022A5Ebd4a385374ac3d3B487b3C63", 56_440_631],
  }),
  get(chains.base.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x5b5e742305Be3A484EacCB124C83456463c24E6a",
    [manifest.SABLIER_FLOW]: ["0x6FE93c7f6cd1DC394e71591E3c42715Be7180A6A", 25_607_016],
  }),
  get(chains.berachain.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x581250eE4311F7Dc1afCF965cF8024004B423e9E",
    [manifest.SABLIER_FLOW]: ["0xA031544946ED769377128fBD961c9d621c4b4179", 780_382],
  }),
  get(chains.blast.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x92f1dB592C771D9Ec7708abFEe79771AbC1b4fAd",
    [manifest.SABLIER_FLOW]: ["0x16b50eb5eAeF0366f1A4da594e2A8c8943A297e0", 14_596_787],
  }),
  get(chains.bsc.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xAE557c04B46d47Ecac24edA63F22cabB4571Da61",
    [manifest.SABLIER_FLOW]: ["0x4C4610aF3f3861EC99b6F6F8066C03E4C3a0E023", 46_140_698],
  }),
  get(chains.chiliz.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xC7fd18CA19938d559dC45aDE362a850015CF0bd8",
    [manifest.SABLIER_FLOW]: ["0x28eAB88ee8a951F78e1028557D0C3fD97af61A33", 20_430_455],
  }),
  get(chains.gnosis.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x5A47FC8732d399a2f3845c4FC91aB91bb97da31F",
    [manifest.SABLIER_FLOW]: ["0x34Bc0C2BF1F2DA51c65cd821bA4133aFCacdb8f5", 38_258_920],
  }),
  get(chains.hyperevm.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x81Cc8C4B57B9A60a56330d087D6854A8E17Dfc7A",
    [manifest.SABLIER_FLOW]: ["0x556d859DFEB58Ed3fa092B6526b09da6b74113e2", 8_663_784],
  }),
  get(chains.lightlink.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xc58E948Cb0a010105467C92856bcd4842B759fb1",
    [manifest.SABLIER_FLOW]: ["0x89d964E0b508234bCfDc7a32aE0aA0356f422B70", 125_538_058],
  }),
  get(chains.linea.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x294D7fceBa43C4507771707CeBBB7b6d81d0BFdE",
    [manifest.SABLIER_FLOW]: ["0xEFc6e4C7DC5faA0CfBFEbB5e04eA7Cd47f64012f", 15_120_566],
  }),
  get(chains.mainnet.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x24bE13897eE1F83367661B6bA616a72523fC55C9",
    [manifest.SABLIER_FLOW]: ["0x3DF2AAEdE81D2F6b261F79047517713B8E844E04", 21_718_688],
  }),
  get(chains.mode.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xD9E2822a33606741BeDbA31614E68A745e430102",
    [manifest.SABLIER_FLOW]: ["0xc968E8eEFe19BD6De8868df40D9740Be127a172a", 18_917_939],
  }),
  get(chains.morph.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x1dd4dcE2BB742908b4062E583d9c035973413A3F",
    [manifest.SABLIER_FLOW]: ["0xf31c8E7D9a0Bd310a9d5Fb317ba67BB1f0101c6D", 4_033_021],
  }),
  get(chains.optimism.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x7AD245b74bBC1B71Da1713D53238931F791b90A3",
    [manifest.SABLIER_FLOW]: ["0xC5612feA2D370127ac67048115bd6b1dF7b7F7C0", 131_202_347],
  }),
  get(chains.polygon.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x87B836a9e26673feB3E409A0da2EAf99C79f26C3",
    [manifest.SABLIER_FLOW]: ["0x3e5c4130Ea7cfbD364FA5f170289d697865cA94b", 67_217_839],
  }),
  get(chains.scroll.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x797Fe78c41d9cbE81BBEA2f420101be5e47d2aFf",
    [manifest.SABLIER_FLOW]: ["0xC4F104cE12cb12484Ff67cF0C4Bd0561F0014ec2", 13_011_209],
  }),
  get(chains.sonic.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xAab30e5CB903f67F109aFc7102ac8ED803681EA5",
    [manifest.SABLIER_FLOW]: ["0x63815da47C97063cc24b28D0b6F59234f71D5c96", 43_944_753],
  }),
  get(chains.zksync.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0x423C1b454250992Ede8516D36DE456F609714B53",
    [manifest.SABLIER_FLOW]: ["0xE3747379bF7282e0ab5389A63eA053a5256042df", 54_711_342],
  }),
];

/**
 * @description Testnet deployments for Flow v1.1
 */
export const testnets: Sablier.EVM.Deployment[] = [
  get(chains.baseSepolia.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xcb5591F6d0e0fFC03037ef7b006D1361C6D33D25",
    [manifest.SABLIER_FLOW]: ["0xFB6B72a5988A7701a9090C56936269241693a9CC", 21_117_359],
  }),

  get(chains.sepolia.id, {
    [manifest.FLOW_NFT_DESCRIPTOR]: "0xc9dBf2D207D178875b698e5f7493ce2d8BA88994",
    [manifest.SABLIER_FLOW]: ["0x93FE8f86e881a23e5A2FEB4B160514Fd332576A6", 7_583_391],
  }),
];
