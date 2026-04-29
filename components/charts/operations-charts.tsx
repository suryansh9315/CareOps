"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { ChartCard } from "@/components/charts/chart-card";
import { adherenceTrend, alertsByCategory, appointmentOutcomes, patientTrend, riskDistribution, workloadDistribution } from "@/data/analytics";

const colors = ["#0d9488", "#f59e0b", "#dc2626", "#2563eb", "#64748b"];

export function DashboardTrendChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={patientTrend}>
        <defs>
          <linearGradient id="alertsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0d9488" stopOpacity={0.18} />
            <stop offset="95%" stopColor="#0d9488" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
        <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
        <Area type="monotone" dataKey="alerts" stroke="#0d9488" strokeWidth={2} fill="url(#alertsFill)" />
        <Line type="monotone" dataKey="highRisk" stroke="#dc2626" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function AnalyticsCharts() {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <ChartCard title="Patient Trend" subtitle="Active patients and high-risk cohort over time">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={patientTrend}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
            <Line dataKey="active" stroke="#0d9488" strokeWidth={2} dot={false} />
            <Line dataKey="highRisk" stroke="#dc2626" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Risk Distribution" subtitle="Current care program population by risk tier">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={90} paddingAngle={3}>
              {riskDistribution.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Appointment Outcomes" subtitle="Completed appointments compared with no-shows">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={appointmentOutcomes}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="week" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
            <Bar dataKey="completed" fill="#0d9488" radius={[4, 4, 0, 0]} />
            <Bar dataKey="noShow" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Medication Adherence" subtitle="Daily adherence percentage across monitored programs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={adherenceTrend}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis domain={[70, 100]} tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
            <Area dataKey="adherence" stroke="#0d9488" strokeWidth={2} fill="#ccfbf1" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Alerts by Category" subtitle="Operational alert volume by source">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={alertsByCategory} layout="vertical" margin={{ left: 12 }}>
            <CartesianGrid stroke="#e2e8f0" horizontal={false} />
            <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis dataKey="category" type="category" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} width={92} />
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
            <Bar dataKey="count" fill="#0d9488" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Clinician Workload" subtitle="Assigned patients and open alert load">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={workloadDistribution}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="provider" tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#e2e8f0" }} />
            <Bar dataKey="patients" fill="#0d9488" radius={[4, 4, 0, 0]} />
            <Bar dataKey="alerts" fill="#2563eb" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
