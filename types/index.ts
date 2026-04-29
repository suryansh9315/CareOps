export type RiskLevel = "low" | "medium" | "high";
export type PatientStatus = "active" | "monitoring" | "stable" | "inactive";
export type AlertPriority = "low" | "medium" | "high" | "critical";

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  gender: "Female" | "Male" | "Non-binary";
  risk: RiskLevel;
  status: PatientStatus;
  assignedDoctor: string;
  careManager: string;
  conditions: string[];
  medications: string[];
  allergies: string[];
  latestVitals: {
    bloodPressure: string;
    heartRate: number;
    glucose: number;
    oxygen: number;
    recordedAt: string;
  };
  upcomingAppointment: {
    date: string;
    type: string;
    location: string;
  };
  insurance: string;
  program: string;
  lastActivity: string;
}

export interface CareAlert {
  id: string;
  patientId: string;
  patientName: string;
  category: string;
  message: string;
  priority: AlertPriority;
  dueAt: string;
  owner: string;
  resolved: boolean;
}

export interface Activity {
  id: string;
  patientId?: string;
  title: string;
  detail: string;
  type: "note" | "appointment" | "alert" | "task" | "medication";
  timestamp: string;
  actor: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  provider: string;
  date: string;
  status: "scheduled" | "completed" | "no-show" | "cancelled";
  type: string;
}
