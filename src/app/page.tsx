import patientData from '@/data/patient.json';
import type { FHIRPatient } from '@/types/fhir';

const patient = patientData as FHIRPatient;

// Helper: extract full name from FHIR HumanName array
function getFullName(patient: FHIRPatient): string {
  const official = patient.name?.find((n) => n.use === 'official') ?? patient.name?.[0];
  if (!official) return 'Unknown';
  const given = official.given?.join(' ') ?? '';
  const family = official.family ?? '';
  return `${given} ${family}`.trim();
}

// Helper: format birthdate
function formatDate(dateStr?: string): string {
  if (!dateStr) return 'Unknown';
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// Helper: get NHS number
function getNHSNumber(patient: FHIRPatient): string {
  return patient.identifier?.find((id) => id.system?.includes('nhs-number'))?.value ?? 'N/A';
}

export default function HomePage() {
  const fullName = getFullName(patient);
  const email = patient.telecom?.find((t) => t.system === 'email')?.value;
  const phone = patient.telecom?.find((t) => t.system === 'phone')?.value;
  const address = patient.address?.[0];

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <span className="text-xs font-mono bg-blue-100 text-blue-700 px-2 py-1 rounded">
            FHIR R4 · Patient/{patient.id}
          </span>
          <h1 className="text-3xl font-bold text-slate-900 mt-3">
            FHIR Explorer
          </h1>
          <p className="text-slate-500 mt-1">
            Rendering a sample FHIR Patient resource
          </p>
        </div>

        {/* Patient Name — the one required field */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1">
            Patient Name <span className="text-blue-500">· patient.name[0]</span>
          </p>
          <p className="text-4xl font-bold text-slate-900">{fullName}</p>
        </div>

        {/* Other fields */}
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {[
            { label: 'NHS Number', path: 'identifier[nhs-number].value', value: getNHSNumber(patient) },
            { label: 'Gender', path: 'patient.gender', value: patient.gender },
            { label: 'Date of Birth', path: 'patient.birthDate', value: formatDate(patient.birthDate) },
            { label: 'Phone', path: 'telecom[phone].value', value: phone ?? 'N/A' },
            { label: 'Email', path: 'telecom[email].value', value: email ?? 'N/A' },
            { label: 'Address', path: 'address[0]', value: address ? `${address.line?.join(', ')}, ${address.city}, ${address.postalCode}` : 'N/A' },
            { label: 'GP', path: 'generalPractitioner[0].display', value: patient.generalPractitioner?.[0]?.display ?? 'N/A' },
            { label: 'Managing Organisation', path: 'managingOrganization.display', value: patient.managingOrganization?.display ?? 'N/A' },
          ].map((row) => (
            <div key={row.label} className="flex items-start justify-between px-6 py-4">
              <div>
                <p className="text-sm font-medium text-slate-700">{row.label}</p>
                <p className="text-xs font-mono text-slate-400 mt-0.5">{row.path}</p>
              </div>
              <p className="text-sm text-slate-900 text-right max-w-xs">{row.value}</p>
            </div>
          ))}
        </div>

        {/* Raw JSON */}
        <details className="bg-white rounded-2xl border border-slate-200">
          <summary className="px-6 py-4 text-sm font-medium text-slate-600 cursor-pointer hover:text-slate-900">
            View raw FHIR JSON
          </summary>
          <pre className="px-6 pb-6 text-xs text-slate-600 overflow-x-auto">
            {JSON.stringify(patient, null, 2)}
          </pre>
        </details>

        {/* Footer note */}
        <p className="text-xs text-center text-slate-400">
          Sample data only · Built by Shahroze Bilal ·{' '}
          <a href="https://hl7.org/fhir/R4/patient.html" target="_blank" rel="noopener noreferrer" className="underline">
            FHIR R4 Patient spec
          </a>
        </p>
      </div>
    </main>
  );
}
