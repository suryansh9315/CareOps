"use client";

import { useEffect, type ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, firebaseConfigured, listenForForegroundMessages } from "@/lib/firebase";
import { useAuthStore } from "@/store/auth-store";
import { useNotificationStore } from "@/store/notification-store";
import { registerNotificationServiceWorker } from "@/components/notifications/notification-service";
import { NotificationBanner } from "@/components/notifications/notification-banner";

export function Providers({ children }: { children: ReactNode }) {
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const setError = useAuthStore((state) => state.setError);
  const setSupported = useNotificationStore((state) => state.setSupported);
  const setPermission = useNotificationStore((state) => state.setPermission);
  const showBanner = useNotificationStore((state) => state.showBanner);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator);
    setPermission(typeof window !== "undefined" && "Notification" in window ? Notification.permission : "unsupported");
    registerNotificationServiceWorker();
  }, [setPermission, setSupported]);

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      setUser(null);
      setLoading(false);
      setError("Firebase is not configured. Login is disabled until environment variables are added.");
      return;
    }

    return onAuthStateChanged(auth, (firebaseUser) => {
      setUser(
        firebaseUser
          ? {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName
            }
          : null
      );
      setLoading(false);
      setError(null);
    });
  }, [setError, setLoading, setUser]);

  useEffect(() => {
    let unsubscribe: Awaited<ReturnType<typeof listenForForegroundMessages>> | undefined;

    listenForForegroundMessages((payload) => {
      showBanner(payload);
    }).then((cleanup) => {
      unsubscribe = cleanup;
    });

    return () => {
      unsubscribe?.();
    };
  }, [showBanner]);

  return (
    <>
      {children}
      <NotificationBanner />
    </>
  );
}
