import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GameProcess } from './GameProcess.js';
import type { EdgeDeployment } from './EdgeDeployment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace XrpcMethod {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'forwardTarget'
    | 'governanceStatus'
    | 'httpMethod'
    | 'isImplemented'
    | 'methodId'
    | 'methodName'
    | 'processId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly forwardedToDeployments: EdgeDeployment.ObjectSet;
    readonly invokingProcesses: $SingleLinkAccessor<GameProcess>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForwardTarget'
     */
    readonly forwardTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HttpMethod'
     */
    readonly httpMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsImplemented'
     */
    readonly isImplemented: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodId'
     */
    readonly methodId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MethodName'
     */
    readonly methodName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessId'
     */
    readonly processId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<XrpcMethod, XrpcMethod.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcMethod.Props = keyof XrpcMethod.Props,
  > = $Osdk.Instance<XrpcMethod, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcMethod.Props = keyof XrpcMethod.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface XrpcMethod extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'XrpcMethod';
  primaryKeyApiName: 'methodId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: XrpcMethod.ObjectSet;
    props: XrpcMethod.Props;
    linksType: XrpcMethod.Links;
    strictProps: XrpcMethod.StrictProps;
    requiredProps: 'methodId';
    apiName: 'XrpcMethod';
    description: 'A single XRPC method declared in the edge contract (e.g. getGameTitles, postScores). The method is not implemented in this repo; it is forwarded to an MCP router.';
    displayName: 'XRPC Method';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      forwardedToDeployments: $ObjectMetadata.Link<EdgeDeployment, true>;
      invokingProcesses: $ObjectMetadata.Link<GameProcess, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'methodId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForwardTarget'
       */
      forwardTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HttpMethod'
       */
      httpMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsImplemented'
       */
      isImplemented: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodId'
       */
      methodId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodName'
       */
      methodName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessId'
       */
      processId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.XrpcMethod';
    status: 'ACTIVE';
    titleProperty: 'methodId';
    type: 'object';
    visibility: undefined;
  };
}

export const XrpcMethod = {
  type: 'object',
  apiName: 'XrpcMethod',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'methodId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.XrpcMethod',
  },
} satisfies XrpcMethod & { internalDoNotUseMetadata: { rid: string } } as XrpcMethod;
