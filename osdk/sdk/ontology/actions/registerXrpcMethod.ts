import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerXrpcMethod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImplemented: {
      displayName: 'IsImplemented';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    methodLabel: {
      displayName: 'MethodLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodNsid: {
      displayName: 'MethodNsid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new XRPC method contract with its NSID, validation digest, and execution mode configuration.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImplemented: ActionParam.PrimitiveType<'boolean'>;

    readonly methodLabel: ActionParam.PrimitiveType<'string'>;

    readonly methodNsid: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new XRPC method contract with its NSID, validation digest, and execution mode configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerXrpcMethod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerXrpcMethod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new XRPC method contract with its NSID, validation digest, and execution mode configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isImplemented
 * @param {ActionParam.PrimitiveType<"string">} methodLabel
 * @param {ActionParam.PrimitiveType<"string">} methodNsid
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerXrpcMethod extends ActionDefinition<registerXrpcMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerXrpcMethod';
    description: 'Registers a new XRPC method contract with its NSID, validation digest, and execution mode configuration.';
    displayName: 'Register XRPC Method';
    modifiedEntities: {
      XrpcMethod: {
        created: true;
        modified: false;
      };
    };
    parameters: registerXrpcMethod.ParamsDefinition;
    rid: 'ri.action.register-xrpc-method';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-xrpc-method';

    signatures: registerXrpcMethod.Signatures;
  };
  apiName: 'registerXrpcMethod';
  type: 'action';
  unsanitizedApiName: 'register-xrpc-method';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerXrpcMethod: registerXrpcMethod = {
  apiName: 'registerXrpcMethod',
  type: 'action',
  unsanitizedApiName: 'register-xrpc-method',
  osdkMetadata: $osdkMetadata,
};
