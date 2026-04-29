import type { Activity } from "@/types";

export const activities: Activity[] = [
  {
    id: "act-1",
    patientId: "p-1024",
    title: "Critical glucose alert opened",
    detail: "Care manager requested immediate follow-up and medication review.",
    type: "alert",
    timestamp: "2026-04-29T08:48:00",
    actor: "CareOps Automation"
  },
  {
    id: "act-2",
    patientId: "p-1099",
    title: "Cardiology appointment confirmed",
    detail: "Patient confirmed virtual visit for this afternoon.",
    type: "appointment",
    timestamp: "2026-04-29T08:10:00",
    actor: "Elena Morris"
  },
  {
    id: "act-3",
    patientId: "p-1188",
    title: "Medication note added",
    detail: "Patient reported mild nausea after dose change.",
    type: "medication",
    timestamp: "2026-04-28T17:20:00",
    actor: "Priya Singh, RN"
  },
  {
    id: "act-4",
    patientId: "p-1041",
    title: "Asthma action plan updated",
    detail: "Provider adjusted rescue inhaler guidance for spring triggers.",
    type: "note",
    timestamp: "2026-04-28T15:03:00",
    actor: "Dr. Oliver Grant"
  },
  {
    id: "act-5",
    patientId: "p-1120",
    title: "Post-op task completed",
    detail: "Incision photo reviewed with no escalation needed.",
    type: "task",
    timestamp: "2026-04-27T12:45:00",
    actor: "Sam Rivera, LPN"
  }
];
