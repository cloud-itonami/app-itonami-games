import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFrontendMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactPath: {
      displayName: 'ArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTool: {
      displayName: 'BuildTool';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    framework: {
      displayName: 'Framework';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMigrated: {
      displayName: 'IsMigrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationAdoptedAt: {
      displayName: 'MigrationAdoptedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a Svelte-to-ClojureScript migration event on a frontend artifact, setting isMigrated and migrationAdoptedAt.
   */
  export interface Params {
    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly buildTool: ActionParam.PrimitiveType<'string'>;

    readonly bundleSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly framework: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationAdoptedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a Svelte-to-ClojureScript migration event on a frontend artifact, setting isMigrated and migrationAdoptedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFrontendMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFrontendMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a Svelte-to-ClojureScript migration event on a frontend artifact, setting isMigrated and migrationAdoptedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"string">} buildTool
 * @param {ActionParam.PrimitiveType<"integer">} [bundleSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} framework
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMigrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [migrationAdoptedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFrontendMigration extends ActionDefinition<recordFrontendMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFrontendMigration';
    description: 'Records a Svelte-to-ClojureScript migration event on a frontend artifact, setting isMigrated and migrationAdoptedAt.';
    displayName: 'Record Frontend Migration';
    modifiedEntities: {
      FrontendArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFrontendMigration.ParamsDefinition;
    rid: 'ri.action.record-frontend-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-frontend-migration';

    signatures: recordFrontendMigration.Signatures;
  };
  apiName: 'recordFrontendMigration';
  type: 'action';
  unsanitizedApiName: 'record-frontend-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFrontendMigration: recordFrontendMigration = {
  apiName: 'recordFrontendMigration',
  type: 'action',
  unsanitizedApiName: 'record-frontend-migration',
  osdkMetadata: $osdkMetadata,
};
