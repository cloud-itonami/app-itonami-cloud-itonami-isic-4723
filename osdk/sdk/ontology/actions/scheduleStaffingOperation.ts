import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleStaffingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedStaffCount: {
      displayName: 'AssignedStaffCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    certifiedStaffCount: {
      displayName: 'CertifiedStaffCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    operationStatus: {
      displayName: 'OperationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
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
   * Propose a staffing shift assignment for a retail store, requiring governor review.
   */
  export interface Params {
    readonly assignedStaffCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly certifiedStaffCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a staffing shift assignment for a retail store, requiring governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleStaffingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleStaffingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a staffing shift assignment for a retail store, requiring governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [assignedStaffCount]
 * @param {ActionParam.PrimitiveType<"integer">} [certifiedStaffCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleStaffingOperation extends ActionDefinition<scheduleStaffingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleStaffingOperation';
    description: 'Propose a staffing shift assignment for a retail store, requiring governor review.';
    displayName: 'Schedule Staffing Operation';
    modifiedEntities: {
      StaffingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleStaffingOperation.ParamsDefinition;
    rid: 'ri.action.schedule-staffing-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-staffing-operation';

    signatures: scheduleStaffingOperation.Signatures;
  };
  apiName: 'scheduleStaffingOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-staffing-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleStaffingOperation: scheduleStaffingOperation = {
  apiName: 'scheduleStaffingOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-staffing-operation',
  osdkMetadata: $osdkMetadata,
};
