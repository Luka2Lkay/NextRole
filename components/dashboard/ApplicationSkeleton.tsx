function ApplicationSkeleton() {
    return (
        <main className="min-w-0 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-3xl animate-pulse">
                <div className="mb-6 h-4 w-36 rounded bg-stone-200" />

                <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
                    <div className="mb-8 space-y-3">
                        <div className="h-8 w-56 rounded bg-stone-200" />
                        <div className="h-4 w-64 max-w-full rounded bg-stone-100" />
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="space-y-2">
                                <div className="h-4 w-28 rounded bg-stone-200" />
                                <div className="h-11 w-full rounded-lg bg-stone-100" />
                            </div>
                        ))}

                        <div className="space-y-2 sm:col-span-2">
                            <div className="h-4 w-16 rounded bg-stone-200" />
                            <div className="h-32 w-full rounded-lg bg-stone-100" />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 border-t border-stone-100 pt-6">
                        <div className="h-11 w-24 rounded-lg bg-stone-100" />
                        <div className="h-11 w-36 rounded-lg bg-stone-200" />
                    </div>
                </div>
            </div>
        </main>
    );
}

export default ApplicationSkeleton