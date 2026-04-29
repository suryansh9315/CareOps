import type { CareAlert } from "@/types";

export const alerts: CareAlert[] = [
  {
    id: "a-9001",
    patientId: "p-1024",
    patientName: "John Carter",
    category: "Vitals",
    message: "Glucose reading above care plan threshold.",
    priority: "critical",
    dueAt: "Today, 11:00 AM",
    owner: "Nina Alvarez, RN",
    resolved: false
  },
  {
    id: "a-9002",
    patientId: "p-1099",
    patientName: "Elena Morris",
    category: "Respiratory",
    message: "Oxygen saturation trend declined over 48 hours.",
    priority: "high",
    dueAt: "Today, 02:30 PM",
    owner: "Dr. Meera Patel",
    resolved: false
  },
  {
    id: "a-9003",
    patientId: "p-1188",
    patientName: "Grace Thompson",
    category: "Medication",
    message: "Missed two adherence check-ins this week.",
    priority: "medium",
    dueAt: "Tomorrow",
    owner: "Priya Singh, RN",
    resolved: false
  },
  {
    id: "a-9004",
    patientId: "p-1041",
    patientName: "Aisha Rahman",
    category: "Appointment",
    message: "Pulmonary follow-up confirmation pending.",
    priority: "low",
    dueAt: "May 1",
    owner: "Care Desk",
    resolved: false
  }
];
