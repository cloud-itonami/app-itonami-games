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
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filePath: {
      displayName: 'FilePath';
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
      nullable: false;
      type: 'boolean';
    };
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationId: {
      displayName: 'MigrationId';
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
   * Logs a Svelte-to-cljs migration event for a frontend artifact.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMigrated: ActionParam.PrimitiveType<'boolean'>;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly migrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a Svelte-to-cljs migration event for a frontend artifact.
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
 * Logs a Svelte-to-cljs migration event for a frontend artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMigrated
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"timestamp">} [migrationDate]
 * @param {ActionParam.PrimitiveType<"string">} [migrationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFrontendMigration extends ActionDefinition<recordFrontendMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFrontendMigration';
    description: 'Logs a Svelte-to-cljs migration event for a frontend artifact.';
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
