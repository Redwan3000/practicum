"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend,
} from "recharts"

export default function AdminCharts({
                                        cashFlowData,
                                    }: {
    cashFlowData: { month: string; income: number; expense: number }[]
}) {
    const hasData = cashFlowData.some(
        d => d.income > 0 || d.expense > 0
    )

    return (
        <Card className="bg-white border-gray-100">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-[#1a1a2e]">
                    Platform cash flow — last 6 months
                </CardTitle>
            </CardHeader>
            <CardContent>
                {!hasData ? (
                    <div className="h-[240px] flex items-center justify-center text-sm text-gray-400">
                        No transaction data yet
                    </div>
                ) : (
                    <>
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart
                                data={cashFlowData}
                                barCategoryGap="35%"
                                barGap={4}
                                margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="rgba(0,0,0,0.06)"
                                    vertical={false}
                                />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 12, fill: "#9ca3af" }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "#9ca3af" }}
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={v =>
                                        v >= 1000
                                            ? `৳${(v / 1000).toFixed(0)}k`
                                            : `৳${v}`
                                    }
                                    width={55}
                                />
                                <Tooltip
                                    formatter={(val) => [
                                        `৳ ${Number(val ?? 0).toLocaleString()}`,
                                        undefined,
                                    ]}
                                    contentStyle={{
                                        borderRadius: 8,
                                        fontSize: 12,
                                        border: "1px solid #e5e7eb",
                                    }}
                                />
                                <Bar
                                    dataKey="income"
                                    name="Income"
                                    fill="#1a1a2e"
                                    radius={[4, 4, 0, 0]}
                                />
                                <Bar
                                    dataKey="expense"
                                    name="Expense"
                                    fill="#b91c1c"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                        <div className="flex gap-5 mt-2 justify-center">
                            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                <span className="w-3 h-3 rounded-sm bg-[#1a1a2e] inline-block" />
                                Income
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                <span className="w-3 h-3 rounded-sm bg-red-700 inline-block" />
                                Expense
                            </div>
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    )
}