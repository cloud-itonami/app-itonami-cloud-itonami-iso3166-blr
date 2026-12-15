import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceRolloutPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activatedAt: {
      displayName: 'ActivatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    enabledOperations: {
      displayName: 'EnabledOperations';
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
    isCurrentPhase: {
      displayName: 'IsCurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseNumber: {
      displayName: 'PhaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Transition the system to the next rollout phase (0→1→2→3), enabling additional governed operations.
   */
  export interface Params {
    readonly activatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enabledOperations: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentPhase?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the system to the next rollout phase (0→1→2→3), enabling additional governed operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceRolloutPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceRolloutPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the system to the next rollout phase (0→1→2→3), enabling additional governed operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} activatedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enabledOperations
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentPhase]
 * @param {ActionParam.PrimitiveType<"integer">} phaseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceRolloutPhase extends ActionDefinition<advanceRolloutPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceRolloutPhase';
    description: 'Transition the system to the next rollout phase (0→1→2→3), enabling additional governed operations.';
    displayName: 'Advance Rollout Phase';
    modifiedEntities: {
      RolloutPhaseGate: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceRolloutPhase.ParamsDefinition;
    rid: 'ri.action.advance-rollout-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-rollout-phase';

    signatures: advanceRolloutPhase.Signatures;
  };
  apiName: 'advanceRolloutPhase';
  type: 'action';
  unsanitizedApiName: 'advance-rollout-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceRolloutPhase: advanceRolloutPhase = {
  apiName: 'advanceRolloutPhase',
  type: 'action',
  unsanitizedApiName: 'advance-rollout-phase',
  osdkMetadata: $osdkMetadata,
};
