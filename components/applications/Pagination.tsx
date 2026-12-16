import Link from "next/link";

type PaginationProps = {
    currentPage: number;
    totalPages: number;
    total: number;
    pageSize: number;
    searchParams: Record<string, string | undefined>;
};

export default function Pagination({
    currentPage,
    totalPages,
    total,
    pageSize,
    searchParams,
}: PaginationProps) {
    const startItem = total === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;

    const endItem = Math.min(currentPage * pageSize, total);

    function getPageUrl(page: number) {
        const params = new URLSearchParams();

        Object.entries(searchParams).forEach(([key, value]) => {
            if (value) {
                params.set(key, value);
            }
        });

        if (page > 1) {
            params.set("page", String(page));
        } else {
            params.delete("page");
        }

        const queryString = params.toString();

        return queryString
            ? `/dashboard/applications?${queryString}`
            : "/dashboard/applications";
    }

    if (totalPages <= 1) {
        return (
            <p className="text-sm text-stone-500">
                Showing {startItem}–{endItem} of {total} applications
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-4 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-stone-500">
                Showing{" "}
                <span className="font-medium text-green-950">
                    {startItem} – {endItem}
                </span>{" "}
                of{" "}
                <span className="font-medium text-green-950">
                    {total}
                </span>{" "}
                applications
            </p>

            <div className="flex items-center gap-2">
                {currentPage > 1 ? (
                    <Link
                        href={getPageUrl(currentPage - 1)}
                        className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                    >
                        Previous
                    </Link>
                ) : (
                    <span className="cursor-not-allowed rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-400">
                        Previous
                    </span>
                )}

                <span className="px-2 text-sm text-stone-600">
                    Page {currentPage} of {totalPages}
                </span>

                {currentPage < totalPages ? (
                    <Link
                        href={getPageUrl(currentPage + 1)}
                        className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
                    >
                        Next
                    </Link>
                ) : (
                    <span className="cursor-not-allowed rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-400">
                        Next
                    </span>
                )}
            </div>
        </div>
    );
}