
"use client";

import {
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

interface ApplicationSourcesChartProps {
    data: {
        source: string;
        applications: number;
    }[];
}

const SOURCE_COLORS: Record<string, string> = {
    LinkedIn: "#2563EB",
    Indeed: "#D946EF",
    Company: "#166534",
    Website: "#16A34A",
    Referral: "#EA580C",
    Careers24: "#7C3AED",
    Glassdoor: "#0891B2",
    Other: "#78716C",
};

const formatSource = (source: string) =>
    source
        .split("_")
        .map(
            (word) => word.charAt(0) + word.slice(1).toLowerCase()
        )
        .join(" ");

export default function ApplicationSourcesChart({
    data,
}: ApplicationSourcesChartProps) {
    const chartData = data
        .filter((item) => item.applications > 0)
        .map((item) => ({
            ...item,
            fill: SOURCE_COLORS[item.source] ?? "#A8A29E",
        }));

    if (chartData.length === 0) {
        return (
            <div className="rounded-xl border border-stone-200 bg-white p-5">
                <h2 className="text-lg font-semibold text-stone-900">
                    Application Sources
                </h2>
                <p className="mt-2 text-sm text-stone-500">
                    No application source data available yet.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-stone-200 bg-white p-5">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-stone-900">
                    Application Sources
                </h2>
                <p className="text-sm text-stone-500">
                    See where your job opportunities are coming from.
                </p>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="applications"
                            nameKey="source"
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={100}
                            paddingAngle={3}
                        />

                        <Tooltip
                            formatter={(value, name) => [
                                value,
                                formatSource(String(name)),
                            ]}
                            contentStyle={{
                                borderRadius: "8px",
                                border: "1px solid #e7e5e4",
                                fontSize: "13px",
                            }}
                        />

                        <Legend
                            position="bottom"
                            formatter={(value) => formatSource(String(value))}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
