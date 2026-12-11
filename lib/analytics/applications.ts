import { getAllApplications } from "@/app/actions/applications";

export async function getMonthlyApplications() {
  const applications = await getAllApplications();

  const now = new Date();

  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const count = applications.filter((application) => {
      if (!application.appliedAt) return false;

      const appliedAt = new Date(application.appliedAt);

      return (
        appliedAt.getFullYear() === year && appliedAt.getMonth() + 1 === month
      );
    }).length;

    return {
      month: date.toLocaleString("en-ZA", { month: "short" }),
      applications: count,
    };
  });
}

export async function getStatusApplications() {
  const applications = await getAllApplications();

  const statusCounts = applications.reduce(
    (acc, application) => {
      const status = application.status;
      if (status) {
        acc[status] = (acc[status] || 0) + 1;
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  return Object.entries(statusCounts).map(([status, count]) => ({
    status,
    applications: count,
  }));
}
