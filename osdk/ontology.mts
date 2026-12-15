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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-blr under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryAuthority = defineObject({
  apiName: "RegulatoryAuthority",
  displayName: "Regulatory Authority",
  pluralDisplayName: "Regulatory Authoritys",
  description: "A Belarusian state body with statutory market-entry or antimonopoly powers under Law № 419-З (as amended by № 354-З).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officialNameRu: str(),
    officialNameBe: str(),
    statutoryBasis: str(),
    establishedYear: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEprocurementPlatform = defineObject({
  apiName: "EprocurementPlatform",
  displayName: "E-Procurement Platform",
  pluralDisplayName: "E-Procurement Platforms",
  description: "A separately-authorized electronic procurement platform operator designated by the Council of Ministers under Law № 419-З Art. 9.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformNameRu: str(),
    operatorEntityRu: str(),
    designationDate: ts(),
    acceptsForeignBidders: bool(),
    apiEndpoint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingEngagement = defineObject({
  apiName: "FilingEngagement",
  displayName: "Filing Engagement",
  pluralDisplayName: "Filing Engagements",
  description: "A single market-entry or procurement filing lifecycle managed through the langgraph-clj StateGraph, from intake through submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementType: str(),
    currentPhase: int(),
    bidderLegalForm: str(),
    bidderCountryCode: str(),
    submittedAt: ts(),
    isGovernorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "An assessment record produced by the MarketEntry-LLM :advise node, evaluating whether a foreign bidder is eligible under Belarusian procurement law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessedCountryCode: str(),
    eligibilityDetermination: str(),
    applicableStatutes: str(),
    confidenceScore: dbl(),
    assessedAt: ts(),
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
  description: "An immutable, append-only record in the DatomicStore audit ledger capturing a governed operation transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationName: str(),
    governorCheckResults: str(),
    ledgerSequence: int(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhaseGate = defineObject({
  apiName: "RolloutPhaseGate",
  displayName: "Rollout Phase Gate",
  pluralDisplayName: "Rollout Phase Gates",
  description: "A configuration record defining the 0-to-3 rollout phase gate that controls which governed operations are active.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    enabledOperations: str(),
    activatedAt: ts(),
    isCurrentPhase: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAuthorityOverseesPlatform = defineLink({
  apiName: "authorityOverseesPlatform",
  one: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "overseenPlatforms",
      displayName: "overseenPlatforms",
      pluralDisplayName: "overseenPlatforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEprocurementPlatform,
    metadata: {
      apiName: "overseeingAuthority",
      displayName: "overseeingAuthority",
      pluralDisplayName: "overseeingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementSubmittedToPlatform = defineLink({
  apiName: "engagementSubmittedToPlatform",
  one: {
    object: objFilingEngagement,
    metadata: {
      apiName: "submissions",
      displayName: "submissions",
      pluralDisplayName: "submissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEprocurementPlatform,
    metadata: {
      apiName: "receivingPlatform",
      displayName: "receivingPlatform",
      pluralDisplayName: "receivingPlatform",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasAssessment = defineLink({
  apiName: "engagementHasAssessment",
  one: {
    object: objFilingEngagement,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "parentEngagement",
      displayName: "parentEngagement",
      pluralDisplayName: "parentEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementLedgerTrail = defineLink({
  apiName: "engagementLedgerTrail",
  one: {
    object: objFilingEngagement,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceEngagement",
      displayName: "sourceEngagement",
      pluralDisplayName: "sourceEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementGatedByPhase = defineLink({
  apiName: "engagementGatedByPhase",
  one: {
    object: objFilingEngagement,
    metadata: {
      apiName: "gatedEngagements",
      displayName: "gatedEngagements",
      pluralDisplayName: "gatedEngagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhaseGate,
    metadata: {
      apiName: "activePhaseGate",
      displayName: "activePhaseGate",
      pluralDisplayName: "activePhaseGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRegulatoryAuthority = defineCreateObjectAction({
  objectType: objRegulatoryAuthority,
  apiName: "register-regulatory-authority",
  displayName: "Register Regulatory Authority",
  description: "Create or update a regulatory authority record with its statutory basis and active status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialNameRu: reqStr(),
    officialNameBe: reqStr(),
    statutoryBasis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDesignateEProcurementPlatform = defineCreateObjectAction({
  objectType: objEprocurementPlatform,
  apiName: "designate-e-procurement-platform",
  displayName: "Designate E-Procurement Platform",
  description: "Register a new e-procurement platform operator designated by the Council of Ministers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformNameRu: reqStr(),
    operatorEntityRu: reqStr(),
    designationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateFilingEngagement = defineCreateObjectAction({
  objectType: objFilingEngagement,
  apiName: "initiate-filing-engagement",
  displayName: "Initiate Filing Engagement",
  description: "Open a new market-entry or procurement filing engagement at phase 0, triggering the StateGraph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementType: reqStr(),
    currentPhase: reqInt(),
    bidderLegalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhaseGate,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Transition the system to the next rollout phase (0→1→2→3), enabling additional governed operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    enabledOperations: reqStr(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the DatomicStore audit ledger recording a governor-checked operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationName: reqStr(),
    governorCheckResults: reqStr(),
    ledgerSequence: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "record-jurisdiction-assessment",
  displayName: "Record Jurisdiction Assessment",
  description: "Store the MarketEntry-LLM :advise node output as a jurisdiction assessment linked to an engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessedCountryCode: reqStr(),
    eligibilityDetermination: reqStr(),
    applicableStatutes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
