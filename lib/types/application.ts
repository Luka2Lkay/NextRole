export type EmploymentType =
  | "FULL_TIME"
  | "PART_TIME"
  | "CONTRACT"
  | "INTERNSHIP"
  | "TEMPORARY"
  | "FREELANCE";

export type ApplicationStatus =
  "SAVED" | "APPLIED" | "INTERVIEW" | "OFFER" | "REJECTED" | "WITHDRAWN";

export type ApplicationSource =
  | "Other"
  | "LinkedIn"
  | "Indeed"
  | "Website"
  | "Referral"
  | "Careers24"
  | "Glassdoor"
  | "Pnet";

export type SortType = "createdAt" | "appliedAt" | "company" | "closingDate";

export type SortOrderType = "asc" | "desc";

export type Application = {
  userId: string;
  id: number;
  company: string;
  position: string;
  location: string | null;
  employmentType: EmploymentType;
  salary: string | null;
  jobUrl: string | null;
  status: ApplicationStatus;
  appliedAt: Date | null;
  closingDate: Date | null;
  source: ApplicationSource;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type ApplicationDeadline =
  "due-soon" | "due-today" | "upcoming" | "overdue";

export type ApplicationFiltersType = {
  search?: string;
  status?: ApplicationStatus;
  deadline?: ApplicationDeadline;
  sortBy?: SortType;
  sortOrder?: SortOrderType;
  page?: number;
  pageSize?: number;
};
