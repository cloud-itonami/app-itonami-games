<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-games — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-games-v1`
- **Display Name**: Itonami Games Edge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiGamesEdgeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiGamesEdgeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintDefinition` (PK: `entityId`) — Top-level blueprint record declaring the domain identity, ISIC classification, and governance scope for the games edge.
- `XrpcMethod` (PK: `entityId`) — Contract record for one of the eight XRPC methods exposed by the games edge (titles, scores, leaderboards, play sessions, achievements, etc.).
- `GameProcess` (PK: `entityId`) — BPMN-defined process node representing one of the eight game-platform workflows (title management, scoring, leaderboard, session tracking, achievement unlocking).
- `EdgeDeployment` (PK: `entityId`) — Cloudflare Worker deployment record for the games edge, tracking promotion state, runtime configuration, and Wrangler settings.
- `FrontendArtifact` (PK: `entityId`) — Record tracking a frontend build artifact, including its framework origin (Svelte or ClojureScript), build tool, and migration state.
- `MigrationRecord` (PK: `entityId`) — Record of a source-to-target repository migration, tracking provenance, file counts, byte totals, and archival state.
