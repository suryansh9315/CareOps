"use client";

import { create } from "zustand";

interface CareOpsUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface AuthState {
  user: CareOpsUser | null;
  loading: boolean;
  error: string | null;
  setUser: (user: CareOpsUser | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}));
