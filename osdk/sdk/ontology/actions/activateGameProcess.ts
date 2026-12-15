import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGameProcess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bpmnElementId: {
      displayName: 'BpmnElementId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    processId: {
      displayName: 'ProcessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processName: {
      displayName: 'ProcessName';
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
  };

  /**
   * Marks a BPMN-named game process as active in the edge routing table.
   */
  export interface Params {
    readonly bpmnElementId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly processId: ActionParam.PrimitiveType<'string'>;

    readonly processName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a BPMN-named game process as active in the edge routing table.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGameProcess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGameProcess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a BPMN-named game process as active in the edge routing table.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bpmnElementId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} processId
 * @param {ActionParam.PrimitiveType<"string">} processName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGameProcess extends ActionDefinition<activateGameProcess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGameProcess';
    description: 'Marks a BPMN-named game process as active in the edge routing table.';
    displayName: 'Activate Game Process';
    modifiedEntities: {
      GameProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGameProcess.ParamsDefinition;
    rid: 'ri.action.activate-game-process';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-game-process';

    signatures: activateGameProcess.Signatures;
  };
  apiName: 'activateGameProcess';
  type: 'action';
  unsanitizedApiName: 'activate-game-process';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGameProcess: activateGameProcess = {
  apiName: 'activateGameProcess',
  type: 'action',
  unsanitizedApiName: 'activate-game-process',
  osdkMetadata: $osdkMetadata,
};
