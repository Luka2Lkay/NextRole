"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { or } from "@prisma/orm-postgres/orm-client";

import { db } from "@/prisma/db";
import { applicationSchema } from "@/lib/validations/application";
import { type ApplicationFiltersType } from "@/lib/types/application";

export type ApplicationFormState = {
  error: string | null;
};

export async function createApplication(
  _prevState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const { userId } = await auth();

  if (!userId) {
    redirect(
      `/sign-in?redirect_url=${encodeURIComponent("/dashboard/applications/new")}`,
    );
  }

  const rawData = {
    userId,
    company: formData.get("company"),
    position: formData.get("position"),
    location: formData.get("location") || "",
    employmentType: formData.get("employmentType") || "FULL_TIME",
    salary: formData.get("salary") || "",
    jobUrl: formData.get("jobUrl") || "",
    status: formData.get("status") || "SAVED",
    appliedAt: formData.get("appliedAt") || "",
    closingDate: formData.get("closingDate") || "",
    source: formData.get("source") || "Other",
    notes: formData.get("notes") || "",
  };

  const validation = applicationSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      error:
        validation.error.issues[0]?.message ?? "Please check your form fields.",
    };
  }

  const data = validation.data;

  try {
    await db.orm.public.Application.create({
      userId,
      company: data.company,
      position: data.position,
      location: data.location || null,
      employmentType: data.employmentType,
      salary: data.salary || null,
      jobUrl: data.jobUrl || null,
      status: data.status,
      appliedAt: data.appliedAt
        ? new Date(`${data.appliedAt}T00:00:00.000Z`)
        : null,
      closingDate: data.closingDate
        ? new Date(`${data.closingDate}T00:00:00.000Z`)
        : null,
      source: data.source,
      notes: data.notes || null,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Failed to create application:", error);

    return {
      error:
        "Something went wrong while saving your application. Please try again.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");

  redirect("/dashboard/applications");
}

export async function deleteApplication(applicationId: string) {
  const id = Number(applicationId);
  const { userId } = await auth();

  if (!userId) {
    const redirectUrl = `/sign-in?redirect_url=${encodeURIComponent(
      `/dashboard/applications/${applicationId}/delete`,
    )}`;
    redirect(redirectUrl);
  }

  if (!Number.isInteger(id)) {
    throw new Error("Invalid application ID.");
  }

  try {
    await db.orm.public.Application.where({ id, userId }).delete();
  } catch (error) {
    console.error("Failed to delete application:", error);
    throw new Error("Something went wrong while deleting the application.");
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");
  redirect("/dashboard/applications");
}

export async function updateApplication(
  applicationId: string,
  _prevState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const id = Number(applicationId);
  const { userId } = await auth();

  if (!userId) {
    const redirectUrl = `/dashboard/applications/${applicationId}/edit`;
    redirect(`/sign-in?redirect_url=${encodeURIComponent(redirectUrl)}`);
  }

  if (!Number.isInteger(id)) {
    return { error: "Invalid application ID." };
  }

  const rawData = {
    userId,
    company: formData.get("company"),
    position: formData.get("position"),
    location: formData.get("location") || "",
    employmentType: formData.get("employmentType") || "FULL_TIME",
    salary: formData.get("salary") || "",
    jobUrl: formData.get("jobUrl") || "",
    status: formData.get("status") || "SAVED",
    appliedAt: formData.get("appliedAt") || "",
    closingDate: formData.get("closingDate") || "",
    source: formData.get("source") || "Other",
    notes: formData.get("notes") || "",
  };

  console.log("data: ", rawData);

  const validation = applicationSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      error:
        validation.error.issues[0]?.message ?? "Please check your form fields.",
    };
  }

  const data = validation.data;

  try {
    await db.orm.public.Application.where({ id, userId }).update({
      company: data.company,
      position: data.position,
      location: data.location || null,
      employmentType: data.employmentType,
      salary: data.salary || null,
      jobUrl: data.jobUrl || null,
      status: data.status,
      appliedAt: data.appliedAt
        ? new Date(`${data.appliedAt}T00:00:00.000Z`)
        : null,
      closingDate: data.closingDate
        ? new Date(`${data.closingDate}T00:00:00.000Z`)
        : null,
      source: data.source,
      notes: data.notes || null,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error("Failed to update application:", error);
    return {
      error:
        "Something went wrong while updating your application. Please try again.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/applications");
  revalidatePath(`/dashboard/applications/${applicationId}`);
  redirect(`/dashboard/applications/${applicationId}`);
}

export async function getAllApplications(filters: ApplicationFiltersType = {}) {
  const { userId } = await auth();

  if (!userId) {
    const redirectUrl = `/sign-in?redirect_url=${encodeURIComponent("/dashboard/applications")}`;
    redirect(redirectUrl);
  }

  const {
    search,
    status,
    deadline,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = filters;

  const requestedPage = Math.max(1, Math.floor(filters.page ?? 1));
  const allowedPageSizes = [10, 20, 50];
  const pageSize =
    filters.pageSize && allowedPageSizes.includes(filters.pageSize)
      ? filters.pageSize
      : 10;

  const now = new Date();

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrowStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  const fourthDayStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 4,
  );

  try {
    const buildQuery = () => {
      let query = db.orm.public.Application.where({
        userId,
      });

      if (status) {
        query = query.where({ status });
      }

      if (deadline) {
        query = query
          .where((application) => application.status.neq("REJECTED"))
          .where((application) => application.status.neq("WITHDRAWN"));

        switch (deadline) {
          case "overdue":
            query = query.where((application) =>
              application.closingDate.lt(todayStart),
            );
            break;
          case "due-today":
            query = query
              .where((application) => application.closingDate.gte(todayStart))
              .where((application) =>
                application.closingDate.lt(tomorrowStart),
              );
            break;
          case "due-soon":
            query = query
              .where((application) =>
                application.closingDate.gte(tomorrowStart),
              )
              .where((application) =>
                application.closingDate.lt(fourthDayStart),
              );
            break;
          case "upcoming":
            query = query.where((application) =>
              application.closingDate.gte(fourthDayStart),
            );
            break;
        }
      }

      if (search?.trim()) {
        const term = search.trim();

        query = query.where((application) =>
          or(
            application.company.ilike(`%${term}%`),
            application.position.ilike(`%${term}%`),
            application.location.ilike(`%${term}%`),
          ),
        );
      }
      return query;
    };

    const { total } = await buildQuery().aggregate((a) => ({
      total: a.count(),
    }));

    const totalPages = Math.ceil(total / pageSize);

    const page = Math.min(requestedPage, Math.max(1, totalPages));

    const offset = (page - 1) * pageSize;

    const applications = await buildQuery()
      .orderBy([
        (application) =>
          sortOrder === "asc"
            ? application[sortBy].asc()
            : application[sortBy].desc(),
        (application) => application.id.asc(),
      ])
      .limit(pageSize)
      .offset(offset)
      .all();

    return {
      applications,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  } catch (error) {
    console.error("Failed to fetch applications:", error);
    throw new Error("Something went wrong while fetching applications.");
  }
}

export async function getApplicationById(applicationId: string) {
  const id = Number(applicationId);
  const { userId } = await auth();

  if (!userId) {
    const redirectUrl = `/sign-in?redirect_url=${encodeURIComponent(`/dashboard/applications/${applicationId}`)}`;
    redirect(redirectUrl);
  }

  if (!Number.isInteger(id)) {
    throw new Error("Invalid application ID.");
  }

  try {
    const application = await db.orm.public.Application.where({
      id,
      userId,
    }).first();
    if (!application) {
      throw new Error("Application not found.");
    }

    return application;
  } catch (error) {
    console.error("Failed to fetch application:", error);
    throw new Error("Something went wrong while fetching the application.");
  }
}

export async function getApplicationDeadlines() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  try {
    const applications = await db.orm.public.Application.where({
      userId,
    }).all();

    const filteredApplications = applications
      .filter(
        (application) =>
          application.closingDate &&
          application.status !== "REJECTED" &&
          application.status !== "WITHDRAWN",
      )
      .sort(
        (a, b) =>
          new Date(a.closingDate!).getTime() -
          new Date(b.closingDate!).getTime(),
      );

    return filteredApplications;
  } catch (error) {
    console.error("Failed to fetch application deadlines:", error);
    throw new Error("Something went wrong while fetching deadlines.");
  }
}
