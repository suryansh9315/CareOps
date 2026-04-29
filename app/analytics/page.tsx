import { AnalyticsFilters } from "@/components/charts/analytics-filters";
import { AnalyticsCharts } from "@/components/charts/operations-charts";
import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { SectionHeader } from "@/components/ui/section-header";

export default function AnalyticsPage() {
  return (
    <AuthGuard>
      <AppShell title="Analytics">
        <div className="space-y-6">
          <SectionHeader title="Healthcare Operations Analytics" description="Risk, adherence, appointments, alerts, and clinician capacity in one reviewed surface." />
          <AnalyticsFilters />
          <AnalyticsCharts />
        </div>
      </AppShell>
    </AuthGuard>
  );
}
