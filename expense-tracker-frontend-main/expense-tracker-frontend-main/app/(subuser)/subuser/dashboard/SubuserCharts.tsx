"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts"

const CATEGORY_COLORS: Record<string, string> = {
    GROCERY:   "#33450E", FOOD:      "#639922",
    UTILITIES: "#BA7517", TRANSPORT: "#185FA5",
    HEALTH:    "#993556", CLOTHING:  "#5DCAA5",
    EDUCATION: "#7F77DD", OTHER:     "#888780",
}

export default function SubuserCharts({
                                          cashFlowData,
                                          categoryData,
                                      }: {
    cashFlowData: { month: string; income: number; expense: number }[]
    categoryData: { name: string; value: number }[]
}) {
    const totalExpense = categoryData.reduce((s, c) => s + c.value, 0)

    return (
        <div className="grid grid-cols-5 gap-4">

            <Card className="col-span-3 bg-[#DEDDCB] border-white/60">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-[#33450E]">My cash flow — last 6 months</CardTitle>
                </CardHeader>
                <CardContent>
                    {cashFlowData.every(d => d.income === 0 && d.expense === 0) ? (
                        <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
                            No transaction data yet
                        </div>
                    ) : (
                        <>
                            <ResponsiveContainer width="100%" height={200}>
                                <BarChart data={cashFlowData} barCategoryGap="30%">
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false}
                                           tickFormatter={v => `৳${(v / 1000).toFixed(0)}k`} />
                                    <Tooltip formatter={(val) => [`৳ ${Number(val ?? 0).toLocaleString()}`, undefined]}
                                             contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                                    <Bar dataKey="income"  name="Income"  fill="#33450E" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="expense" name="Expense" fill="#D85A30" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                            <div className="flex gap-4 mt-2 justify-center">
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <span className="w-3 h-3 rounded-sm bg-[#33450E] inline-block" /> Income
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <span className="w-3 h-3 rounded-sm bg-[#D85A30] inline-block" /> Expense
                                </div>
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

            <Card className="col-span-2 bg-[#DEDDCB] border-white/60">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-[#33450E]">My spending by category</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                    {categoryData.length === 0 ? (
                        <div className="h-[160px] flex items-center justify-center text-sm text-muted-foreground">
                            No expense data this month
                        </div>
                    ) : (
                        <>
                            <ResponsiveContainer width="100%" height={160}>
                                <PieChart>
                                    <Pie data={categoryData} cx="50%" cy="50%"
                                         innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                                        {categoryData.map((entry) => (
                                            <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] ?? "#888780"} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(val) => [
                                        `৳ ${Number(val ?? 0).toLocaleString()} (${totalExpense > 0 ? Math.round((Number(val ?? 0) / totalExpense) * 100) : 0}%)`,
                                        undefined
                                    ]} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1 w-full">
                                {categoryData.map((c) => (
                                    <div key={c.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                        <span className="w-2.5 h-2.5 rounded-sm shrink-0"
                                              style={{ background: CATEGORY_COLORS[c.name] ?? "#888780" }} />
                                        {c.name} {totalExpense > 0 ? Math.round((c.value / totalExpense) * 100) : 0}%
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </CardContent>
            </Card>

        </div>
    )
}