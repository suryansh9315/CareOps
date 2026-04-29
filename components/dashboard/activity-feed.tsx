import { activities } from "@/data/activities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 rounded-full bg-accent-500" />
              <div>
                <p className="text-sm font-medium text-slate-950">{activity.title}</p>
                <p className="mt-1 text-sm leading-5 text-slate-500">{activity.detail}</p>
                <p className="mt-2 text-xs text-slate-400">{activity.actor}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
