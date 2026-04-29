"use client";

import Link from "next/link";
import { Badge, riskTone } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { patients } from "@/data/patients";
import { usePatientStore } from "@/store/patient-store";
import type { Patient, RiskLevel } from "@/types";

const riskRank: Record<RiskLevel, number> = { high: 3, medium: 2, low: 1 };

function filteredPatients() {
  const { search, risk, status, doctor, sort } = usePatientStore.getState();
  const normalized = search.trim().toLowerCase();

  return patients
    .filter((patient) => {
      const matchesSearch = !normalized || patient.name.toLowerCase().includes(normalized) || patient.mrn.toLowerCase().includes(normalized) || patient.id.toLowerCase().includes(normalized);
      return matchesSearch && (risk === "all" || patient.risk === risk) && (status === "all" || patient.status === status) && (doctor === "all" || patient.assignedDoctor === doctor);
    })
    .sort((a, b) => {
      if (sort === "risk") return riskRank[b.risk] - riskRank[a.risk];
      if (sort === "appointment") return new Date(a.upcomingAppointment.date).getTime() - new Date(b.upcomingAppointment.date).getTime();
      return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
    });
}

function PatientCard({ patient }: { patient: Patient }) {
  return (
    <Link href={`/patients/${patient.id}`} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft transition hover:border-slate-300 hover:bg-slate-50">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-slate-950">{patient.name}</p>
          <p className="mt-1 text-sm text-slate-500">{patient.mrn}</p>
        </div>
        <Badge tone={riskTone(patient.risk)}>{patient.risk}</Badge>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Age / gender</dt>
          <dd className="mt-1 font-medium text-slate-950">{patient.age} / {patient.gender}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Status</dt>
          <dd className="mt-1 font-medium capitalize text-slate-950">{patient.status}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">Assigned doctor</dt>
          <dd className="mt-1 font-medium text-slate-950">{patient.assignedDoctor}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">Upcoming appointment</dt>
          <dd className="mt-1 font-medium text-slate-950">{patient.upcomingAppointment.date}</dd>
        </div>
      </dl>
    </Link>
  );
}

export function PatientResults() {
  const view = usePatientStore((state) => state.view);
  usePatientStore((state) => state.search);
  usePatientStore((state) => state.risk);
  usePatientStore((state) => state.status);
  usePatientStore((state) => state.doctor);
  usePatientStore((state) => state.sort);
  const result = filteredPatients();

  if (!result.length) {
    return <EmptyState title="No patients found" description="Adjust the search or filters to find a matching patient record." />;
  }

  if (view === "grid") {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {result.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="hidden grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500 md:grid">
        <span>Patient</span>
        <span>Risk</span>
        <span>Status</span>
        <span>Doctor</span>
        <span>Next appointment</span>
      </div>
      {result.map((patient) => (
        <Link key={patient.id} href={`/patients/${patient.id}`} className="grid gap-3 border-b border-slate-100 px-5 py-4 text-sm last:border-0 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] md:items-center md:gap-4">
          <span>
            <span className="block font-semibold text-slate-950">{patient.name}</span>
            <span className="block text-slate-500">{patient.mrn}</span>
          </span>
          <span><Badge tone={riskTone(patient.risk)}>{patient.risk}</Badge></span>
          <span className="capitalize text-slate-700">{patient.status}</span>
          <span className="text-slate-700">{patient.assignedDoctor}</span>
          <span className="text-slate-600">{patient.upcomingAppointment.date}</span>
        </Link>
      ))}
    </div>
  );
}
