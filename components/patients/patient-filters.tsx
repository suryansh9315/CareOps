"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2X2, List } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { patients } from "@/data/patients";
import { cn } from "@/lib/utils";
import { usePatientStore } from "@/store/patient-store";

const filterSchema = z.object({
  search: z.string(),
  risk: z.enum(["all", "low", "medium", "high"]),
  status: z.enum(["all", "active", "monitoring", "stable", "inactive"]),
  doctor: z.string(),
  sort: z.enum(["recent", "risk", "appointment"])
});

export function PatientFilters() {
  const store = usePatientStore();
  const doctors = Array.from(new Set(patients.map((patient) => patient.assignedDoctor)));
  const { register, watch, reset } = useForm<z.infer<typeof filterSchema>>({
    resolver: zodResolver(filterSchema),
    defaultValues: {
      search: store.search,
      risk: store.risk,
      status: store.status,
      doctor: store.doctor,
      sort: store.sort
    }
  });

  useEffect(() => {
    const subscription = watch((value) => {
      store.setSearch(value.search ?? "");
      store.setRisk(value.risk ?? "all");
      store.setStatus(value.status ?? "all");
      store.setDoctor(value.doctor ?? "all");
      store.setSort(value.sort ?? "recent");
    });
    return () => subscription.unsubscribe();
  }, [store, watch]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))_auto]">
        <Input placeholder="Search name or MRN" {...register("search")} />
        <Select {...register("risk")}>
          <option value="all">All risks</option>
          <option value="high">High risk</option>
          <option value="medium">Medium risk</option>
          <option value="low">Low risk</option>
        </Select>
        <Select {...register("status")}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="monitoring">Monitoring</option>
          <option value="stable">Stable</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Select {...register("doctor")}>
          <option value="all">All doctors</option>
          {doctors.map((doctor) => (
            <option key={doctor} value={doctor}>
              {doctor}
            </option>
          ))}
        </Select>
        <Select {...register("sort")}>
          <option value="recent">Recent activity</option>
          <option value="risk">Risk level</option>
          <option value="appointment">Upcoming appointment</option>
        </Select>
        <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            className={cn("rounded p-2 text-slate-600", store.view === "grid" && "bg-white text-slate-950 shadow-sm")}
            onClick={() => store.setView("grid")}
            aria-label="Grid view"
          >
            <Grid2X2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            className={cn("rounded p-2 text-slate-600", store.view === "list" && "bg-white text-slate-950 shadow-sm")}
            onClick={() => store.setView("list")}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <Button
          variant="ghost"
          onClick={() => {
            store.reset();
            reset({ search: "", risk: "all", status: "all", doctor: "all", sort: "recent" });
          }}
        >
          Reset filters
        </Button>
      </div>
    </div>
  );
}
