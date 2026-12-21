import ApplicationsOverTimeChart from "@/components/analytics/ApplicationsOverTime";
import ApplicationStatusChart from "@/components/analytics/ApplicationStatusChart";
import AnalyticsSummary from "@/components/analytics/AnalyticsSummary";
import ApplicationSourcesChart from "@/components/analytics/ApplicationSourcesChart";

import { getMonthlyApplications, getStatusApplications, getTotalApplications, getApplicationSources, getInterviewRate, getOfferRate, getRejectionRate } from "@/lib/analytics/applications";

async function AnalyticsPage() {
    const monthlyApplications = await getMonthlyApplications();
    const statusApplications = await getStatusApplications();
    const totalApplications = await getTotalApplications()
    const interviewRate = await getInterviewRate()
    const offerRate = await getOfferRate()
    const rejectionRate = await getRejectionRate()
    const sources = await getApplicationSources()

    console.log("sources: ", sources)

    return (
        <main className="min-w-0 space-y-6 bg-stone-100 p-4 sm:space-y-8 sm:p-6 lg:p-8">

            <div>
                <h1 className="text-2xl font-bold tracking-tight text-green-950 sm:text-3xl">
                    Analytics
                </h1>
                <p className="mt-2 text-sm text-stone-600 sm:text-base">
                    Understand your job search activity and track your progress.
                </p>
            </div>

            <section className="space-y-4">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <AnalyticsSummary totalApplications={totalApplications} interviewRate={interviewRate} offerRate={offerRate} rejectionRate={rejectionRate} />
                    <ApplicationsOverTimeChart data={monthlyApplications} />
                    <ApplicationStatusChart data={statusApplications} />
                    <ApplicationSourcesChart data={sources} />
                </div>
            </section>
        </main>
    );
}

export default AnalyticsPage;
