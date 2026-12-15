import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FrontendArtifact } from './FrontendArtifact.js';
import type { BlueprintDefinition } from './BlueprintDefinition.js';
import type { XrpcMethod } from './XrpcMethod.js';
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

export namespace EdgeDeployment {
  export type PropertyKeys =
    | 'blueprintId'
    | 'createdAt'
    | 'deployedAt'
    | 'deploymentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isProduction'
    | 'methodId'
    | 'runtime'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerName';

  export interface Links {
    readonly classifyingBlueprint: $SingleLinkAccessor<BlueprintDefinition>;
    readonly forwardingMethods: $SingleLinkAccessor<XrpcMethod>;
    readonly servedArtifacts: FrontendArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeployedAt'
     */
    readonly deployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentId'
     */
    readonly deploymentId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsProduction'
     */
    readonly isProduction: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MethodId'
     */
    readonly methodId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Runtime'
     */
    readonly runtime: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkerName'
     */
    readonly workerName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EdgeDeployment, EdgeDeployment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdgeDeployment.Props = keyof EdgeDeployment.Props,
  > = $Osdk.Instance<EdgeDeployment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdgeDeployment.Props = keyof EdgeDeployment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EdgeDeployment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EdgeDeployment';
  primaryKeyApiName: 'deploymentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EdgeDeployment.ObjectSet;
    props: EdgeDeployment.Props;
    linksType: EdgeDeployment.Links;
    strictProps: EdgeDeployment.StrictProps;
    requiredProps: 'deploymentId';
    apiName: 'EdgeDeployment';
    description: 'A Cloudflare Worker deployment that serves the static self-description page and proxies XRPC calls.';
    displayName: 'Edge Deployment';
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
      classifyingBlueprint: $ObjectMetadata.Link<BlueprintDefinition, false>;
      forwardingMethods: $ObjectMetadata.Link<XrpcMethod, false>;
      servedArtifacts: $ObjectMetadata.Link<FrontendArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deploymentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeployedAt'
       */
      deployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentId'
       */
      deploymentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsProduction'
       */
      isProduction: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodId'
       */
      methodId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Runtime'
       */
      runtime: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkerName'
       */
      workerName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EdgeDeployment';
    status: 'ACTIVE';
    titleProperty: 'deploymentId';
    type: 'object';
    visibility: undefined;
  };
}

export const EdgeDeployment = {
  type: 'object',
  apiName: 'EdgeDeployment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deploymentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EdgeDeployment',
  },
} satisfies EdgeDeployment & { internalDoNotUseMetadata: { rid: string } } as EdgeDeployment;
