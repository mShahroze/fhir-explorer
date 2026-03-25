// FHIR R4 Patient Resource — simplified type definitions
// Full spec: https://hl7.org/fhir/R4/patient.html

export interface FHIRHumanName {
  use?: 'usual' | 'official' | 'temp' | 'nickname' | 'anonymous' | 'old' | 'maiden';
  family?: string;
  given?: string[];
}

export interface FHIRIdentifier {
  use?: string;
  system?: string;
  value?: string;
}

export interface FHIRContactPoint {
  system?: 'phone' | 'fax' | 'email' | 'pager' | 'url' | 'sms' | 'other';
  value?: string;
  use?: 'home' | 'work' | 'temp' | 'old' | 'mobile';
}

export interface FHIRAddress {
  use?: 'home' | 'work' | 'temp' | 'old' | 'billing';
  line?: string[];
  city?: string;
  postalCode?: string;
  country?: string;
}

export interface FHIRPatient {
  resourceType: 'Patient';
  id?: string;
  active?: boolean;
  name?: FHIRHumanName[];
  telecom?: FHIRContactPoint[];
  gender?: 'male' | 'female' | 'other' | 'unknown';
  birthDate?: string;
  address?: FHIRAddress[];
  identifier?: FHIRIdentifier[];
  generalPractitioner?: { reference?: string; display?: string }[];
  managingOrganization?: { reference?: string; display?: string };
}
