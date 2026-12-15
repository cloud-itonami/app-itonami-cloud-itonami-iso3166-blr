import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordJurisdictionAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableStatutes: {
      displayName: 'ApplicableStatutes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessedCountryCode: {
      displayName: 'AssessedCountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    eligibilityDetermination: {
      displayName: 'EligibilityDetermination';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Store the MarketEntry-LLM :advise node output as a jurisdiction assessment linked to an engagement.
   */
  export interface Params {
    readonly applicableStatutes: ActionParam.PrimitiveType<'string'>;

    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessedCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityDetermination: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Store the MarketEntry-LLM :advise node output as a jurisdiction assessment linked to an engagement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordJurisdictionAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordJurisdictionAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Store the MarketEntry-LLM :advise node output as a jurisdiction assessment linked to an engagement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableStatutes
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessedCountryCode
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityDetermination
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordJurisdictionAssessment extends ActionDefinition<recordJurisdictionAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordJurisdictionAssessment';
    description: 'Store the MarketEntry-LLM :advise node output as a jurisdiction assessment linked to an engagement.';
    displayName: 'Record Jurisdiction Assessment';
    modifiedEntities: {
      JurisdictionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: recordJurisdictionAssessment.ParamsDefinition;
    rid: 'ri.action.record-jurisdiction-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-jurisdiction-assessment';

    signatures: recordJurisdictionAssessment.Signatures;
  };
  apiName: 'recordJurisdictionAssessment';
  type: 'action';
  unsanitizedApiName: 'record-jurisdiction-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordJurisdictionAssessment: recordJurisdictionAssessment = {
  apiName: 'recordJurisdictionAssessment',
  type: 'action',
  unsanitizedApiName: 'record-jurisdiction-assessment',
  osdkMetadata: $osdkMetadata,
};
