// Smoke-test the published package surface instead of only the source modules.
//
// Three regressions are easy to miss here:
// 1. `sablier/evm` helper names can disappear from the emitted top-level
//    declaration surface even when runtime exports still exist.
// 2. file-style subpaths like `sablier/evm/helpers` or `sablier/evm/enums`
//    break when `package.json` wildcard exports assume every subpath resolves to
//    `*/index.d.ts`.
// 3. `stripInternal` removes `@internal` types from the emitted declarations,
//    which breaks any public alias that still references them. `skipLibCheck`
//    hides the error and the alias degrades to `any`. Assert with `toBeAny`,
//    since `toEqualTypeOf` passes on unresolved types.

import type { Sablier } from "sablier";
import {
  getEvmReleaseFeatures as getEvmReleaseFeaturesFromSubpath,
  hasClaimTo as hasClaimToFromRoot,
  hasOnchainMinFee as hasOnchainMinFeeFromRoot,
  hasSponsor as hasSponsorFromRoot,
  isEvmReleasePayable as isEvmReleasePayableFromRoot,
  evmReleaseFeatures as releaseFeatureRegistry,
} from "sablier";
import { hasClaimTo, hasOnchainMinFee, hasSponsor, isEvmReleasePayable } from "sablier/evm";
import { Protocol, Version } from "sablier/evm/enums";
import { truncateEvmAddress } from "sablier/evm/helpers";
import {
  evmReleaseFeatures as evmReleaseFeaturesFromReleases,
  hasClaimTo as hasClaimToFromReleases,
  hasSponsor as hasSponsorFromReleases,
} from "sablier/evm/releases";
import { getEvmReleaseFeatures } from "sablier/evm/releases/features";
import { describe, expect, expectTypeOf, it } from "vitest";

describe("package exports", () => {
  it("sablier declarations resolve the contract map types", () => {
    expectTypeOf<Sablier.ContractMap>().not.toBeAny();
    expectTypeOf<Sablier.EVM.ContractMap>().not.toBeAny();
    expectTypeOf<Sablier.Solana.ProgramMap>().not.toBeAny();
  });

  it("sablier root re-exports release-feature helpers", () => {
    expect(hasClaimToFromRoot(Version.Airdrops.V2_0)).toBe(true);
    expect(hasSponsorFromRoot(Version.Airdrops.V3_0)).toBe(true);
    expect(hasOnchainMinFeeFromRoot(Protocol.Flow, Version.Flow.V2_0)).toBe(true);
    expect(isEvmReleasePayableFromRoot(Protocol.Lockup, Version.Lockup.V4_0)).toBe(true);
  });

  it("sablier/evm re-exports release-feature helpers", () => {
    expect(hasClaimTo(Version.Airdrops.V2_0)).toBe(true);
    expect(hasSponsor(Version.Airdrops.V3_0)).toBe(true);
    expect(hasOnchainMinFee(Protocol.Flow, Version.Flow.V2_0)).toBe(true);
    expect(isEvmReleasePayable(Protocol.Lockup, Version.Lockup.V4_0)).toBe(true);
  });

  it("sablier/evm/releases re-exports release-feature helpers", () => {
    expect(hasClaimToFromReleases(Version.Airdrops.V2_0)).toBe(true);
    expect(hasSponsorFromReleases(Version.Airdrops.V3_0)).toBe(true);
    expect(evmReleaseFeaturesFromReleases[Protocol.Flow][Version.Flow.V2_0]).toBe(
      releaseFeatureRegistry[Protocol.Flow][Version.Flow.V2_0]
    );
  });

  it("sablier/evm/releases/features subpath resolves", () => {
    expect(getEvmReleaseFeatures("lockup", Version.Lockup.V4_0).minFee).toBe(true);
    expect(getEvmReleaseFeaturesFromSubpath("airdrops", Version.Airdrops.V3_0).sponsor).toBe(true);
  });

  it("sablier/evm/helpers subpath resolves", () => {
    expect(truncateEvmAddress("0x1234567890abcdef1234567890abcdef12345678")).toBe("0x1234...5678");
  });

  it("sablier/evm/enums subpath resolves", () => {
    expect(Protocol.Flow).toBeDefined();
    expect(Version.Lockup.V4_0).toBeDefined();
  });

  it("sablier/evm barrel re-exports every sablier/evm/helpers symbol", async () => {
    const evmBarrel = await import("sablier/evm");
    const evmHelpers = await import("sablier/evm/helpers");
    const barrelKeys = new Set(Object.keys(evmBarrel));
    const missing = Object.keys(evmHelpers).filter((key) => !barrelKeys.has(key));
    expect(missing, `sablier/evm is missing helpers: ${missing.join(", ")}`).toEqual([]);
  });
});
