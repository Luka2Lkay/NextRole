"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { CSSProperties } from 'react';

interface Props {
    data: {
        status: string;
        applications: number;
    }[];
}

const STATUS_COLORS: Record<string, string> = {
    SAVED: "#a8a29e",
    APPLIED: "#3b82f6",
    INTERVIEW: "#d97706",
    OFFER: "#16a34a",
    REJECTED: "#dc2626",
    WITHDRAWN: "#78716c",
};

const STATUS_LABELS: Record<string, string> = {
    SAVED: "Saved",
    APPLIED: "Applied",
    INTERVIEW: "Interview",
    OFFER: "Offer",
    REJECTED: "Rejected",
    WITHDRAWN: "Withdrawn",
};

const customContentStyles: CSSProperties = {
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    fontSize: "13px",
};

function ApplicationStatusChart({ data }: Props) {
    const chartData = data.map((item) => ({
        ...item,
        name: STATUS_LABELS[item.status] ?? item.status,
        fill: STATUS_COLORS[item.status] ?? "#a8a29e",
    }));

    if (!data.length || data.every(item => item.applications === 0)) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-5">
                <h2 className="text-lg font-semibold text-gray-900">
                    Application Status
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                    Your application status breakdown will appear here.
                </p>
            </div>
        )
    }



    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-green-950">
                    Application Status
                </h2>
                <p className="text-sm text-stone-600">
                    See how your applications are distributed across statuses.
                </p>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="applications"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            paddingAngle={3}
                            stroke="none"
                        />

                        <Tooltip
                            active
                            defaultIndex={3}
                            labelFormatter={label => `Label: ${label}`}
                            contentStyle={customContentStyles}

                        />
                        <Legend
                            position="bottom"
                            iconType="circle"
                            formatter={(value) => (
                                <span className="text-xs text-stone-600">{value}</span>
                            )}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default ApplicationStatusChart