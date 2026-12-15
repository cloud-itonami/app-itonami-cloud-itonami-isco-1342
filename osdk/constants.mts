export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1342" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.healthservicesmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1342" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Health Services Manager Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 1342 (Health Services Managers) covering service-unit registration, patient intake, operational proposals, and governor-decided approvals within a langgraph state pipelin" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/health-services-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceUnit": "unitId",
  "PatientIntakeRecord": "intakeId",
  "OperationalProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "AdvisorAssessment": "assessmentId"
} as const;
export const ACTION_BINDINGS = {
  "register-service-unit": {
    "objectType": "ServiceUnit",
    "primaryKey": "unitId"
  },
  "submit-patient-intake": {
    "objectType": "PatientIntakeRecord",
    "primaryKey": "intakeId"
  },
  "propose-operation": {
    "objectType": "OperationalProposal",
    "primaryKey": "proposalId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "complete-advisor-assessment": {
    "objectType": "AdvisorAssessment",
    "primaryKey": "assessmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
