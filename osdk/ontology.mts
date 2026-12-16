import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "Top-level blueprint record declaring the domain identity, ISIC classification, and governance scope for the games edge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    sourceRevision: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcMethod = defineObject({
  apiName: "XrpcMethod",
  displayName: "XRPC Method",
  pluralDisplayName: "XRPC Methods",
  description: "Contract record for one of the eight XRPC methods exposed by the games edge (titles, scores, leaderboards, play sessions, achievements, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodNsid: str(),
    methodLabel: str(),
    isImplemented: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGameProcess = defineObject({
  apiName: "GameProcess",
  displayName: "Game Process",
  pluralDisplayName: "Game Processes",
  description: "BPMN-defined process node representing one of the eight game-platform workflows (title management, scoring, leaderboard, session tracking, achievement unlocking).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    processLabel: str(),
    status: str(),
    activatedAt: ts(),
    archivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeDeployment = defineObject({
  apiName: "EdgeDeployment",
  displayName: "Edge Deployment",
  pluralDisplayName: "Edge Deployments",
  description: "Cloudflare Worker deployment record for the games edge, tracking promotion state, runtime configuration, and Wrangler settings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    workerName: str(),
    isPromoted: bool(),
    promotedAt: ts(),
    runtimeVersion: str(),
    mcpRouterHost: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrontendArtifact = defineObject({
  apiName: "FrontendArtifact",
  displayName: "Frontend Artifact",
  pluralDisplayName: "Frontend Artifacts",
  description: "Record tracking a frontend build artifact, including its framework origin (Svelte or ClojureScript), build tool, and migration state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    framework: str(),
    buildTool: str(),
    isMigrated: bool(),
    migrationAdoptedAt: ts(),
    bundleSizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record of a source-to-target repository migration, tracking provenance, file counts, byte totals, and archival state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourcePath: str(),
    sourceRevision: str(),
    fileCount: int(),
    totalBytes: int(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlueprintDefinesXrpcMethod = defineLink({
  apiName: "blueprintDefinesXrpcMethod",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "xrpcMethods",
      displayName: "xrpcMethods",
      pluralDisplayName: "xrpcMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcMethod,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXrpcMethodDrivesGameProcess = defineLink({
  apiName: "xrpcMethodDrivesGameProcess",
  one: {
    object: objXrpcMethod,
    metadata: {
      apiName: "gameProcesses",
      displayName: "gameProcesses",
      pluralDisplayName: "gameProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGameProcess,
    metadata: {
      apiName: "xrpcMethod",
      displayName: "xrpcMethod",
      pluralDisplayName: "xrpcMethod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeDeploymentHostsFrontendArtifact = defineLink({
  apiName: "edgeDeploymentHostsFrontendArtifact",
  one: {
    object: objEdgeDeployment,
    metadata: {
      apiName: "frontendArtifacts",
      displayName: "frontendArtifacts",
      pluralDisplayName: "frontendArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontendArtifact,
    metadata: {
      apiName: "edgeDeployment",
      displayName: "edgeDeployment",
      pluralDisplayName: "edgeDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordProducesFrontendArtifact = defineLink({
  apiName: "migrationRecordProducesFrontendArtifact",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "frontendArtifacts",
      displayName: "frontendArtifacts",
      pluralDisplayName: "frontendArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrontendArtifact,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintGovernsEdgeDeployment = defineLink({
  apiName: "blueprintGovernsEdgeDeployment",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "edgeDeployments",
      displayName: "edgeDeployments",
      pluralDisplayName: "edgeDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeDeployment,
    metadata: {
      apiName: "blueprintDefinition",
      displayName: "blueprintDefinition",
      pluralDisplayName: "blueprintDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiGamesEdgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiGamesEdgeGovernedRecords",
      displayName: "itonamiGamesEdgeGovernedRecords",
      pluralDisplayName: "itonamiGamesEdgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiGamesEdgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiGamesEdgeDomainItems",
      displayName: "itonamiGamesEdgeDomainItems",
      pluralDisplayName: "itonamiGamesEdgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateGameProcess = defineCreateObjectAction({
  objectType: objGameProcess,
  apiName: "activate-game-process",
  displayName: "Activate Game Process",
  description: "Transitions a game process from draft to active status, recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqStr(),
    processLabel: reqStr(),
    status: reqStr(),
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
  description: "Marks a migration record as archived, preventing further edits and recording the archival timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourcePath: reqStr(),
    sourceRevision: reqStr(),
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
  description: "Promotes an edge deployment to production, setting the isPromoted flag and recording the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    workerName: reqStr(),
    isPromoted: reqBool(),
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
  description: "Records a Svelte-to-ClojureScript migration event on a frontend artifact, setting isMigrated and migrationAdoptedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    framework: reqStr(),
    buildTool: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterXrpcMethod = defineCreateObjectAction({
  objectType: objXrpcMethod,
  apiName: "register-xrpc-method",
  displayName: "Register XRPC Method",
  description: "Registers a new XRPC method contract with its NSID, validation digest, and execution mode configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodNsid: reqStr(),
    methodLabel: reqStr(),
    isImplemented: reqBool(),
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
  description: "Updates the ISIC Rev.5 classification code and domain slug on a blueprint definition record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
