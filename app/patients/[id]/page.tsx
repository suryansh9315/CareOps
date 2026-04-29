import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, HeartPulse, ShieldCheck } from "lucide-react";
import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { Badge, riskTone } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { activities } from "@/data/activities";
import { patients } from "@/data/patients";

export default async function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const patient = patients.find((item) => item.id === id);

  if (!patient) notFound();

  const patientActivities = activities.filter((activity) => activity.patientId === patient.id);

  return (
    <AuthGuard>
      <AppShell title="Patient Profile">
        <div className="space-y-6">
          <Link href="/patients" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950">
            <ArrowLeft className="h-4 w-4" />
            Back to patients
          </Link>

          <Card>
            <CardContent className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{patient.name}</h2>
                  <Badge tone={riskTone(patient.risk)}>{patient.risk} risk</Badge>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  {patient.age} years / {patient.gender} / {patient.mrn}
                </p>
                <p className="mt-4 text-sm text-slate-700">
                  Assigned to <span className="font-medium text-slate-950">{patient.assignedDoctor}</span> with {patient.careManager}.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 md:min-w-72">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Upcoming appointment</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{patient.upcomingAppointment.date}</p>
                <p className="mt-1 text-sm text-slate-500">{patient.upcomingAppointment.type} / {patient.upcomingAppointment.location}</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <HeartPulse className="h-5 w-5 text-accent-600" />
                  <p className="text-sm font-medium text-slate-500">Latest vitals</p>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-slate-500">BP</dt><dd className="font-semibold text-slate-950">{patient.latestVitals.bloodPressure}</dd></div>
                  <div><dt className="text-slate-500">HR</dt><dd className="font-semibold text-slate-950">{patient.latestVitals.heartRate} bpm</dd></div>
                  <div><dt className="text-slate-500">Glucose</dt><dd className="font-semibold text-slate-950">{patient.latestVitals.glucose}</dd></div>
                  <div><dt className="text-slate-500">O2</dt><dd className="font-semibold text-slate-950">{patient.latestVitals.oxygen}%</dd></div>
                </dl>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-accent-600" />
                  <p className="text-sm font-medium text-slate-500">Program status</p>
                </div>
                <p className="mt-4 text-sm font-semibold text-slate-950">{patient.program}</p>
                <p className="mt-2 text-sm text-slate-500">{patient.insurance}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent-600" />
                  <p className="text-sm font-medium text-slate-500">Care status</p>
                </div>
                <p className="mt-4 text-sm font-semibold capitalize text-slate-950">{patient.status}</p>
                <p className="mt-2 text-sm text-slate-500">Last activity: {new Date(patient.lastActivity).toLocaleDateString()}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>Conditions</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">{patient.conditions.map((item) => <Badge key={item}>{item}</Badge>)}</CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Medications</CardTitle></CardHeader>
                <CardContent className="space-y-2">{patient.medications.map((item) => <p className="text-sm text-slate-700" key={item}>{item}</p>)}</CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Allergies</CardTitle></CardHeader>
                <CardContent className="space-y-2">{patient.allergies.map((item) => <p className="text-sm text-slate-700" key={item}>{item}</p>)}</CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader><CardTitle>Timeline</CardTitle></CardHeader>
              <CardContent>
                {patientActivities.length ? (
                  <div className="space-y-5">
                    {patientActivities.map((activity) => (
                      <div key={activity.id} className="border-l border-slate-200 pl-4">
                        <p className="text-sm font-semibold text-slate-950">{activity.title}</p>
                        <p className="mt-1 text-sm leading-5 text-slate-500">{activity.detail}</p>
                        <p className="mt-2 text-xs text-slate-400">{activity.actor}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">No timeline events recorded for this patient.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
