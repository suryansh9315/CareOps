"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Bell, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthGuard } from "@/components/layout/auth-guard";
import { AppShell } from "@/components/layout/app-shell";
import { requestNotificationPermission, simulateCriticalAlert } from "@/components/notifications/notification-service";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label, Select } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { useNotificationStore } from "@/store/notification-store";

const settingsSchema = z.object({
  criticalAlerts: z.enum(["immediate", "digest", "off"]),
  appointmentReminders: z.enum(["enabled", "disabled"]),
  dailyDigest: z.enum(["morning", "evening", "off"])
});

export default function SettingsPage() {
  const permission = useNotificationStore((state) => state.permission);
  const supported = useNotificationStore((state) => state.supported);
  const token = useNotificationStore((state) => state.token);
  const { register, handleSubmit, formState: { isSubmitSuccessful } } = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { criticalAlerts: "immediate", appointmentReminders: "enabled", dailyDigest: "morning" }
  });

  return (
    <AuthGuard>
      <AppShell title="Settings">
        <div className="space-y-6">
          <SectionHeader title="Notifications and Preferences" description="Configure how CareOps alerts should reach the care team." />

          <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Browser Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-slate-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Status: {supported ? permission : "unsupported"}</p>
                      <p className="mt-1 text-sm text-slate-500">{token ? "FCM token captured for this browser." : "Firebase token appears after permission and VAPID setup."}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => void requestNotificationPermission()}>Enable Notifications</Button>
                  <Button variant="secondary" onClick={() => void simulateCriticalAlert()}>Simulate Critical Alert</Button>
                </div>
                {!supported ? <p className="text-sm text-amber-700">This browser does not support the notification APIs required for web push.</p> : null}
                {permission === "denied" ? <p className="text-sm text-red-600">Notifications are blocked. Enable them in browser site settings to receive alerts.</p> : null}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Care Team Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit(() => undefined)}>
                  <div>
                    <Label>Critical alerts</Label>
                    <Select {...register("criticalAlerts")}>
                      <option value="immediate">Notify immediately</option>
                      <option value="digest">Include in digest</option>
                      <option value="off">Off</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Appointment reminders</Label>
                    <Select {...register("appointmentReminders")}>
                      <option value="enabled">Enabled</option>
                      <option value="disabled">Disabled</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Daily digest</Label>
                    <Select {...register("dailyDigest")}>
                      <option value="morning">Morning</option>
                      <option value="evening">Evening</option>
                      <option value="off">Off</option>
                    </Select>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button type="submit">Save preferences</Button>
                    {isSubmitSuccessful ? (
                      <span className="inline-flex items-center gap-1 text-sm text-accent-700">
                        <CheckCircle2 className="h-4 w-4" /> Saved locally
                      </span>
                    ) : null}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
