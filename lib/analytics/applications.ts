import { getAllApplications } from "@/app/actions/applications";

export async function getMonthlyApplications() {
  const { applications } = await getAllApplications();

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
  const { applications } = await getAllApplications();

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

export async function getTotalApplications() {
  const { applications } = await getAllApplications();
  return applications.length;
}

export async function getInterviewRate() {
  const { applications } = await getAllApplications();
  const interviewedApplications = applications.filter(
    (app) => app.status === "INTERVIEW",
  );

  const rawPercentage =
    (interviewedApplications.length / applications.length) * 100;

  return applications.length > 0
    ? Math.round((rawPercentage + Number.EPSILON) * 100) / 100
    : 0;
}

export async function getOfferRate() {
  const { applications } = await getAllApplications();
  const offeredApplications = applications.filter(
    (app) => app.status === "OFFER",
  );

  const rawPercentage =
    (offeredApplications.length / applications.length) * 100;

  return applications.length > 0
    ? Math.round((rawPercentage + Number.EPSILON) * 100) / 100
    : 0;
}

export async function getRejectionRate() {
  const { applications } = await getAllApplications();
  const rejectedApplications = applications.filter(
    (app) => app.status === "REJECTED",
  );

  const rawPercentage =
    (rejectedApplications.length / applications.length) * 100;

  return applications.length > 0
    ? Math.round((rawPercentage + Number.EPSILON) * 100) / 100
    : 0;
}

export async function getApplicationSources() {
  const { applications } = await getAllApplications();

  const sourceCounts = applications.reduce(
    (acc, application) => {
      const source = application.source;
      if (source) {
        acc[source] = (acc[source] || 0) + 1;
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  return Object.entries(sourceCounts).map(([source, count]) => ({
    source,
    applications: count,
  }));
}
