"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { db } from "@/prisma/db";
import { applicationSchema } from "@/lib/validations/application";

export type ApplicationFormState = {
  error: string | null;
};

export async function createApplication(
  _prevState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const rawData = {
    company: formData.get("company"),
    position: formData.get("position"),
    location: formData.get("location") || "",
    employmentType: formData.get("employmentType") || "FULL_TIME",
    salary: formData.get("salary") || "",
    jobUrl: formData.get("jobUrl") || "",
    status: formData.get("status") || "SAVED",
    appliedAt: formData.get("appliedAt") || "",
    source: formData.get("source") || "OTHER",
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

  if (!Number.isInteger(id)) {
    throw new Error("Invalid application ID.");
  }

  try {
    await db.orm.public.Application.where({ id }).delete();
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

  if (!Number.isInteger(id)) {
    return { error: "Invalid application ID." };
  }

  const rawData = {
    company: formData.get("company"),
    position: formData.get("position"),
    location: formData.get("location") || "",
    employmentType: formData.get("employmentType") || "FULL_TIME",
    salary: formData.get("salary") || "",
    jobUrl: formData.get("jobUrl") || "",
    status: formData.get("status") || "SAVED",
    appliedAt: formData.get("appliedAt") || "",
    source: formData.get("source") || "OTHER",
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
    await db.orm.public.Application.where({ id }).update({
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

export async function getAllApplications() {
  try {
    const applications = await db.orm.public.Application.all();
    return applications;
  } catch (error) {
    console.error("Failed to fetch applications:", error);
    throw new Error("Something went wrong while fetching applications.");
  }
}

export async function getApplicationById(applicationId: string) {
  const id = Number(applicationId);

  if (!Number.isInteger(id)) {
    throw new Error("Invalid application ID.");
  }

  try {
    const application = await db.orm.public.Application.where({ id }).first();
    if (!application) {
      throw new Error("Application not found.");
    }
    return application;
  } catch (error) {
    console.error("Failed to fetch application:", error);
    throw new Error("Something went wrong while fetching the application.");
  }
}
