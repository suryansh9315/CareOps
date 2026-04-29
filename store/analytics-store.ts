"use client";

import { create } from "zustand";
import type { RiskLevel } from "@/types";

interface AnalyticsFilters {
  dateRange: string;
  clinic: string;
  risk: RiskLevel | "all";
  status: string;
  provider: string;
  setFilter: <K extends keyof Omit<AnalyticsFilters, "setFilter">>(key: K, value: AnalyticsFilters[K]) => void;
}

export const useAnalyticsStore = create<AnalyticsFilters>((set) => ({
  dateRange: "last-90",
  clinic: "all",
  risk: "all",
  status: "all",
  provider: "all",
  setFilter: (key, value) => set({ [key]: value } as Pick<AnalyticsFilters, typeof key>)
}));
