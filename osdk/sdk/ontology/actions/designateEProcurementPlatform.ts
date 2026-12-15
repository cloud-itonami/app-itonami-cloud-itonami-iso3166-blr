import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace designateEProcurementPlatform {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptsForeignBidders: {
      displayName: 'AcceptsForeignBidders';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    apiEndpoint: {
      displayName: 'ApiEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designationDate: {
      displayName: 'DesignationDate';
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
    operatorEntityRu: {
      displayName: 'OperatorEntityRu';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    platformNameRu: {
      displayName: 'PlatformNameRu';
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
   * Register a new e-procurement platform operator designated by the Council of Ministers.
   */
  export interface Params {
    readonly acceptsForeignBidders?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly apiEndpoint?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorEntityRu: ActionParam.PrimitiveType<'string'>;

    readonly platformNameRu: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new e-procurement platform operator designated by the Council of Ministers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: designateEProcurementPlatform.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<designateEProcurementPlatform.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new e-procurement platform operator designated by the Council of Ministers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acceptsForeignBidders]
 * @param {ActionParam.PrimitiveType<"string">} [apiEndpoint]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} designationDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorEntityRu
 * @param {ActionParam.PrimitiveType<"string">} platformNameRu
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface designateEProcurementPlatform extends ActionDefinition<designateEProcurementPlatform.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'designateEProcurementPlatform';
    description: 'Register a new e-procurement platform operator designated by the Council of Ministers.';
    displayName: 'Designate E-Procurement Platform';
    modifiedEntities: {
      EprocurementPlatform: {
        created: true;
        modified: false;
      };
    };
    parameters: designateEProcurementPlatform.ParamsDefinition;
    rid: 'ri.action.designate-e-procurement-platform';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'designate-e-procurement-platform';

    signatures: designateEProcurementPlatform.Signatures;
  };
  apiName: 'designateEProcurementPlatform';
  type: 'action';
  unsanitizedApiName: 'designate-e-procurement-platform';
  osdkMetadata: typeof $osdkMetadata;
}

export const designateEProcurementPlatform: designateEProcurementPlatform = {
  apiName: 'designateEProcurementPlatform',
  type: 'action',
  unsanitizedApiName: 'designate-e-procurement-platform',
  osdkMetadata: $osdkMetadata,
};
