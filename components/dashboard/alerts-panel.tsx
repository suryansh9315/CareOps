import Link from "next/link";
import { alerts } from "@/data/alerts";
import { Badge, priorityTone } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Care Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.map((alert) => (
          <Link key={alert.id} href={`/patients/${alert.patientId}`} className="block rounded-md border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-950">{alert.patientName}</p>
                <p className="mt-1 text-sm leading-5 text-slate-500">{alert.message}</p>
              </div>
              <Badge tone={priorityTone(alert.priority)}>{alert.priority}</Badge>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>{alert.owner}</span>
              <span>{alert.dueAt}</span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
