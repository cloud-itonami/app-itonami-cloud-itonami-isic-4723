import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SalesRecord } from './SalesRecord.js';
import type { StaffingOperation } from './StaffingOperation.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { ComplianceConcern } from './ComplianceConcern.js';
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

export namespace RetailStore {
  export type PropertyKeys =
    | 'businessRegistrationNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'licenseExpiryDate'
    | 'storeName'
    | 'storeType'
    | 'tobaccoRetailLicenseNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceConcerns: ComplianceConcern.ObjectSet;
    readonly salesRecords: SalesRecord.ObjectSet;
    readonly staffingOperations: StaffingOperation.ObjectSet;
    readonly supplyOrders: SupplyOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BusinessRegistrationNumber'
     */
    readonly businessRegistrationNumber: $PropType['string'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseExpiryDate'
     */
    readonly licenseExpiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoreName'
     */
    readonly storeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoreType'
     */
    readonly storeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TobaccoRetailLicenseNumber'
     */
    readonly tobaccoRetailLicenseNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RetailStore, RetailStore.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailStore.Props = keyof RetailStore.Props,
  > = $Osdk.Instance<RetailStore, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailStore.Props = keyof RetailStore.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RetailStore extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RetailStore';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RetailStore.ObjectSet;
    props: RetailStore.Props;
    linksType: RetailStore.Links;
    strictProps: RetailStore.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RetailStore';
    description: 'A specialized tobacco retail establishment (tobacconist, cigar lounge, pipe shop, or vape specialty retailer) registered under ISIC 4723.';
    displayName: 'Retail Store';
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
      complianceConcerns: $ObjectMetadata.Link<ComplianceConcern, true>;
      salesRecords: $ObjectMetadata.Link<SalesRecord, true>;
      staffingOperations: $ObjectMetadata.Link<StaffingOperation, true>;
      supplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BusinessRegistrationNumber'
       */
      businessRegistrationNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseExpiryDate'
       */
      licenseExpiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreName'
       */
      storeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoreType'
       */
      storeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TobaccoRetailLicenseNumber'
       */
      tobaccoRetailLicenseNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RetailStore';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RetailStore = {
  type: 'object',
  apiName: 'RetailStore',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RetailStore',
  },
} satisfies RetailStore & { internalDoNotUseMetadata: { rid: string } } as RetailStore;
