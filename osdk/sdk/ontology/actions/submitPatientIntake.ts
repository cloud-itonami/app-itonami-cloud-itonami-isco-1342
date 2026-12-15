import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPatientIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWellFormed: {
      displayName: 'IsWellFormed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    patientRef: {
      displayName: 'PatientRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    symptomSummary: {
      displayName: 'SymptomSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitId: {
      displayName: 'UnitId';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a new patient intake record for triage and well-formedness validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly isWellFormed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly patientRef: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly symptomSummary: ActionParam.PrimitiveType<'string'>;

    readonly unitId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new patient intake record for triage and well-formedness validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPatientIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPatientIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new patient intake record for triage and well-formedness validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"boolean">} [isWellFormed]
 * @param {ActionParam.PrimitiveType<"string">} patientRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} symptomSummary
 * @param {ActionParam.PrimitiveType<"string">} [unitId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPatientIntake extends ActionDefinition<submitPatientIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPatientIntake';
    description: 'Submits a new patient intake record for triage and well-formedness validation.';
    displayName: 'Submit Patient Intake';
    modifiedEntities: {
      PatientIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPatientIntake.ParamsDefinition;
    rid: 'ri.action.submit-patient-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-patient-intake';

    signatures: submitPatientIntake.Signatures;
  };
  apiName: 'submitPatientIntake';
  type: 'action';
  unsanitizedApiName: 'submit-patient-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPatientIntake: submitPatientIntake = {
  apiName: 'submitPatientIntake',
  type: 'action',
  unsanitizedApiName: 'submit-patient-intake',
  osdkMetadata: $osdkMetadata,
};
