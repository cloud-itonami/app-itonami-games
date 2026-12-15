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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    forwardTarget: {
      displayName: 'ForwardTarget';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    httpMethod: {
      displayName: 'HttpMethod';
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
    methodId: {
      displayName: 'MethodId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodName: {
      displayName: 'MethodName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processId: {
      displayName: 'ProcessId';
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
   * Registers a new XRPC method declaration in the edge contract surface.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forwardTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpMethod: ActionParam.PrimitiveType<'string'>;

    readonly isImplemented: ActionParam.PrimitiveType<'boolean'>;

    readonly methodId: ActionParam.PrimitiveType<'string'>;

    readonly methodName: ActionParam.PrimitiveType<'string'>;

    readonly processId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new XRPC method declaration in the edge contract surface.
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
 * Registers a new XRPC method declaration in the edge contract surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [forwardTarget]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} httpMethod
 * @param {ActionParam.PrimitiveType<"boolean">} isImplemented
 * @param {ActionParam.PrimitiveType<"string">} methodId
 * @param {ActionParam.PrimitiveType<"string">} methodName
 * @param {ActionParam.PrimitiveType<"string">} [processId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerXrpcMethod extends ActionDefinition<registerXrpcMethod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerXrpcMethod';
    description: 'Registers a new XRPC method declaration in the edge contract surface.';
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
