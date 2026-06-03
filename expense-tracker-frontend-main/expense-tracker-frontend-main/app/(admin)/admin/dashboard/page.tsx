export const dynamic = "force-dynamic"

import { getAdminDashboard } from "@/lib/services/adminService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const statusBadge: Record<string, string> = {
    ACTIVE:    "bg-green-100  text-green-800",
    INACTIVE:  "bg-gray-100   text-gray-600",
    SUSPENDED: "bg-red-100    text-red-700",
    PENDING:   "bg-yellow-100 text-yellow-800",
}

export default async function AdminDashboard() {
    const data = await getAdminDashboard()

    const metrics = [
        {
            label: "Total Users",
            value: data.totalUsers.toString(),
            sub:   `${data.activeUsers} active`,
        },
        {
            label: "Total Accounts",
            value: data.totalAccounts.toString(),
            sub:   `${data.flaggedAccounts} flagged`,
        },
        {
            label: "Total Transactions",
            value: data.totalTransactions.toString(),
            sub:   "Platform-wide",
        },
        {
            label: "Total Volume",
            value: `৳ ${Number(data.totalVolume).toLocaleString()}`,
            sub:   "All time",
        },
    ]

    return (
        <main className="h-full flex flex-col w-full gap-4">

            {/* Header */}
            <div className="w-full bg-[#1a1a2e] rounded-3xl px-8 py-4
                flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-white">
                        Admin Dashboard
                    </h1>
                    <p className="text-xs text-white/40 mt-0.5">
                        Platform overview — all users
                    </p>
                </div>
                <p className="text-xs text-white/40">
                    {new Date().toLocaleDateString("en-GB", {
                        weekday: "long", year: "numeric",
                        month:   "long", day:  "numeric",
                    })}
                </p>
            </div>

            {/* Metric cards */}
            <div className="grid grid-cols-4 gap-3">
                {metrics.map((m) => (
                    <Card key={m.label}
                          className="bg-[#1a1a2e] border-white/10 text-white">
                        <CardHeader className="pb-1 pt-4 px-5">
                            <CardTitle className="text-[11px] font-medium
                                tracking-wide uppercase text-white/40">
                                {m.label}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-5 pb-4">
                            <p className="text-2xl font-semibold">{m.value}</p>
                            <p className="text-[11px] mt-1 text-white/40">
                                {m.sub}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Bottom row — 3 columns */}
            <div className="grid grid-cols-3 gap-4 flex-1">

                {/* Recent transactions */}
                <Card className="bg-white border-gray-100">
                    <CardHeader className="pb-2 flex flex-row
                        items-center justify-between">
                        <CardTitle className="text-sm font-semibold
                            text-[#1a1a2e]">
                            Recent Transactions
                        </CardTitle>
                        <Link href="/admin/transactions"
                              className="text-xs text-red-700 hover:underline">
                            See all →
                        </Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        {data.recentTransactions.length === 0 ? (
                            <p className="text-xs text-gray-400
                                text-center py-4">
                                No transactions yet
                            </p>
                        ) : (
                            data.recentTransactions.map((trx: any) => (
                                <div key={trx.id}
                                     className="flex items-center
                                    justify-between py-1.5 border-b
                                    border-gray-50 last:border-0">
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold
                                            text-gray-800 truncate max-w-[130px]">
                                            {trx.itemName}
                                        </p>
                                        <p className="text-[10px] text-gray-400">
                                            User #{trx.userId} · {trx.date}
                                        </p>
                                    </div>
                                    <span className={`text-xs font-bold shrink-0 ml-2 ${
                                        trx.transactionType === "INCOME"
                                            ? "text-green-700"
                                            : trx.transactionType === "EXPENSE"
                                                ? "text-red-700"
                                                : "text-blue-700"
                                    }`}>
                                        ৳ {Number(trx.amount).toLocaleString()}
                                    </span>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* Top spenders */}
                <Card className="bg-white border-gray-100">
                    <CardHeader className="pb-2 flex flex-row
                        items-center justify-between">
                        <CardTitle className="text-sm font-semibold
                            text-[#1a1a2e]">
                            Top Spenders
                        </CardTitle>
                        <Link href="/admin/users"
                              className="text-xs text-red-700 hover:underline">
                            All users →
                        </Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        {data.topSpenders.length === 0 ? (
                            <p className="text-xs text-gray-400
                                text-center py-4">
                                No spending data yet
                            </p>
                        ) : (
                            data.topSpenders.map((u: any, i: number) => (
                                <div key={u.id}
                                     className="flex items-center gap-3
                                    py-1.5 border-b border-gray-50
                                    last:border-0">
                                    <span className="text-xs font-bold
                                        text-gray-300 w-4 shrink-0">
                                        {i + 1}
                                    </span>
                                    <div className="w-7 h-7 rounded-full
                                        bg-[#1a1a2e] flex items-center
                                        justify-center text-[10px] font-bold
                                        text-white shrink-0">
                                        {(u.fullName || "?")
                                            .split(" ")
                                            .filter(Boolean)
                                            .map((n: string) => n[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold
                                            text-gray-800 truncate">
                                            {u.fullName}
                                        </p>
                                        <span className={`text-[9px] px-1.5
                                            py-0.5 rounded-full font-medium ${
                                            u.active
                                                ? "bg-green-100 text-green-800"
                                                : "bg-red-100 text-red-700"
                                        }`}>
                                            {u.active ? "ACTIVE" : "INACTIVE"}
                                        </span>
                                    </div>
                                    <p className="text-xs font-bold
                                        text-red-700 shrink-0">
                                        ৳ {Number(u.totalSpent).toLocaleString()}
                                    </p>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* Flagged accounts */}
                <Card className="bg-white border-gray-100">
                    <CardHeader className="pb-2 flex flex-row
                        items-center justify-between">
                        <CardTitle className="text-sm font-semibold
                            text-[#1a1a2e]">
                            Flagged Accounts
                        </CardTitle>
                        <Link href="/admin/accounts"
                              className="text-xs text-red-700 hover:underline">
                            All accounts →
                        </Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                        {data.flaggedAccountList.length === 0 ? (
                            <p className="text-xs text-gray-400
                                text-center py-4">
                                No flagged accounts
                            </p>
                        ) : (
                            data.flaggedAccountList.map((acc: any) => (
                                <div key={acc.id}
                                     className="flex items-center gap-3
                                    py-1.5 border-b border-gray-50
                                    last:border-0">
                                    <div className="w-7 h-7 rounded-lg
                                        bg-[#1a1a2e] flex items-center
                                        justify-center text-[10px] font-bold
                                        text-white shrink-0">
                                        {acc.paymentMethod === "Bank"
                                            ? "B" : "M"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold
                                            text-gray-800 truncate">
                                            {acc.providerName}
                                        </p>
                                        <p className="text-[10px] text-gray-400">
                                            {acc.accountHolder}
                                        </p>
                                    </div>
                                    <span className={`text-[9px] px-1.5
                                        py-0.5 rounded-full font-medium
                                        shrink-0 ${
                                        statusBadge[acc.status] ??
                                        "bg-gray-100 text-gray-600"
                                    }`}>
                                        {acc.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

            </div>
        </main>
    )
}