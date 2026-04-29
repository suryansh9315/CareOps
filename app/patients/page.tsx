import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { PatientFilters } from "@/components/patients/patient-filters";
import { PatientResults } from "@/components/patients/patient-results";
import { SectionHeader } from "@/components/ui/section-header";

export default function PatientsPage() {
  return (
    <AuthGuard>
      <AppShell title="Patients">
        <div className="space-y-6">
          <SectionHeader title="Patient Management" description="Search, filter, and prioritize care work across monitored patients." />
          <PatientFilters />
          <PatientResults />
        </div>
      </AppShell>
    </AuthGuard>
  );
}
