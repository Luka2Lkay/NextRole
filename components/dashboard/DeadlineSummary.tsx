import Link from "next/link";
import {
  AlertCircle,
  CalendarClock,
  CalendarCheck,
} from "lucide-react";


import { getApplicationDeadlines } from "@/app/actions/applications";
import { getDeadlineStatus } from "@/lib/applications/deadline";

export default async function DeadlineSummary() {
  const applications = await getApplicationDeadlines();

  const overdue = applications.filter(
    (app) => getDeadlineStatus(app.closingDate) === "OVERDUE"
  );

  const dueToday = applications.filter(
    (app) => getDeadlineStatus(app.closingDate) === "DUE_TODAY"
  );

  const dueSoon = applications.filter(
    (app) => getDeadlineStatus(app.closingDate) === "DUE_SOON"
  );

  const upcoming = applications.filter(
    (app) => getDeadlineStatus(app.closingDate) === "UPCOMING"
  );
  const summaries = [
    {
      label: "Overdue",
      count: overdue.length,
      icon: AlertCircle,
      color: "text-stone-700 dark:text-stone-300",
      background: "bg-stone-100 dark:bg-stone-800",
    },
    {
      label: "Due today",
      count: dueToday.length,
      icon: CalendarClock,
      color: "text-red-600 dark:text-red-300",
      background: "bg-red-100 dark:bg-red-950",
    },
    {
      label: "Due soon",
      count: dueSoon.length,
      icon: CalendarCheck,
      color: "text-green-700 dark:text-green-400",
      background: "bg-green-50 dark:bg-green-950/60",
    },
    {
      label: "Upcoming",
      count: upcoming.length,
      icon: CalendarCheck,
      color: "text-stone-600 dark:text-stone-400",
      background: "bg-stone-100 dark:bg-stone-800",
    },
  ];

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-green-950">Application deadlines</h2>
        <p className="text-sm text-stone-500">
          Keep track of your upcoming job application closing dates.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summaries.map((summary) => {
          const Icon = summary.icon;

          return (
            <Link
              key={summary.label}
              href={
                summary.label === "Due soon"
                  ? "/dashboard/applications?deadline=due-soon"
                  : summary.label === "Overdue" ? "/dashboard/applications?deadline=overdue"
                    : summary.label === "Upcoming" ? "/dashboard/applications?deadline=upcoming"
                      : summary.label === "Due today" ? "/dashboard/applications?deadline=due-today"
                        : "/dashboard/applications"
              }
              className="rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:bg-stone-50 dark:border-stone-800 dark:bg-stone-950 dark:hover:bg-stone-900"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-stone-600 dark:text-stone-400">
                  {summary.label}
                </span>

                <span className={`rounded-lg p-2 ${summary.background}`}>
                  <Icon className={`size-4 ${summary.color}`} />
                </span>
              </div>

              <p className={`mt-3 text-2xl font-semibold ${summary.color}`}>
                {summary.count}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}