import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace BlueprintDefinition {
  export type PropertyKeys =
    | 'blueprintId'
    | 'blueprintName'
    | 'createdAt'
    | 'domainSlug'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'registryVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classifiedDeployments: EdgeDeployment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BlueprintName'
     */
    readonly blueprintName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainSlug'
     */
    readonly domainSlug: $PropType['string'] | undefined;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryVersion'
     */
    readonly registryVersion: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BlueprintDefinition, BlueprintDefinition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BlueprintDefinition.Props = keyof BlueprintDefinition.Props,
  > = $Osdk.Instance<BlueprintDefinition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BlueprintDefinition.Props = keyof BlueprintDefinition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BlueprintDefinition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BlueprintDefinition';
  primaryKeyApiName: 'blueprintId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BlueprintDefinition.ObjectSet;
    props: BlueprintDefinition.Props;
    linksType: BlueprintDefinition.Links;
    strictProps: BlueprintDefinition.StrictProps;
    requiredProps: 'blueprintId';
    apiName: 'BlueprintDefinition';
    description: 'The itonami blueprint.edn entry that classifies this repository in the registry catalog (ISIC Rev.5 6211).';
    displayName: 'Blueprint Definition';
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
      classifiedDeployments: $ObjectMetadata.Link<EdgeDeployment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'blueprintId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlueprintName'
       */
      blueprintName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainSlug'
       */
      domainSlug: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryVersion'
       */
      registryVersion: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.BlueprintDefinition';
    status: 'ACTIVE';
    titleProperty: 'blueprintId';
    type: 'object';
    visibility: undefined;
  };
}

export const BlueprintDefinition = {
  type: 'object',
  apiName: 'BlueprintDefinition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'blueprintId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BlueprintDefinition',
  },
} satisfies BlueprintDefinition & { internalDoNotUseMetadata: { rid: string } } as BlueprintDefinition;
