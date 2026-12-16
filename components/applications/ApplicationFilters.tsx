"use client"

import { useCallback, useEffect, useState, useTransition, type ChangeEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

const statuses = [
    "SAVED",
    "APPLIED",
    "INTERVIEW",
    "OFFER",
    "REJECTED",
    "WITHDRAWN"
];

const sortOptions = [
    { value: "createdAt", label: "Date created" },
    { value: "appliedAt", label: "Application date" },
    { value: "closingDate", label: "Closing date" },
    { value: "company", label: "Company" },
];

function ApplicationFilters() {
    const router = useRouter()
    const pathName = usePathname()
    const searchParams = useSearchParams()

    const [isPending, startTransition] = useTransition()

    const [search, setSearch] = useState(searchParams.get("search") ?? "")

    const status = searchParams.get("status") ?? "";
    const sortBy = searchParams.get("sortBy") ?? "createdAt";
    const sortOrder = searchParams.get("sortOrder") ?? "desc";

    const updateParams = useCallback(
        (key: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());

            if (value) {
                params.set(key, value);
            } else {
                params.delete(key);
            }

            startTransition(() => {
                router.replace(`${pathName}?${params.toString()}`);
            });
        },
        [pathName, router, searchParams]
    );

    useEffect(() => {
        const currentSearch = searchParams.get("search") ?? "";

        if (search.trim() === currentSearch) return;

        const timeout = setTimeout(() => {
            updateParams("search", search.trim());
        }, 350);

        return () => clearTimeout(timeout);
    }, [search, searchParams, updateParams]);

    return (
        <div className="rounded-xl border border-stone-200 bg-white p-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <label className="mb-1.5 block text-sm font-medium text-green-950" htmlFor="application-search">
                        Search
                    </label>
                    <div className="relative flex-1">
                        <Search className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone-600" />
                        <input id="application-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Company or position..." className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-800 focus:ring-1 focus:ring-green-800" />
                    </div>
                </div>

                <div>
                    <label htmlFor="application-status" className="mb-1.5 block text-sm font-medium text-green-950">
                        Status
                    </label>
                    <select id="application-status" value={status} onChange={(event: ChangeEvent<HTMLSelectElement>) => updateParams("status", event.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-800">
                        <option value="">All statuses</option>
                        {statuses.map(status => (
                            <option key={status} value={status}>
                                {status.charAt(0) + status.slice(1).toLowerCase()}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="application-sort" className="mb-1.5 block text-sm font-medium text-green-95">
                        Sort by
                    </label>
                    <select id="application-sort" value={sortBy} onChange={(event) => updateParams("sortBy", event.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-800">
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="application-order" className="mb-1.5 block text-sm font-medium text-green-950">Sort order</label>
                    <select id="application-order" value={sortOrder} onChange={(event) => updateParams("sortOrder", event.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-800">
                        <option value="desc">Descending</option>
                        <option value="asc">Ascending</option>
                    </select>
                </div>

                {isPending && (
                    <p className="mt-3 text-xs text-stone-600">Updating applications...</p>
                )}
            </div>
        </div >
    )
}

export default ApplicationFilters