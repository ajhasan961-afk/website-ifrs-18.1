// "CHECKLIST" PAGE: eight transition tasks the user can tick, with a count of tasks done.
// The tasks are listed in lib/checklistTasks.ts. The ticking is in components/Checklist.tsx.

import type { Metadata } from "next";
import { Suspense } from "react";
import Checklist from "@/components/Checklist";

export const metadata: Metadata = { title: "Checklist" };

export default function ChecklistPage() {
  return (
    <>
      <h1>IFRS 18 transition checklist</h1>
      <p className="lead">
        Tick each task as your team completes it. Your ticks are saved only in this
        browser on this device. Nothing is sent anywhere.
      </p>

      {/* The checklist reads saved ticks from the browser, so it appears once the page has loaded. */}
      <Suspense fallback={<p>Loading your checklist…</p>}>
        <Checklist />
      </Suspense>
    </>
  );
}
