"use client";

import { Select } from "@/components/ui/input";
import { useAnalyticsStore } from "@/store/analytics-store";

export function AnalyticsFilters() {
  const { dateRange, clinic, risk, status, provider, setFilter } = useAnalyticsStore();

  return (
    <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-2 xl:grid-cols-5">
      <Select value={dateRange} onChange={(event) => setFilter("dateRange", event.target.value)}>
        <option value="last-30">Last 30 days</option>
        <option value="last-90">Last 90 days</option>
        <option value="ytd">Year to date</option>
      </Select>
      <Select value={clinic} onChange={(event) => setFilter("clinic", event.target.value)}>
        <option value="all">All clinics</option>
        <option value="downtown">Downtown Clinic</option>
        <option value="northside">Northside Clinic</option>
        <option value="virtual">Virtual Care</option>
      </Select>
      <Select value={risk} onChange={(event) => setFilter("risk", event.target.value as typeof risk)}>
        <option value="all">All risk levels</option>
        <option value="high">High risk</option>
        <option value="medium">Medium risk</option>
        <option value="low">Low risk</option>
      </Select>
      <Select value={status} onChange={(event) => setFilter("status", event.target.value)}>
        <option value="all">All statuses</option>
        <option value="active">Active</option>
        <option value="monitoring">Monitoring</option>
        <option value="stable">Stable</option>
      </Select>
      <Select value={provider} onChange={(event) => setFilter("provider", event.target.value)}>
        <option value="all">All providers</option>
        <option value="patel">Dr. Patel</option>
        <option value="grant">Dr. Grant</option>
        <option value="kim">Dr. Kim</option>
      </Select>
    </div>
  );
}
