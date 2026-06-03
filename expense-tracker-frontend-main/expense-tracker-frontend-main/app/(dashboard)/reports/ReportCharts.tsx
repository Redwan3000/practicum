"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    ComposedChart,
    Bar, Line,
    XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer,
    ReferenceLine,
} from "recharts"

const CATEGORY_COLORS: Record<string, string> = {
    GROCERY:   "#33450E",
    FOOD:      "#639922",
    UTILITIES: "#BA7517",
    TRANSPORT: "#185FA5",
    HEALTH:    "#993556",
    CLOTHING:  "#5DCAA5",
    EDUCATION: "#7F77DD",
    OTHER:     "#888780",
}

function CashFlowTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null

    const income  = payload.find((p: any) => p.dataKey === "income")?.value  ?? 0
    const expense = payload.find((p: any) => p.dataKey === "expense")?.value ?? 0
    const net     = income - expense

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 text-xs min-w-[160px]">
            <p className="font-bold text-[#33450E] mb-2 text-sm">Day {label}</p>
            <div className="flex flex-col gap-1.5">
                <div className="flex justify-between gap-6">
                    <span className="flex items-center gap-1.5 text-gray-500">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#639922] inline-block" />
                        Income
                    </span>
                    <span className="font-semibold text-green-700">৳ {Number(income).toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-6">
                    <span className="flex items-center gap-1.5 text-gray-500">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#D85A30] inline-block" />
                        Expense
                    </span>
                    <span className="font-semibold text-red-600">৳ {Number(expense).toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-100 pt-1.5 flex justify-between gap-6">
                    <span className="text-gray-500 font-medium">Net</span>
                    <span className={`font-bold ${net >= 0 ? "text-green-700" : "text-red-600"}`}>
                        {net >= 0 ? "+" : ""}৳ {Number(net).toLocaleString()}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default function ReportCharts({
                                         dailyData,
                                         categoryBreakdown,
                                     }: {
    dailyData: { date: string; income: number; expense: number }[]
    categoryBreakdown: { name: string; amount: number; percent: number }[]
}) {
    const enrichedData = dailyData.map(d => ({
        ...d,
        net: d.income - d.expense,
    }))

    const hasData      = enrichedData.length > 0
    const totalIncome  = enrichedData.reduce((s, d) => s + d.income,  0)
    const totalExpense = enrichedData.reduce((s, d) => s + d.expense, 0)
    const totalNet     = totalIncome - totalExpense

    return (
        <div className="grid grid-cols-5 gap-4">

            {/* ── Cash-flow combo chart — 3 cols ── */}
            <Card className="col-span-3 bg-[#DEDDCB] border-white/60">
                <CardHeader className="pb-1 pt-4 px-5">
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="text-sm font-semibold text-[#33450E]">
                                Daily cash flow
                            </CardTitle>
                            <p className="text-[11px] text-muted-foreground mt-0.5">
                                Bars show income vs expense · line shows net per day
                            </p>
                        </div>
                        {hasData && (
                            <div className="flex gap-2 text-[10px] font-semibold">
                                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                    +৳ {totalIncome.toLocaleString()}
                                </span>
                                <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                                    −৳ {totalExpense.toLocaleString()}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full ${
                                    totalNet >= 0
                                        ? "bg-[#33450E]/10 text-[#33450E]"
                                        : "bg-orange-100 text-orange-700"
                                }`}>
                                    Net ৳ {totalNet.toLocaleString()}
                                </span>
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="pt-2">
                    {!hasData ? (
                        <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
                            No data for this period
                        </div>
                    ) : (
                        <>
                            <ResponsiveContainer width="100%" height={200}>
                                <ComposedChart
                                    data={enrichedData}
                                    margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                                    barCategoryGap="25%"
                                    barGap={2}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(0,0,0,0.07)"
                                        vertical={false}
                                    />
                                    <ReferenceLine y={0} stroke="rgba(0,0,0,0.15)" strokeWidth={1} />
                                    <XAxis
                                        dataKey="date"
                                        tick={{ fontSize: 10, fill: "#6b7280" }}
                                        axisLine={false}
                                        tickLine={false}
                                        label={{
                                            value: "Day of month",
                                            position: "insideBottomRight",
                                            offset: -4,
                                            style: { fontSize: 9, fill: "#9ca3af" },
                                        }}
                                    />
                                    <YAxis
                                        tick={{ fontSize: 10, fill: "#6b7280" }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={v =>
                                            Math.abs(v) >= 1000
                                                ? `৳${(v / 1000).toFixed(0)}k`
                                                : `৳${v}`
                                        }
                                        width={42}
                                    />
                                    <Tooltip content={<CashFlowTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
                                    <Bar dataKey="income"  name="Income"  fill="#639922" radius={[3, 3, 0, 0]} maxBarSize={18} />
                                    <Bar dataKey="expense" name="Expense" fill="#D85A30" radius={[3, 3, 0, 0]} maxBarSize={18} />
                                    <Line
                                        dataKey="net"
                                        name="Net"
                                        stroke="#33450E"
                                        strokeWidth={2}
                                        dot={{ r: 3, fill: "#33450E", strokeWidth: 0 }}
                                        activeDot={{ r: 5 }}
                                    />
                                </ComposedChart>
                            </ResponsiveContainer>

                            <div className="flex gap-5 mt-3 justify-center">
                                {[
                                    { color: "#639922", label: "Income",  shape: "bar"  },
                                    { color: "#D85A30", label: "Expense", shape: "bar"  },
                                    { color: "#33450E", label: "Net",     shape: "line" },
                                ].map(({ color, label, shape }) => (
                                    <div key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        {shape === "bar" ? (
                                            <span className="w-3 h-3 rounded-sm inline-block" style={{ background: color }} />
                                        ) : (
                                            <span className="flex items-center gap-0.5">
                                                <span className="w-4 h-0.5 inline-block" style={{ background: color }} />
                                                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: color }} />
                                            </span>
                                        )}
                                        {label}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

            {/* ── Category breakdown — 2 cols ── */}
            <Card className="col-span-2 bg-[#DEDDCB] border-white/60">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-[#33450E]">
                        Expense by category
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                    {categoryBreakdown.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No expense data</p>
                    ) : (
                        categoryBreakdown.map((c) => (
                            <div key={c.name} className="flex flex-col gap-1.5">
                                <div className="flex justify-between text-xs">
                                    <span className="font-medium text-[#33450E]">{c.name}</span>
                                    <span className="text-muted-foreground">
                                        ৳ {c.amount.toLocaleString()} · {c.percent}%
                                    </span>
                                </div>
                                <div className="h-1.5 bg-white/50 rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all"
                                        style={{
                                            width: `${c.percent}%`,
                                            background: CATEGORY_COLORS[c.name] ?? "#888780",
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>

        </div>
    )
}