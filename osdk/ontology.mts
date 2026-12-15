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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1342 under ADR-2608130100 and ADR-0093.",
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

export const objServiceUnit = defineObject({
  apiName: "ServiceUnit",
  displayName: "Registered Health Service Unit",
  pluralDisplayName: "Registered Health Service Units",
  description: "A registered community health service unit that may receive operational proposals and bind to governor decisions.",
  primaryKeyPropertyApiName: "unitId",
  titlePropertyApiName: "unitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    unitId: str(),
    unitName: str(),
    regionCode: str(),
    capacity: int(),
    isActive: bool(),
    registeredAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatientIntakeRecord = defineObject({
  apiName: "PatientIntakeRecord",
  displayName: "Patient Intake Record",
  pluralDisplayName: "Patient Intake Records",
  description: "A well-formed patient intake record submitted to a health service unit for evaluation.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    patientRef: str(),
    symptomSummary: str(),
    urgencyLevel: int(),
    submittedAt: ts(),
    isWellFormed: bool(),
    unitId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationalProposal = defineObject({
  apiName: "OperationalProposal",
  displayName: "Operational Proposal",
  pluralDisplayName: "Operational Proposals",
  description: "A proposal for a health service operation that must pass through the governor decision pipeline.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    operationCode: str(),
    targetUnitId: str(),
    proposedBy: str(),
    estimatedCost: dbl(),
    decisionId: str(),
    assessmentId: str(),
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
  description: "The decision record produced by the governor after composing well-formedness, arithmetic, and interval invariants.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    proposalId: str(),
    outcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable ledger entry recording a state transition in the langgraph pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    pipelinePhase: str(),
    actorId: str(),
    relatedEntityId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorAssessment = defineObject({
  apiName: "AdvisorAssessment",
  displayName: "Advisor Assessment",
  pluralDisplayName: "Advisor Assessments",
  description: "An assessment produced by the advisor actor evaluating a proposal against clinical and operational criteria.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    proposalId: str(),
    clinicalScore: dbl(),
    operationalScore: dbl(),
    recommendation: str(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitReceivesIntake = defineLink({
  apiName: "unitReceivesIntake",
  one: {
    object: objServiceUnit,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientIntakeRecord,
    metadata: {
      apiName: "receivingUnit",
      displayName: "receivingUnit",
      pluralDisplayName: "receivingUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const linkProposalTargetsUnit = defineLink({
  apiName: "proposalTargetsUnit",
  one: {
    object: objOperationalProposal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceUnit,
    metadata: {
      apiName: "targetUnit",
      displayName: "targetUnit",
      pluralDisplayName: "targetUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkDecisionResolvesProposal = defineLink({
  apiName: "decisionResolvesProposal",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalProposal,
    metadata: {
      apiName: "resolvedProposal",
      displayName: "resolvedProposal",
      pluralDisplayName: "resolvedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAssessmentEvaluatesProposal = defineLink({
  apiName: "assessmentEvaluatesProposal",
  one: {
    object: objAdvisorAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalProposal,
    metadata: {
      apiName: "evaluatedProposal",
      displayName: "evaluatedProposal",
      pluralDisplayName: "evaluatedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "recordedDecision",
      displayName: "recordedDecision",
      pluralDisplayName: "recordedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterServiceUnit = defineCreateObjectAction({
  objectType: objServiceUnit,
  apiName: "register-service-unit",
  displayName: "Register Service Unit",
  description: "Registers a new health service unit into the ontology with capacity and region metadata.",
  status: "active",
  parameterConfiguration: {
    unitId: reqStr(),
    unitName: reqStr(),
    regionCode: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPatientIntake = defineCreateObjectAction({
  objectType: objPatientIntakeRecord,
  apiName: "submit-patient-intake",
  displayName: "Submit Patient Intake",
  description: "Submits a new patient intake record for triage and well-formedness validation.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    patientRef: reqStr(),
    symptomSummary: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeOperation = defineCreateObjectAction({
  objectType: objOperationalProposal,
  apiName: "propose-operation",
  displayName: "Propose Operation",
  description: "Creates an operational proposal from the closed vocabulary for governor review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    operationCode: reqStr(),
    targetUnitId: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Produces a governor decision by composing well-formedness, arithmetic, and interval invariants.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    proposalId: reqStr(),
    outcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger for a pipeline state transition.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    pipelinePhase: reqStr(),
    actorId: reqStr(),
    relatedEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteAdvisorAssessment = defineCreateObjectAction({
  objectType: objAdvisorAssessment,
  apiName: "complete-advisor-assessment",
  displayName: "Complete Advisor Assessment",
  description: "Finalizes an advisor assessment with clinical and operational scoring.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    proposalId: reqStr(),
    clinicalScore: reqDbl(),
    operationalScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
