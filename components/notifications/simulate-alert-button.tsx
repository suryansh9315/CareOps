"use client";

import { Button } from "@/components/ui/button";
import { simulateCriticalAlert } from "@/components/notifications/notification-service";

export function SimulateAlertButton() {
  return <Button onClick={() => void simulateCriticalAlert()}>Simulate Critical Alert</Button>;
}
