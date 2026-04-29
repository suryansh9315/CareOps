"use client";

import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "@/lib/firebase";
import { useNotificationStore } from "@/store/notification-store";

export async function registerNotificationServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return null;

  try {
    return await navigator.serviceWorker.register("/firebase-messaging-sw.js");
  } catch {
    return null;
  }
}

export async function requestNotificationPermission() {
  const store = useNotificationStore.getState();
  if (typeof window === "undefined" || !("Notification" in window)) {
    store.setPermission("unsupported");
    return null;
  }

  const permission = await Notification.requestPermission();
  store.setPermission(permission);

  if (permission !== "granted") return null;

  const registration = await registerNotificationServiceWorker();
  const messaging = await getFirebaseMessaging();
  const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

  if (!messaging || !vapidKey) return null;

  try {
    const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: registration ?? undefined });
    store.setToken(token);
    return token;
  } catch {
    store.setToken(null);
    return null;
  }
}

export async function simulateCriticalAlert() {
  const title = "Critical alert: John Carter requires immediate follow-up.";
  const body = "Glucose trend crossed the configured threshold. Open the patient record to review next steps.";
  const url = "/patients/p-1024";
  const store = useNotificationStore.getState();

  store.showBanner({ title, body, url });

  if (typeof window === "undefined" || !("Notification" in window)) return;

  const permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  store.setPermission(permission);
  if (permission !== "granted") return;

  const notification = new Notification(title, {
    body,
    tag: "careops-critical-alert",
    data: { url }
  });

  notification.onclick = () => {
    window.focus();
    window.location.assign(url);
  };
}
