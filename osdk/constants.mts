export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-esp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166espmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Esp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Spain Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Spain's public-sector market-entry, statute compliance, and regional-culture catalog under ISO 3166 ESP jurisdiction." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-esp-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceObligation": "entityId",
  "MarketEntryActor": "entityId",
  "StatuteProvision": "entityId",
  "RegionalCultureItem": "entityId",
  "GovernancePhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-actor": {
    "objectType": "MarketEntryActor",
    "primaryKey": "entityId"
  },
  "verify-nif-number": {
    "objectType": "MarketEntryActor",
    "primaryKey": "entityId"
  },
  "advance-governance-phase": {
    "objectType": "GovernancePhase",
    "primaryKey": "entityId"
  },
  "ingest-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "entityId"
  },
  "catalog-regional-culture-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
