import { AlertTriangle, CalendarCheck, ShieldAlert, UsersRound } from "lucide-react";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { DashboardTrendChart } from "@/components/charts/operations-charts";
import { alerts } from "@/data/alerts";
import { appointments } from "@/data/appointments";
import { patients } from "@/data/patients";
import { SimulateAlertButton } from "@/components/notifications/simulate-alert-button";

export default function DashboardPage() {
  const highRisk = patients.filter((patient) => patient.risk === "high").length;
  const todayAppointments = appointments.filter((appointment) => appointment.date.startsWith("2026-04-29")).length;
  const openAlerts = alerts.filter((alert) => !alert.resolved).length;

  return (
    <AuthGuard>
      <AppShell title="Dashboard">
        <div className="space-y-6">
          <SectionHeader
            title="Operations Overview"
            description="A focused view of patients, risk, and care work that needs attention today."
            action={<SimulateAlertButton />}
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard label="Active Patients" value={patients.length.toLocaleString()} helper="Across monitored programs" icon={<UsersRound className="h-5 w-5" />} />
            <KpiCard label="High-Risk Patients" value={String(highRisk)} helper="Need active review" icon={<ShieldAlert className="h-5 w-5" />} />
            <KpiCard label="Today's Appointments" value={String(todayAppointments)} helper="Scheduled care touchpoints" icon={<CalendarCheck className="h-5 w-5" />} />
            <KpiCard label="Open Alerts" value={String(openAlerts)} helper="Unresolved care tasks" icon={<AlertTriangle className="h-5 w-5" />} />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.35fr_0.9fr]">
            <Card>
              <CardHeader>
                <CardTitle>Patient and Alert Trend</CardTitle>
                <p className="mt-1 text-sm text-slate-500">Monthly operational volume for active alerts and high-risk patients.</p>
              </CardHeader>
              <CardContent className="h-80">
                <DashboardTrendChart />
              </CardContent>
            </Card>
            <AlertsPanel />
          </div>

          <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                <Button variant="secondary">Add Patient</Button>
                <Button variant="secondary">Send Reminder</Button>
                <Button variant="secondary">Review Alerts</Button>
              </CardContent>
            </Card>
            <ActivityFeed />
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
