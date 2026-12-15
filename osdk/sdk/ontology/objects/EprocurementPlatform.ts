import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAuthority } from './RegulatoryAuthority.js';
import type { FilingEngagement } from './FilingEngagement.js';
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

export namespace EprocurementPlatform {
  export type PropertyKeys =
    | 'acceptsForeignBidders'
    | 'apiEndpoint'
    | 'createdAt'
    | 'designationDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatorEntityRu'
    | 'platformNameRu'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseeingAuthority: $SingleLinkAccessor<RegulatoryAuthority>;
    readonly receivingPlatform: $SingleLinkAccessor<FilingEngagement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcceptsForeignBidders'
     */
    readonly acceptsForeignBidders: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApiEndpoint'
     */
    readonly apiEndpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DesignationDate'
     */
    readonly designationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'OperatorEntityRu'
     */
    readonly operatorEntityRu: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlatformNameRu'
     */
    readonly platformNameRu: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EprocurementPlatform, EprocurementPlatform.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EprocurementPlatform.Props = keyof EprocurementPlatform.Props,
  > = $Osdk.Instance<EprocurementPlatform, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EprocurementPlatform.Props = keyof EprocurementPlatform.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EprocurementPlatform extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EprocurementPlatform';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EprocurementPlatform.ObjectSet;
    props: EprocurementPlatform.Props;
    linksType: EprocurementPlatform.Links;
    strictProps: EprocurementPlatform.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EprocurementPlatform';
    description: 'A separately-authorized electronic procurement platform operator designated by the Council of Ministers under Law № 419-З Art. 9.';
    displayName: 'E-Procurement Platform';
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
      overseeingAuthority: $ObjectMetadata.Link<RegulatoryAuthority, false>;
      receivingPlatform: $ObjectMetadata.Link<FilingEngagement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcceptsForeignBidders'
       */
      acceptsForeignBidders: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApiEndpoint'
       */
      apiEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DesignationDate'
       */
      designationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'OperatorEntityRu'
       */
      operatorEntityRu: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlatformNameRu'
       */
      platformNameRu: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EprocurementPlatform';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EprocurementPlatform = {
  type: 'object',
  apiName: 'EprocurementPlatform',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EprocurementPlatform',
  },
} satisfies EprocurementPlatform & { internalDoNotUseMetadata: { rid: string } } as EprocurementPlatform;
