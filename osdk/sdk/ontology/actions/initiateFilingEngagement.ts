import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFilingEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidderCountryCode: {
      displayName: 'BidderCountryCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bidderLegalForm: {
      displayName: 'BidderLegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementType: {
      displayName: 'EngagementType';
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
    isGovernorApproved: {
      displayName: 'IsGovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Open a new market-entry or procurement filing engagement at phase 0, triggering the StateGraph.
   */
  export interface Params {
    readonly bidderCountryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly bidderLegalForm: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementType: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new market-entry or procurement filing engagement at phase 0, triggering the StateGraph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFilingEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFilingEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new market-entry or procurement filing engagement at phase 0, triggering the StateGraph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bidderCountryCode]
 * @param {ActionParam.PrimitiveType<"string">} bidderLegalForm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engagementType
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFilingEngagement extends ActionDefinition<initiateFilingEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFilingEngagement';
    description: 'Open a new market-entry or procurement filing engagement at phase 0, triggering the StateGraph.';
    displayName: 'Initiate Filing Engagement';
    modifiedEntities: {
      FilingEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFilingEngagement.ParamsDefinition;
    rid: 'ri.action.initiate-filing-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-filing-engagement';

    signatures: initiateFilingEngagement.Signatures;
  };
  apiName: 'initiateFilingEngagement';
  type: 'action';
  unsanitizedApiName: 'initiate-filing-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFilingEngagement: initiateFilingEngagement = {
  apiName: 'initiateFilingEngagement',
  type: 'action',
  unsanitizedApiName: 'initiate-filing-engagement',
  osdkMetadata: $osdkMetadata,
};
