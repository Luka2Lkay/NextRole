export type DeadlineStatus =
  "OVERDUE" | "DUE_TODAY" | "DUE_SOON" | "UPCOMING" | "CLOSED";

export function getDeadlineStatus(
  closingDate: Date | string | null,
): DeadlineStatus | null {
  if (!closingDate) return null;

  const deadline = new Date(closingDate);
  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const deadlineDay = new Date(
    deadline.getFullYear(),
    deadline.getMonth(),
    deadline.getDate(),
  );

  const diffInDays = Math.floor(
    (deadlineDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffInDays < 0) return "OVERDUE";
  if (diffInDays === 0) return "DUE_TODAY";
  if (diffInDays <= 3) return "DUE_SOON";

  return "UPCOMING";
}
