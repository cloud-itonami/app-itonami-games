import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-games under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objXrpcMethod = defineObject({
  apiName: "XrpcMethod",
  displayName: "XRPC Method",
  pluralDisplayName: "XRPC Methods",
  description: "A single XRPC method declared in the edge contract (e.g. getGameTitles, postScores). The method is not implemented in this repo; it is forwarded to an MCP router.",
  primaryKeyPropertyApiName: "methodId",
  titlePropertyApiName: "methodId",
  implementsInterfaces: interfaceMapping,
  properties: {
    methodId: str(),
    methodName: str(),
    httpMethod: str(),
    isImplemented: bool(),
    forwardTarget: str(),
    processId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameProcess = defineObject({
  apiName: "GameProcess",
  displayName: "Game Process",
  pluralDisplayName: "Game Processes",
  description: "A BPMN-named process from bpmn/games.bpmn representing one of the eight game-platform workflows.",
  primaryKeyPropertyApiName: "processId",
  titlePropertyApiName: "processId",
  implementsInterfaces: interfaceMapping,
  properties: {
    processId: str(),
    processName: str(),
    bpmnElementId: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDeployment = defineObject({
  apiName: "EdgeDeployment",
  displayName: "Edge Deployment",
  pluralDisplayName: "Edge Deployments",
  description: "A Cloudflare Worker deployment that serves the static self-description page and proxies XRPC calls.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    workerName: str(),
    runtime: str(),
    isProduction: bool(),
    deployedAt: ts(),
    blueprintId: str(),
    methodId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrontendArtifact = defineObject({
  apiName: "FrontendArtifact",
  displayName: "Frontend Artifact",
  pluralDisplayName: "Frontend Artifacts",
  description: "A build artifact or source file in the appview frontend (reagent/re-frame view migrated from SvelteKit per ADR-2608260900).",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    filePath: str(),
    language: str(),
    isMigrated: bool(),
    migrationDate: ts(),
    deploymentId: str(),
    migrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "The itonami blueprint.edn entry that classifies this repository in the registry catalog (ISIC Rev.5 6211).",
  primaryKeyPropertyApiName: "blueprintId",
  titlePropertyApiName: "blueprintId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blueprintId: str(),
    blueprintName: str(),
    isicCode: str(),
    domainSlug: str(),
    registryVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record from migration.edn tracking the extraction of this app from etzhayyim/root.",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    sourceRevision: str(),
    sourcePath: str(),
    fileCount: int(),
    byteSize: int(),
    migratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessInvokesMethod = defineLink({
  apiName: "processInvokesMethod",
  one: {
    object: objGameProcess,
    metadata: {
      apiName: "invokedMethods",
      displayName: "invokedMethods",
      pluralDisplayName: "invokedMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcMethod,
    metadata: {
      apiName: "invokingProcesses",
      displayName: "invokingProcesses",
      pluralDisplayName: "invokingProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "processId",
});

export const linkDeploymentServesArtifact = defineLink({
  apiName: "deploymentServesArtifact",
  one: {
    object: objEdgeDeployment,
    metadata: {
      apiName: "servedArtifacts",
      displayName: "servedArtifacts",
      pluralDisplayName: "servedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontendArtifact,
    metadata: {
      apiName: "servingDeployment",
      displayName: "servingDeployment",
      pluralDisplayName: "servingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkBlueprintClassifiesDeployment = defineLink({
  apiName: "blueprintClassifiesDeployment",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "classifiedDeployments",
      displayName: "classifiedDeployments",
      pluralDisplayName: "classifiedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeployment,
    metadata: {
      apiName: "classifyingBlueprint",
      displayName: "classifyingBlueprint",
      pluralDisplayName: "classifyingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blueprintId",
});

export const linkMigrationProducedArtifact = defineLink({
  apiName: "migrationProducedArtifact",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontendArtifact,
    metadata: {
      apiName: "producingMigration",
      displayName: "producingMigration",
      pluralDisplayName: "producingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "migrationId",
});

export const linkMethodForwardedToDeployment = defineLink({
  apiName: "methodForwardedToDeployment",
  one: {
    object: objXrpcMethod,
    metadata: {
      apiName: "forwardedToDeployments",
      displayName: "forwardedToDeployments",
      pluralDisplayName: "forwardedToDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeployment,
    metadata: {
      apiName: "forwardingMethods",
      displayName: "forwardingMethods",
      pluralDisplayName: "forwardingMethods",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "methodId",
});

export const actionRegisterXrpcMethod = defineCreateObjectAction({
  objectType: objXrpcMethod,
  apiName: "register-xrpc-method",
  displayName: "Register XRPC Method",
  description: "Registers a new XRPC method declaration in the edge contract surface.",
  status: "active",
  parameterConfiguration: {
    methodId: reqStr(),
    methodName: reqStr(),
    httpMethod: reqStr(),
    isImplemented: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGameProcess = defineCreateObjectAction({
  objectType: objGameProcess,
  apiName: "activate-game-process",
  displayName: "Activate Game Process",
  description: "Marks a BPMN-named game process as active in the edge routing table.",
  status: "active",
  parameterConfiguration: {
    processId: reqStr(),
    processName: reqStr(),
    bpmnElementId: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteEdgeDeployment = defineCreateObjectAction({
  objectType: objEdgeDeployment,
  apiName: "promote-edge-deployment",
  displayName: "Promote Edge Deployment",
  description: "Flags a Cloudflare Worker deployment as production-ready.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    workerName: reqStr(),
    runtime: reqStr(),
    isProduction: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFrontendMigration = defineCreateObjectAction({
  objectType: objFrontendArtifact,
  apiName: "record-frontend-migration",
  displayName: "Record Frontend Migration",
  description: "Logs a Svelte-to-cljs migration event for a frontend artifact.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    filePath: reqStr(),
    language: reqStr(),
    isMigrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBlueprintClassification = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "update-blueprint-classification",
  displayName: "Update Blueprint Classification",
  description: "Updates the ISIC Rev.5 classification or domain slug for a blueprint entry.",
  status: "active",
  parameterConfiguration: {
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicCode: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveMigrationRecord = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "archive-migration-record",
  displayName: "Archive Migration Record",
  description: "Marks a completed migration record as archived in the registry.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    sourceRevision: reqStr(),
    sourcePath: reqStr(),
    fileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
