import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSalesRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageVerified: {
      displayName: 'AgeVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    productSku: {
      displayName: 'ProductSku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantitySold: {
      displayName: 'QuantitySold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    saleAmount: {
      displayName: 'SaleAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    transactionId: {
      displayName: 'TransactionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Propose a new sales record for a retail store transaction, subject to governor approval.
   */
  export interface Params {
    readonly ageVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productSku: ActionParam.PrimitiveType<'string'>;

    readonly quantitySold: ActionParam.PrimitiveType<'integer'>;

    readonly saleAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly transactionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new sales record for a retail store transaction, subject to governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSalesRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSalesRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new sales record for a retail store transaction, subject to governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [ageVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productSku
 * @param {ActionParam.PrimitiveType<"integer">} quantitySold
 * @param {ActionParam.PrimitiveType<"double">} [saleAmount]
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [transactionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSalesRecord extends ActionDefinition<logSalesRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSalesRecord';
    description: 'Propose a new sales record for a retail store transaction, subject to governor approval.';
    displayName: 'Log Sales Record';
    modifiedEntities: {
      SalesRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSalesRecord.ParamsDefinition;
    rid: 'ri.action.log-sales-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sales-record';

    signatures: logSalesRecord.Signatures;
  };
  apiName: 'logSalesRecord';
  type: 'action';
  unsanitizedApiName: 'log-sales-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSalesRecord: logSalesRecord = {
  apiName: 'logSalesRecord',
  type: 'action',
  unsanitizedApiName: 'log-sales-record',
  osdkMetadata: $osdkMetadata,
};
