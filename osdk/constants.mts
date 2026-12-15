export const REPO_FULL_NAME = "cloud-itonami/app-itonami-games" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-games-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gameplatformedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGames" as const;
export const ONTOLOGY_DISPLAY_NAME = "Game Platform Edge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the thin edge layer that proxies eight XRPC game-platform methods (titles, scores, leaderboards, sessions, achievements) to an MCP router, capturing the contract surface, process flows, a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/game-platform-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "XrpcMethod": "methodId",
  "GameProcess": "processId",
  "EdgeDeployment": "deploymentId",
  "FrontendArtifact": "artifactId",
  "BlueprintDefinition": "blueprintId",
  "MigrationRecord": "migrationId"
} as const;
export const ACTION_BINDINGS = {
  "register-xrpc-method": {
    "objectType": "XrpcMethod",
    "primaryKey": "methodId"
  },
  "activate-game-process": {
    "objectType": "GameProcess",
    "primaryKey": "processId"
  },
  "promote-edge-deployment": {
    "objectType": "EdgeDeployment",
    "primaryKey": "deploymentId"
  },
  "record-frontend-migration": {
    "objectType": "FrontendArtifact",
    "primaryKey": "artifactId"
  },
  "update-blueprint-classification": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "blueprintId"
  },
  "archive-migration-record": {
    "objectType": "MigrationRecord",
    "primaryKey": "migrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
