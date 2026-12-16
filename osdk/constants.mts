export const REPO_FULL_NAME = "cloud-itonami/app-itonami-games" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-games-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamigamesedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGames" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Games Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami games-platform API edge, covering blueprint definitions, XRPC method contracts, game processes, edge deployments, frontend artifacts, and migration records." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiGamesEdgeToRepositoryAnchor",
    "fromObject": "BlueprintDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiGamesEdgeToCanonicalParent",
    "fromObject": "BlueprintDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-games-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlueprintDefinition": "entityId",
  "XrpcMethod": "entityId",
  "GameProcess": "entityId",
  "EdgeDeployment": "entityId",
  "FrontendArtifact": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-game-process": {
    "objectType": "GameProcess",
    "primaryKey": "entityId"
  },
  "archive-migration-record": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "promote-edge-deployment": {
    "objectType": "EdgeDeployment",
    "primaryKey": "entityId"
  },
  "record-frontend-migration": {
    "objectType": "FrontendArtifact",
    "primaryKey": "entityId"
  },
  "register-xrpc-method": {
    "objectType": "XrpcMethod",
    "primaryKey": "entityId"
  },
  "update-blueprint-classification": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
