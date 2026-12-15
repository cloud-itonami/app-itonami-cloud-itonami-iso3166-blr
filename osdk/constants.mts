export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-blr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.blrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Blr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Belarus Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Republic of Belarus public-sector market-entry and procurement compliance actor, covering regulatory authority, e-procurement platforms, filing engagements, jurisdiction asse" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/blr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryAuthority": "entityId",
  "EprocurementPlatform": "entityId",
  "FilingEngagement": "entityId",
  "JurisdictionAssessment": "entityId",
  "AuditLedgerEntry": "entityId",
  "RolloutPhaseGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-authority": {
    "objectType": "RegulatoryAuthority",
    "primaryKey": "entityId"
  },
  "designate-e-procurement-platform": {
    "objectType": "EprocurementPlatform",
    "primaryKey": "entityId"
  },
  "initiate-filing-engagement": {
    "objectType": "FilingEngagement",
    "primaryKey": "entityId"
  },
  "advance-rollout-phase": {
    "objectType": "RolloutPhaseGate",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "record-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
