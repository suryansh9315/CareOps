import type { Appointment } from "@/types";

export const appointments: Appointment[] = [
  { id: "ap-1", patientId: "p-1099", patientName: "Elena Morris", provider: "Dr. Meera Patel", date: "2026-04-29T16:15:00", status: "scheduled", type: "Cardiology check-in" },
  { id: "ap-2", patientId: "p-1024", patientName: "John Carter", provider: "Dr. Meera Patel", date: "2026-04-30T10:30:00", status: "scheduled", type: "Care plan review" },
  { id: "ap-3", patientId: "p-1188", patientName: "Grace Thompson", provider: "Dr. Oliver Grant", date: "2026-05-01T13:15:00", status: "scheduled", type: "Medication review" },
  { id: "ap-4", patientId: "p-1041", patientName: "Aisha Rahman", provider: "Dr. Oliver Grant", date: "2026-04-28T10:00:00", status: "completed", type: "Respiratory intake" },
  { id: "ap-5", patientId: "p-1222", patientName: "Noah Bennett", provider: "Dr. Hannah Kim", date: "2026-04-26T14:30:00", status: "no-show", type: "Behavioral health follow-up" }
];
