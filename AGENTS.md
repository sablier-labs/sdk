# Development Instructions

AI agents working on this TypeScript SDK must follow these guidelines.

## Lint Rules

After generating code, run these commands **in order**.

**File argument rules:**

- Pass explicit changed-file paths regardless of file count

**Command sequence:**

1. **Identify which file types changed**

2. **`just biome-lint <files>`** — lint JS/TS/JSON/CSS/GraphQL (skip if none changed)

3. **`just type-check`** — verify TypeScript types (always run on entire project)

**Examples:**

```bash
# Lint the changed SDK files
just biome-lint src/evm/chains/specs.ts src/shapes/constants.ts

# TypeScript check always runs on entire project
just type-check
```

If any command fails, analyze the errors and fix them before continuing. Then run `just biome-write <changed files>` to
format the changed code.

## Context

This repo provides a TypeScript SDK and CLI for the [Sablier Protocol](https://sablier.com), an onchain token
distribution protocol. The SDK exports:

- Contract addresses across 4 protocols (Airdrops, Lockup, Flow, Legacy) deployed to 20+ EVM and Solana chains
- Deployment metadata from Foundry broadcasts
- Chain configurations extending Viem's `Chain` type
- Release version management

The CLI is an internal tool for printing deployment information during development.

## Commands

### Dependency Management

```bash
ni                  # Install all dependencies
ni package-name     # Add runtime dependency
ni -D package-name  # Add dev dependency
nun package-name    # Remove dependency
```

### Development Workflow

```bash
just build                  # Build library (tsc + tsc-alias)
just test                   # Run tests with Vitest
just test <file>            # Run specific test file
just biome-lint <files>     # Lint changed files
just biome-check <files>    # Check lint and formatting in changed files
just biome-write <files>    # Auto-fix changed files
just type-check              # TypeScript validation
just clean                  # Remove dist/

# CLI usage (after build)
bunx tsx cli        # Show CLI help
bunx tsx cli print  # Print deployment info
```

### Testing

- **Local**: 10s timeout, no retries
- **CI**: 60s timeout, 10 retries for flaky RPC calls
- **Cron tests**: Separate suite in `tests/evm/cron/` for scheduled CI runs

**Effect-based tests:** Any test file that uses `Effect.gen` (typically ones calling external services via
`@effect/platform`'s `HttpClient`) imports `describe`/`it`/`expect`/etc. from `@effect/vitest` instead of `vitest`
directly, to get `it.effect` and friends. `@effect/vitest` re-exports the full `vitest` API, so this is a drop-in
replacement everywhere else in the file. `@effect/vitest@0.30.0`'s `peerDependencies` still declares `vitest ^3.2.0` —
this is stale upstream metadata; it has been verified compatible with the pinned `vitest ^4.1.10`, and Bun does not
enforce peer ranges, so no override is needed.

**Targeted tests:** Run only tests relevant to your changes:

```bash
# Example: changes to src/evm/shapes/ → run shapes tests
just test tests/shapes.test.ts
```

Skip `tests/evm/cron/` locally. CI runs these tests against external services. Use `it.live` for HTTP tests that wait
between retries. The default `it.effect` test clock only advances when the test advances it.

## Build System

Uses `just` + Bun + TypeScript with dual CJS/ESM output:

- **ESM**: `tsc` + `tsc-alias` using `configs/tsconfig.esm.json` → `dist/esm/`
- **Types**: `tsc` + `tsc-alias` using `configs/tsconfig.types.json` → `dist/types/`

For development, run only ESM and types builds (`just tsc-build-esm` and `just tsc-build-types`). The full `just build`
runs all three outputs (including CJS). The package ships JSON ABIs directly from `abi/`.

**Path aliases:**

- `@/src/*` → `src/*`

**Pre-commit:** Husky runs lint-staged with Biome checks. The hook rejects partially staged files and disables stashing
and hiding partial changes. Stage or unstage each file fully before committing.

## Releases

npm publishing runs only in `.github/workflows/release.yml` through npm trusted publishing in staged mode. Never run
`npm publish`, `npm stage approve`, `npm stage reject`, or the imported `just publish`, `just publish-beta`, and
`just tag` recipes locally. To ship an update, bump the version and changelog, commit, create the annotated tag `vX.Y.Z`
(prerelease: `vX.Y.Z-beta.N`), push the commit, then push the tag with `git push origin <tag>`. After CI stages the
version, follow `$release-bumper` to approve it on npmjs.com and verify publication. Prereleases use their identifier as
the dist-tag. One-time maintainer setup:
`npm trust github sablier --repo sablier-labs/sdk --file release.yml --allow-stage-publish -y`

Removing a chain is not a breaking change: networks shut down outside our control. Ship it in a minor release, list it
under `### Removed` without a **Breaking** marker, and do not use `!` or `BREAKING CHANGE:` in its commit.

## Code Standards

### TypeScript

- Strict mode enabled
- Avoid `any`; use `unknown` if type is truly unknown
- Prefer `type` over `interface` for object shapes
- Export types from `types.ts` or co-located `.types.ts` files
- Use `satisfies` operator for type-safe constants

### Architecture Patterns

**Multi-protocol design:**

- Each protocol (Airdrops, Lockup, Flow, Legacy) has versioned releases
- Releases contain deployment data for multiple chains
- Contract addresses keyed by `{ protocol, version, chainId, contractName }`

**Viem integration:**

- Chain types extend Viem's `Chain` with Sablier-specific fields (`isSupportedByUI`, `slug`)
- Export chains compatible with Viem's `createPublicClient({ chain })`

**Granular exports:**

```typescript
import { sablier } from "sablier"; // Main API
import { chains } from "sablier/evm/chains"; // Chains only
import { releases } from "sablier/evm/releases"; // Releases only
import { contracts } from "sablier/evm/contracts"; // Contracts only
```

**Data integrity:**

- Deployment broadcasts are Foundry JSON artifacts (read-only)
- CLI validates missing broadcasts, duplicate deployments
- Version management tracks `isLatest` flag per protocol

## Adding New Releases

**New protocol version:**

1. Add the checked-in release artifacts: `deployments/<protocol>/<version>/README.md`,
   `deployments/<protocol>/<version>/broadcasts/**`, and `deployments/<protocol>/<version>/artifacts/**`
2. Add the published JSON ABIs when they changed: `abi/<protocol>/<version>/*.json`
3. Add the source release module under `src/evm/releases/<protocol>/<version>/`: `manifest.ts`, `abi.ts`, `abi/*.ts`,
   `deployments.ts`, `index.ts`, and `aliases.ts` when the release has aliases
4. Register the version in `src/evm/enums.ts`
5. Register the release in `src/evm/releases/<protocol>/index.ts`
6. Flip `isLatest` in the previous latest `src/evm/releases/<protocol>/<previous-version>/index.ts` and mark the new one
   as latest
7. Update `src/evm/contracts/names.ts` so contract-name exports include the new manifest
8. Update behavior tables when the release changes semantics: `src/evm/compatibility.ts` for Airdrops/Lockup
   compatibility, `src/shapes/constants.ts` for shape-to-method mappings, and `src/evm/helpers.ts` for version-gated
   helper behavior such as payable thresholds
9. Add new shapes when the release introduces a new campaign or stream type (see **New shape** below)
10. Update the few remaining version-specific tests only when their assertions change; most release-registry tests now
    iterate exported releases automatically
11. Update `CHANGELOG.md`

**New chain:**

1. Add the chain through `src/evm/chains/specs.ts`, using a custom Viem base in `src/evm/chains/custom.ts` only when
   necessary.
2. Search for canonical or alternate Multicall3 deployments and verify the deployed bytecode through RPC.
3. If no working Multicall3 deployment exists, stop and recommend deploying it through the
   [official Multicall3 guidance](https://github.com/mds1/multicall3) before adding the chain.
4. Ensure deployment broadcasts exist for the chain.
5. Run `just test` to validate.
6. Add to the supported chains list in `README.md`.

**Removed chain** (e.g. a sunset network):

1. Remove the spec and import from `src/evm/chains/specs.ts` and the export from `src/evm/chains/chains.ts`.
2. Remove its `get(chains.<chain>.id, …)` entries from every `src/evm/releases/*/*/deployments.ts` and
   `src/evm/comptroller/deployments.ts`.
3. Delete its `deployments/**/broadcasts/<slug>.json` files and `deployments/**/broadcasts-zk/<slug>/` directories.
   Remove its entries from the corresponding deployment READMEs.
4. Remove its test fixtures, e.g. `tests/evm/helpers/missing.ts` and `tests/evm/cron/coingecko.test.ts`.
5. Follow the versioning rule in [Releases](#releases).

For UI-based delistings, compare EVM chain IDs with `core/isomorphic/chains/registry.ts` in the UI repository. Check
SolSab's configured cluster separately. For a Solana delisting, update the chain definitions, queries, and program
deployments under `src/solana/`. Check the published `@sablier/indexers` package for imports of removed chains.

**New shape:**

1. Add the enum value to the appropriate namespace in `src/shapes/enums.ts`
2. Add contract/method constants in `src/shapes/constants.ts` (e.g. `AIRDROP_EVM_VCA`, `LOCKUP_EVM_LL_V2`)
3. Define the shape with `defineAirdropShape`/`defineLockupShape`/`defineFlowShape` in the corresponding file under
   `src/shapes/` and register it in the exported shapes record
4. Update `tests/shapes.test.ts`: shape count assertions, ID checks, contract mapping tests, and factory pattern
   validation

**New contract:**

1. Add the source ABI module under the owning release, e.g. `src/evm/releases/<protocol>/<version>/abi/*.ts`
2. Add the published JSON ABI under `abi/<protocol>/<version>/` when it should ship in the package
3. Add the contract name to the release `manifest.ts` and register it in `src/evm/contracts/names.ts`
4. Add aliases and deployment wiring in the release module when the contract is deployed/queryable

## Related Repositories

- [Sablier EVM Monorepo](https://github.com/sablier-labs/lockup) - Smart contracts for Airdrops, Lockup, Flow, and Bob
- [Sablier Indexers](https://github.com/sablier-labs/indexers) - GraphQL indexers
- [Sablier UI](https://github.com/sablier-labs/ui) - Frontend application
- [Sablier Airdrops](https://github.com/sablier-labs/lockup) - Historical smart contracts (no longer maintained)
- [Sablier Flow](https://github.com/sablier-labs/flow) - Historical smart contracts (no longer maintained)
