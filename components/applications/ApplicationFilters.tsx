"use client"

import { useEffect, useState, useTransition } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

const statuses = [
    "SAVED",
    "APPLIED",
    "INTERVIEW",
    "OFFER",
    "REJECTED",
];

const sortOptions = [
    { value: "createdAt", label: "Date created" },
    { value: "appliedAt", label: "Application date" },
    { value: "closingDate", label: "Closing date" },
    { value: "company", label: "Company" },
];

function ApplicationFilters() {
    return (
        <div>ApplicationFilters</div>
    )
}

export default ApplicationFilters