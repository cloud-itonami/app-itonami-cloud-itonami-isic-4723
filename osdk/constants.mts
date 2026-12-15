export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4723" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-472-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tobaccoretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4723" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tobacco Retail Store Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for specialized tobacco retail store coordination, compliance governance, and supply-chain operations under ISIC Rev.4 class 4723." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tobacco-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailStore": "entityId",
  "SalesRecord": "entityId",
  "StaffingOperation": "entityId",
  "SupplyOrder": "entityId",
  "ComplianceConcern": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sales-record": {
    "objectType": "SalesRecord",
    "primaryKey": "entityId"
  },
  "schedule-staffing-operation": {
    "objectType": "StaffingOperation",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-compliance-concern": {
    "objectType": "ComplianceConcern",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "verify-store-credentials": {
    "objectType": "RetailStore",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
