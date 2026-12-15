"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
    data: {
        status: string;
        applications: number;
    }[]
}

function ApplicationOutcomesChart({ data }: Props) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                    Application Outcomes
                </h2>
                <p className="text-sm text-gray-500">
                    See how your applications are performing.
                </p>
            </div>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis dataKey="status" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} allowDecimals={false} />
                        <Tooltip cursor={{ fill: "#f4f1e8" }} contentStyle={{
                            borderRadius: "8px",
                            border: "1px solid #e5e7eb",
                            fontSize: "13px",
                        }}
                            itemStyle={{ color: '#111827' }} formatter={(value) => [value, "Applications"]}
                        />
                        <Bar dataKey="applications" fill="#173d32" barSize={30} maxBarSize={55} radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default ApplicationOutcomesChart