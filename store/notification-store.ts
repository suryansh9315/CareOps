"use client";

import { create } from "zustand";

interface NotificationState {
  supported: boolean;
  permission: NotificationPermission | "unsupported";
  token: string | null;
  banner: { title: string; body: string; url?: string } | null;
  setSupported: (supported: boolean) => void;
  setPermission: (permission: NotificationPermission | "unsupported") => void;
  setToken: (token: string | null) => void;
  showBanner: (banner: { title: string; body: string; url?: string }) => void;
  clearBanner: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  supported: false,
  permission: "default",
  token: null,
  banner: null,
  setSupported: (supported) => set({ supported }),
  setPermission: (permission) => set({ permission }),
  setToken: (token) => set({ token }),
  showBanner: (banner) => set({ banner }),
  clearBanner: () => set({ banner: null })
}));
