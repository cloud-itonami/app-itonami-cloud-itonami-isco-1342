import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeAdvisorAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clinicalScore: {
      displayName: 'ClinicalScore';
      multiplicity: false;
      nullable: false;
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
    operationalScore: {
      displayName: 'OperationalScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: true;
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
   * Finalizes an advisor assessment with clinical and operational scoring.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly clinicalScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationalScore: ActionParam.PrimitiveType<'double'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly recommendation?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes an advisor assessment with clinical and operational scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeAdvisorAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeAdvisorAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes an advisor assessment with clinical and operational scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"double">} clinicalScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} operationalScore
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [recommendation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeAdvisorAssessment extends ActionDefinition<completeAdvisorAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeAdvisorAssessment';
    description: 'Finalizes an advisor assessment with clinical and operational scoring.';
    displayName: 'Complete Advisor Assessment';
    modifiedEntities: {
      AdvisorAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: completeAdvisorAssessment.ParamsDefinition;
    rid: 'ri.action.complete-advisor-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-advisor-assessment';

    signatures: completeAdvisorAssessment.Signatures;
  };
  apiName: 'completeAdvisorAssessment';
  type: 'action';
  unsanitizedApiName: 'complete-advisor-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeAdvisorAssessment: completeAdvisorAssessment = {
  apiName: 'completeAdvisorAssessment',
  type: 'action',
  unsanitizedApiName: 'complete-advisor-assessment',
  osdkMetadata: $osdkMetadata,
};
