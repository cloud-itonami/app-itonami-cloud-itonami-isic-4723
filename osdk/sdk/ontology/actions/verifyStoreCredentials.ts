import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStoreCredentials {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    businessRegistrationNumber: {
      displayName: 'BusinessRegistrationNumber';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseExpiryDate: {
      displayName: 'LicenseExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storeName: {
      displayName: 'StoreName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storeType: {
      displayName: 'StoreType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tobaccoRetailLicenseNumber: {
      displayName: 'TobaccoRetailLicenseNumber';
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
   * Validate that a store's business registration and tobacco retail license are independently registered and current.
   */
  export interface Params {
    readonly businessRegistrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseExpiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storeName: ActionParam.PrimitiveType<'string'>;

    readonly storeType?: ActionParam.PrimitiveType<'string'> | null;

    readonly tobaccoRetailLicenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate that a store's business registration and tobacco retail license are independently registered and current.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStoreCredentials.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStoreCredentials.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate that a store's business registration and tobacco retail license are independently registered and current.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} businessRegistrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [licenseExpiryDate]
 * @param {ActionParam.PrimitiveType<"string">} storeName
 * @param {ActionParam.PrimitiveType<"string">} [storeType]
 * @param {ActionParam.PrimitiveType<"string">} tobaccoRetailLicenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStoreCredentials extends ActionDefinition<verifyStoreCredentials.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStoreCredentials';
    description: "Validate that a store's business registration and tobacco retail license are independently registered and current.";
    displayName: 'Verify Store Credentials';
    modifiedEntities: {
      RetailStore: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStoreCredentials.ParamsDefinition;
    rid: 'ri.action.verify-store-credentials';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-store-credentials';

    signatures: verifyStoreCredentials.Signatures;
  };
  apiName: 'verifyStoreCredentials';
  type: 'action';
  unsanitizedApiName: 'verify-store-credentials';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStoreCredentials: verifyStoreCredentials = {
  apiName: 'verifyStoreCredentials',
  type: 'action',
  unsanitizedApiName: 'verify-store-credentials',
  osdkMetadata: $osdkMetadata,
};
