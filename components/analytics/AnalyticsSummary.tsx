import { materialiseMigrationPackage } from "@prisma/orm-postgres/migration-tools/io"


interface Props {
    totalApplications: number,
    interviewRate: number,
    offerRate: number,
    rejectionRate: number
}

const metrics = [
    {
        key: "totalApplications",
        label: "Total Applications",
        description: "Applications tracked",
    },
    {
        key: "interviewRate",
        label: "Interview Rate",
        description: "Applications leading to interviews",
        suffix: "%",
    },
    {
        key: "offerRate",
        label: "Offer Rate",
        description: "Applications resulting in offers",
        suffix: "%",
    },
    {
        key: "rejectionRate",
        label: "Rejection Rate",
        description: "Applications resulting in rejection",
        suffix: "%",
    },
] as const

function AnalyticsSummary({ totalApplications, interviewRate, offerRate, rejectionRate }: Props) {
    const values = { totalApplications, interviewRate, offerRate, rejectionRate }
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-green-950">Job Search Overview</h2>
                <p className="text-sm text-stone-600">A snapshot of your job performance</p>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {
                    metrics.map(metric => (
                        <div key={metric.key} className="flex flex-col h-50 rounded-xl border border-gray-200 bg-white p-5">
                            <p className="text-sm font-medium text-stone-600 line-clamp-2 min-h-[2.5rem]">
                                {metric.label}
                            </p>

                            <p className="mt-4 text-3xl font-semibold text-green-950">
                                {values[metric.key]}
                                {"suffix" in metric ? metric.suffix : ""}
                            </p>

                            <p className="mt-auto text-xs text-stone-600 line-clamp-2 min-h-[2rem]">
                                {metric.description}
                            </p>
                        </div>
                    ))
                }</div>
        </div>
    )
}

export default AnalyticsSummary