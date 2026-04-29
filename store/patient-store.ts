"use client";

import { create } from "zustand";
import type { PatientStatus, RiskLevel } from "@/types";

export type PatientViewMode = "grid" | "list";
export type PatientSort = "recent" | "risk" | "appointment";

interface PatientFilterState {
  search: string;
  risk: RiskLevel | "all";
  status: PatientStatus | "all";
  doctor: string;
  sort: PatientSort;
  view: PatientViewMode;
  setSearch: (search: string) => void;
  setRisk: (risk: RiskLevel | "all") => void;
  setStatus: (status: PatientStatus | "all") => void;
  setDoctor: (doctor: string) => void;
  setSort: (sort: PatientSort) => void;
  setView: (view: PatientViewMode) => void;
  reset: () => void;
}

const defaults = {
  search: "",
  risk: "all" as const,
  status: "all" as const,
  doctor: "all",
  sort: "recent" as const,
  view: "grid" as const
};

export const usePatientStore = create<PatientFilterState>((set) => ({
  ...defaults,
  setSearch: (search) => set({ search }),
  setRisk: (risk) => set({ risk }),
  setStatus: (status) => set({ status }),
  setDoctor: (doctor) => set({ doctor }),
  setSort: (sort) => set({ sort }),
  setView: (view) => set({ view }),
  reset: () => set(defaults)
}));
