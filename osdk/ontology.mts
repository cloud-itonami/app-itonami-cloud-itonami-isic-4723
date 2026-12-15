import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4723 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRetailStore = defineObject({
  apiName: "RetailStore",
  displayName: "Retail Store",
  pluralDisplayName: "Retail Stores",
  description: "A specialized tobacco retail establishment (tobacconist, cigar lounge, pipe shop, or vape specialty retailer) registered under ISIC 4723.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    businessRegistrationNumber: str(),
    tobaccoRetailLicenseNumber: str(),
    licenseExpiryDate: ts(),
    isVerified: bool(),
    storeType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesRecord = defineObject({
  apiName: "SalesRecord",
  displayName: "Sales Record",
  pluralDisplayName: "Sales Records",
  description: "A logged tobacco product sales transaction requiring age-verification compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    productSku: str(),
    quantitySold: int(),
    saleAmount: dbl(),
    ageVerified: bool(),
    transactionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffingOperation = defineObject({
  apiName: "StaffingOperation",
  displayName: "Staffing Operation",
  pluralDisplayName: "Staffing Operations",
  description: "A scheduled staffing shift or operational assignment for store personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedStaffCount: int(),
    certifiedStaffCount: int(),
    operationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order for tobacco products from licensed distributors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    distributorLicenseNumber: str(),
    totalUnitsOrdered: int(),
    orderAmount: dbl(),
    expectedDeliveryDate: ts(),
    orderStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceConcern = defineObject({
  apiName: "ComplianceConcern",
  displayName: "Compliance Concern",
  pluralDisplayName: "Compliance Concerns",
  description: "A flagged regulatory or age-verification concern requiring governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording a governor ruling on a proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    proposalId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    advisorTrustScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoreSalesRecords = defineLink({
  apiName: "storeSalesRecords",
  one: {
    object: objRetailStore,
    metadata: {
      apiName: "salesRecords",
      displayName: "salesRecords",
      pluralDisplayName: "salesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesRecord,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreStaffingOperations = defineLink({
  apiName: "storeStaffingOperations",
  one: {
    object: objRetailStore,
    metadata: {
      apiName: "staffingOperations",
      displayName: "staffingOperations",
      pluralDisplayName: "staffingOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffingOperation,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreSupplyOrders = defineLink({
  apiName: "storeSupplyOrders",
  one: {
    object: objRetailStore,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreComplianceConcerns = defineLink({
  apiName: "storeComplianceConcerns",
  one: {
    object: objRetailStore,
    metadata: {
      apiName: "complianceConcerns",
      displayName: "complianceConcerns",
      pluralDisplayName: "complianceConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceConcern,
    metadata: {
      apiName: "store",
      displayName: "store",
      pluralDisplayName: "store",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernGovernorDecisions = defineLink({
  apiName: "concernGovernorDecisions",
  one: {
    object: objComplianceConcern,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "concern",
      displayName: "concern",
      pluralDisplayName: "concern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSalesRecord = defineCreateObjectAction({
  objectType: objSalesRecord,
  apiName: "log-sales-record",
  displayName: "Log Sales Record",
  description: "Propose a new sales record for a retail store transaction, subject to governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    productSku: reqStr(),
    quantitySold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleStaffingOperation = defineCreateObjectAction({
  objectType: objStaffingOperation,
  apiName: "schedule-staffing-operation",
  displayName: "Schedule Staffing Operation",
  description: "Propose a staffing shift assignment for a retail store, requiring governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Propose a new supply order from a licensed distributor for a retail store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    distributorLicenseNumber: reqStr(),
    totalUnitsOrdered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceConcern = defineCreateObjectAction({
  objectType: objComplianceConcern,
  apiName: "flag-compliance-concern",
  displayName: "Flag Compliance Concern",
  description: "Raise a regulatory or age-verification concern for governor adjudication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Commit an immutable governor ruling (commit, hold, or escalate) to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    proposalId: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStoreCredentials = defineCreateObjectAction({
  objectType: objRetailStore,
  apiName: "verify-store-credentials",
  displayName: "Verify Store Credentials",
  description: "Validate that a store's business registration and tobacco retail license are independently registered and current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    businessRegistrationNumber: reqStr(),
    tobaccoRetailLicenseNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
