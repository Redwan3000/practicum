export const dynamic = "force-dynamic"

import { getSubUserDashboard, getSubUserSpendingLimit } from "@/lib/services/subUserContextService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import SubuserCharts from "./SubuserCharts"
import Link from "next/link"

const typeBadge: Record<string, string> = {
    EXPENSE:  "bg-red-100   text-red-700",
    INCOME:   "bg-green-100 text-green-800",
    TRANSFER: "bg-blue-100  text-blue-700",
}

export default async function SubuserDashboard() {
    const [dashboard, limitInfo] = await Promise.all([
        getSubUserDashboard(),
        getSubUserSpendingLimit(),
    ])

    const totalBalance    = Number(dashboard.totalBalance)
    const monthlyIncome   = Number(dashboard.monthlyIncome)
    const monthlyExpense  = Number(dashboard.monthlyExpense)
    const spendingLimit   = limitInfo.spendingLimit !== "none" ? Number(limitInfo.spendingLimit) : null
    const limitUsed       = spendingLimit ? Math.min(Math.round((monthlyExpense / spendingLimit) * 100), 100) : null

    const metrics = [
        { label: "My Balance",      value: `৳ ${totalBalance.toLocaleString()}`,   sub: `${dashboard.accounts.length} accounts`,   positive: true  },
        { label: "Monthly Income",  value: `৳ ${monthlyIncome.toLocaleString()}`,  sub: "This month",                               positive: true  },
        { label: "Monthly Expense", value: `৳ ${monthlyExpense.toLocaleString()}`, sub: "This month",                               positive: false },
        {
            label: "Spending Limit",
            value: spendingLimit ? `৳ ${spendingLimit.toLocaleString()}` : "No limit",
            sub:   limitUsed !== null ? `${limitUsed}% used` : "Set by owner",
            positive: limitUsed === null || limitUsed < 80,
        },
    ]

    return (
        <main className="min-h-full flex flex-col w-full gap-4 pb-6">

            {limitUsed !== null && limitUsed >= 80 && (
                <div className="w-full bg-yellow-100 border border-yellow-300 rounded-xl px-5 py-3 text-sm text-yellow-800 font-semibold">
                    Warning — you have used {limitUsed}% of your ৳ {spendingLimit?.toLocaleString()} spending limit this month.
                </div>
            )}

            <div className="grid grid-cols-4 gap-3">
                {metrics.map((m) => (
                    <Card key={m.label} className="bg-[#33450E] border-white/10 text-[#DEDDCB]">
                        <CardHeader className="pb-1 pt-4 px-5">
                            <CardTitle className="text-[11px] font-medium tracking-wide uppercase text-[#a8ba82]">
                                {m.label}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-5 pb-4">
                            <p className="text-2xl font-semibold">{m.value}</p>
                            <p className={`text-[11px] mt-1 ${m.positive ? "text-green-400" : "text-red-400"}`}>
                                {m.sub}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {spendingLimit && (
                <Card className="bg-[#DEDDCB] border-white/60">
                    <CardContent className="px-5 py-3">
                        <div className="flex justify-between text-xs font-semibold text-[#33450E] mb-2">
                            <span>Monthly spending limit</span>
                            <span>৳ {monthlyExpense.toLocaleString()} / ৳ {spendingLimit.toLocaleString()}</span>
                        </div>
                        <div className="h-2.5 bg-white/50 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all ${limitUsed! >= 80 ? "bg-red-500" : "bg-[#33450E]"}`}
                                style={{ width: `${limitUsed}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-[#DEDDCB] border-white/60">
                    <CardHeader className="pb-2 flex flex-row items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-[#33450E]">Recent Transactions</CardTitle>
                        <Link href="/subuser/expenses" className="text-xs text-[#33450E] hover:underline">See all →</Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                        {dashboard.recentTransactions.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-4 text-center">No transactions yet</p>
                        ) : (
                            dashboard.recentTransactions.map((trx: any) => (
                                <div key={trx.id}>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-[#33450E] truncate">{trx.itemName}</p>
                                            <p className="text-[11px] text-muted-foreground flex items-center gap-2">
                                                {trx.providerName} · {trx.date}
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType]}`}>
                                                    {trx.transactionType}
                                                </span>
                                            </p>
                                        </div>
                                        <span className={`text-sm font-semibold shrink-0 ${
                                            trx.transactionType === "INCOME"   ? "text-green-700" :
                                                trx.transactionType === "EXPENSE"  ? "text-red-700"   : "text-blue-700"
                                        }`}>
                                            {trx.transactionType === "EXPENSE" ? "-" : "+"}৳ {Number(trx.amount).toLocaleString()}
                                        </span>
                                    </div>
                                    <Separator className="mt-2 bg-white/40" />
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <Card className="bg-[#DEDDCB] border-white/60">
                    <CardHeader className="pb-2 flex flex-row items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-[#33450E]">Available Accounts</CardTitle>
                        <Link href="/subuser/accounts" className="text-xs text-[#33450E] hover:underline">See all →</Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        {dashboard.accounts.length === 0 ? (
                            <p className="text-sm text-muted-foreground text-center py-2">No accounts available</p>
                        ) : (
                            dashboard.accounts.slice(0, 4).map((acc: any) => (
                                <div key={acc.id} className="flex items-center gap-3 bg-white/40 rounded-lg px-3 py-2">
                                    <div className="w-8 h-8 rounded-lg bg-[#33450E] flex items-center justify-center shrink-0">
                                        <span className="text-[#DEDDCB] text-xs font-bold">
                                            {acc.paymentMethod === "Bank" ? "B" : acc.paymentMethod === "MFS" ? "M" : "₳"}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold text-[#33450E]">{acc.providerName}</p>
                                        <p className="text-[10px] text-muted-foreground">{acc.accountNumber}</p>
                                    </div>
                                    <p className="text-xs font-semibold text-[#33450E] shrink-0">
                                        ৳ {Number(acc.currentBalance).toLocaleString()}
                                    </p>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}