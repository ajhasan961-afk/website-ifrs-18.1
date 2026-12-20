"use client";
// "use client" means this part runs in the browser.
// Ticks are saved in the browser's own storage (localStorage) on this device only.
// Nothing is sent to any server.

import { use, useState } from "react";
import { browser } from "react-dom";
import { TASKS } from "@/lib/checklistTasks";
import SourceLink from "@/components/SourceLink";

// The name under which the ticks are saved in the browser.
const STORAGE_KEY = "ifrs18-checklist-v1";

// Reads the saved ticks. Returns an empty list if nothing is saved yet.
function loadTicks(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export default function Checklist() {
  // Saved ticks only exist in the browser, so this list is drawn in the browser only.
  // Until then, the page shows the short "Loading" message from app/checklist/page.tsx.
  use(browser("The ticks are saved in this browser's localStorage."));

  const [doneIds, setDoneIds] = useState<string[]>(loadTicks);

  function toggle(taskId: string) {
    const next = doneIds.includes(taskId)
      ? doneIds.filter((id) => id !== taskId)
      : [...doneIds, taskId];
    setDoneIds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const doneCount = TASKS.filter((task) => doneIds.includes(task.id)).length;
  const percent = Math.round((doneCount / TASKS.length) * 100);

  return (
    <>
      {/* aria-live tells screen readers to read out the new count when it changes. */}
      <p className="progress-text" aria-live="polite" id="done-count">
        {doneCount} of {TASKS.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      </div>

      <ol className="task-list">
        {TASKS.map((task) => {
          const isDone = doneIds.includes(task.id);
          return (
            <li key={task.id} className={`card task${isDone ? " done" : ""}`}>
              <input
                type="checkbox"
                id={`task-${task.id}`}
                checked={isDone}
                onChange={() => toggle(task.id)}
              />
              <div>
                <label htmlFor={`task-${task.id}`}>
                  <span className="task-title">{task.title}</span>
                  <span className="task-detail">{task.detail}</span>
                </label>
                <SourceLink citations={task.sources} />
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
