"use client";

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";

export async function loginWithEmail(email: string, password: string) {
  if (!firebaseConfigured || !auth) {
    throw new Error("Firebase is not configured. Add NEXT_PUBLIC_FIREBASE_* values to enable login.");
  }

  return signInWithEmailAndPassword(auth, email, password);
}

export async function signUpWithEmail(email: string, password: string) {
  if (!firebaseConfigured || !auth) {
    throw new Error("Firebase is not configured. Add NEXT_PUBLIC_FIREBASE_* values to enable signup.");
  }

  return createUserWithEmailAndPassword(auth, email, password);
}

export async function logoutUser() {
  if (auth) {
    await signOut(auth);
  }
}
