import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";

export default function PatientNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-xl">
        <EmptyState
          title="Patient not found"
          description="The requested patient record does not exist in the local mock dataset."
          action={
            <Link className="inline-flex h-10 items-center justify-center rounded-md bg-slate-950 px-4 text-sm font-medium text-white hover:bg-slate-800" href="/patients">
              Return to patients
            </Link>
          }
        />
      </div>
    </main>
  );
}
