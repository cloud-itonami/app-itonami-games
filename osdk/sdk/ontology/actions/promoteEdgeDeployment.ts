import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteEdgeDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProduction: {
      displayName: 'IsProduction';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    methodId: {
      displayName: 'MethodId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runtime: {
      displayName: 'Runtime';
      multiplicity: false;
      nullable: false;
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags a Cloudflare Worker deployment as production-ready.
   */
  export interface Params {
    readonly blueprintId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProduction: ActionParam.PrimitiveType<'boolean'>;

    readonly methodId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtime: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a Cloudflare Worker deployment as production-ready.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteEdgeDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteEdgeDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a Cloudflare Worker deployment as production-ready.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [blueprintId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isProduction
 * @param {ActionParam.PrimitiveType<"string">} [methodId]
 * @param {ActionParam.PrimitiveType<"string">} runtime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface promoteEdgeDeployment extends ActionDefinition<promoteEdgeDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteEdgeDeployment';
    description: 'Flags a Cloudflare Worker deployment as production-ready.';
    displayName: 'Promote Edge Deployment';
    modifiedEntities: {
      EdgeDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteEdgeDeployment.ParamsDefinition;
    rid: 'ri.action.promote-edge-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-edge-deployment';

    signatures: promoteEdgeDeployment.Signatures;
  };
  apiName: 'promoteEdgeDeployment';
  type: 'action';
  unsanitizedApiName: 'promote-edge-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteEdgeDeployment: promoteEdgeDeployment = {
  apiName: 'promoteEdgeDeployment',
  type: 'action',
  unsanitizedApiName: 'promote-edge-deployment',
  osdkMetadata: $osdkMetadata,
};
