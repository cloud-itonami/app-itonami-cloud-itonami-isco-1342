import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceUnit } from './ServiceUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PatientIntakeRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'isWellFormed'
    | 'patientRef'
    | 'submittedAt'
    | 'symptomSummary'
    | 'unitId'
    | 'updatedAt'
    | 'urgencyLevel'
    | 'validationDigest';

  export interface Links {
    readonly receivingUnit: $SingleLinkAccessor<ServiceUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsWellFormed'
     */
    readonly isWellFormed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatientRef'
     */
    readonly patientRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SymptomSummary'
     */
    readonly symptomSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitId'
     */
    readonly unitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UrgencyLevel'
     */
    readonly urgencyLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PatientIntakeRecord, PatientIntakeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatientIntakeRecord.Props = keyof PatientIntakeRecord.Props,
  > = $Osdk.Instance<PatientIntakeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PatientIntakeRecord.Props = keyof PatientIntakeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PatientIntakeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PatientIntakeRecord';
  primaryKeyApiName: 'intakeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PatientIntakeRecord.ObjectSet;
    props: PatientIntakeRecord.Props;
    linksType: PatientIntakeRecord.Links;
    strictProps: PatientIntakeRecord.StrictProps;
    requiredProps: 'intakeId';
    apiName: 'PatientIntakeRecord';
    description: 'A well-formed patient intake record submitted to a health service unit for evaluation.';
    displayName: 'Patient Intake Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      receivingUnit: $ObjectMetadata.Link<ServiceUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'intakeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsWellFormed'
       */
      isWellFormed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatientRef'
       */
      patientRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SymptomSummary'
       */
      symptomSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitId'
       */
      unitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UrgencyLevel'
       */
      urgencyLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PatientIntakeRecord';
    status: 'ACTIVE';
    titleProperty: 'intakeId';
    type: 'object';
    visibility: undefined;
  };
}

export const PatientIntakeRecord = {
  type: 'object',
  apiName: 'PatientIntakeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'intakeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PatientIntakeRecord',
  },
} satisfies PatientIntakeRecord & { internalDoNotUseMetadata: { rid: string } } as PatientIntakeRecord;
