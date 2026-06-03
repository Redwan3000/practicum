// // export const dynamic = "force-dynamic"
// //
// // import { Dummy_Transactions } from "@/data/transactions"
// // import { Dummy_Accounts }     from "@/data/accounts"
// // import { Dummy_SubUsers }     from "@/data/subusers"
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// // import { Separator } from "@/components/ui/separator"
// // import DashboardCharts from "./DashboardCharts"
// // import Link from "next/link"
// //
// // const CURRENT_USER_ID = 2001
// //
// // const typeBadge: Record<string, string> = {
// //     EXPENSE:  "bg-red-100   text-red-700",
// //     INCOME:   "bg-green-100 text-green-800",
// //     TRANSFER: "bg-blue-100  text-blue-700",
// // }
// //
// // const accountTypeBadge: Record<string, string> = {
// //     Bank: "bg-green-100 text-green-800",
// //     MFS:  "bg-blue-100  text-blue-800",
// //     Cash: "bg-amber-100 text-amber-800",
// // }
// //
// // const avatarColors = [
// //     "bg-lime-200   text-lime-900",
// //     "bg-blue-200   text-blue-900",
// //     "bg-pink-200   text-pink-900",
// //     "bg-amber-200  text-amber-900",
// //     "bg-teal-200   text-teal-900",
// //     "bg-purple-200 text-purple-900",
// // ]
// //
// // function initials(name: string) {
// //     return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
// // }
// //
// // export default function Dashboard() {
// //
// //     // ── Users ────────────────────────────────────────────────────
// //     const subUsers      = Dummy_SubUsers.filter(u => u.parentUserId === CURRENT_USER_ID)
// //     const subUserIds    = subUsers.map(u => u.id)
// //     const allUserIds    = [CURRENT_USER_ID, ...subUserIds]
// //
// //     // ── Accounts ─────────────────────────────────────────────────
// //     const userAccounts  = Dummy_Accounts.filter(a => a.userId === CURRENT_USER_ID)
// //     const totalBalance  = userAccounts.reduce((s, a) => s + Number(a.currentBalance), 0)
// //
// //     // ── Transactions (current month) ─────────────────────────────
// //     const now           = new Date()
// //     const currentMonth  = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
// //
// //     const allTransactions = Dummy_Transactions.filter(t => allUserIds.includes(t.userId))
// //
// //     const monthlyTrx    = allTransactions.filter(t => t.date.startsWith(currentMonth))
// //
// //     const monthlyIncome  = monthlyTrx
// //         .filter(t => t.transactionType === "INCOME")
// //         .reduce((s, t) => s + t.amount, 0)
// //
// //     const monthlyExpense = monthlyTrx
// //         .filter(t => t.transactionType === "EXPENSE")
// //         .reduce((s, t) => s + t.amount, 0)
// //
// //     const savingsRate    = monthlyIncome > 0
// //         ? Math.round(((monthlyIncome - monthlyExpense) / monthlyIncome) * 100)
// //         : 0
// //
// //     // ── Metrics ───────────────────────────────────────────────────
// //     const metrics = [
// //         {
// //             label: "Total Balance",
// //             value: `৳ ${totalBalance.toLocaleString()}`,
// //             sub:   `Across ${userAccounts.length} accounts`,
// //             positive: true,
// //         },
// //         {
// //             label: "Monthly Income",
// //             value: `৳ ${monthlyIncome.toLocaleString()}`,
// //             sub:   `${monthlyTrx.filter(t => t.transactionType === "INCOME").length} transactions`,
// //             positive: true,
// //         },
// //         {
// //             label: "Monthly Expense",
// //             value: `৳ ${monthlyExpense.toLocaleString()}`,
// //             sub:   `${monthlyTrx.filter(t => t.transactionType === "EXPENSE").length} transactions`,
// //             positive: false,
// //         },
// //         {
// //             label: "Savings Rate",
// //             value: `${savingsRate}%`,
// //             sub:   savingsRate >= 20 ? "Good health" : "Needs attention",
// //             positive: savingsRate >= 20,
// //         },
// //     ]
// //
// //     // ── Cash flow (last 6 months) ─────────────────────────────────
// //     const cashFlowData = Array.from({ length: 6 }, (_, i) => {
// //         const d     = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
// //         const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
// //         const label = d.toLocaleString("default", { month: "short" })
// //         const trxs  = allTransactions.filter(t => t.date.startsWith(key))
// //         return {
// //             month:   label,
// //             income:  trxs.filter(t => t.transactionType === "INCOME").reduce((s, t)  => s + t.amount, 0),
// //             expense: trxs.filter(t => t.transactionType === "EXPENSE").reduce((s, t) => s + t.amount, 0),
// //         }
// //     })
// //
// //     // ── Category breakdown ────────────────────────────────────────
// //     const catMap: Record<string, number> = {}
// //     monthlyTrx
// //         .filter(t => t.transactionType === "EXPENSE")
// //         .forEach(t => { catMap[t.category] = (catMap[t.category] ?? 0) + t.amount })
// //
// //     const categoryData = Object.entries(catMap)
// //         .sort((a, b) => b[1] - a[1])
// //         .slice(0, 6)
// //         .map(([name, value]) => ({ name, value }))
// //
// //     // ── Recent transactions (last 5) ─────────────────────────────
// //     const recentTrx = [...allTransactions]
// //         .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
// //         .slice(0, 5)
// //
// //     // ── Member spending ───────────────────────────────────────────
// //     const memberSpending = subUsers.map(u => ({
// //         ...u,
// //         spent: allTransactions
// //             .filter(t => t.userId === u.id && t.transactionType === "EXPENSE")
// //             .reduce((s, t) => s + t.amount, 0),
// //     }))
// //
// //     return (
// //         <main className="h-full flex flex-col w-full gap-4">
// //
// //             {/* ── Metric cards ── */}
// //             <div className="grid grid-cols-4 gap-3">
// //                 {metrics.map((m) => (
// //                     <Card key={m.label} className="bg-[#33450E] border-white/10 text-[#DEDDCB]">
// //                         <CardHeader className="pb-1 pt-4 px-5">
// //                             <CardTitle className="text-[11px] font-medium tracking-wide uppercase text-[#a8ba82]">
// //                                 {m.label}
// //                             </CardTitle>
// //                         </CardHeader>
// //                         <CardContent className="px-5 pb-4">
// //                             <p className="text-2xl font-semibold">{m.value}</p>
// //                             <p className={`text-[11px] mt-1 ${m.positive ? "text-green-400" : "text-red-400"}`}>
// //                                 {m.sub}
// //                             </p>
// //                         </CardContent>
// //                     </Card>
// //                 ))}
// //             </div>
// //
// //             {/* ── Charts ── */}
// //             <DashboardCharts
// //                 cashFlowData={cashFlowData}
// //                 categoryData={categoryData}
// //             />
// //
// //             {/* ── Bottom row ── */}
// //             <div className="grid grid-cols-2 gap-4">
// //
// //                 {/* Recent Transactions */}
// //                 <Card className="bg-[#DEDDCB] border-white/60">
// //                     <CardHeader className="pb-2 flex flex-row items-center justify-between">
// //                         <CardTitle className="text-sm font-semibold text-[#33450E]">
// //                             Recent Transactions
// //                         </CardTitle>
// //                         <Link href="/expenses" className="text-xs text-[#33450E] hover:underline">
// //                             See all →
// //                         </Link>
// //                     </CardHeader>
// //                     <CardContent className="flex flex-col gap-3">
// //                         {recentTrx.length === 0 ? (
// //                             <p className="text-sm text-muted-foreground py-4 text-center">
// //                                 No transactions yet
// //                             </p>
// //                         ) : (
// //                             recentTrx.map((trx) => (
// //                                 <div key={trx.id}>
// //                                     <div className="flex items-center gap-3">
// //                                         <div className="flex-1 min-w-0">
// //                                             <p className="text-sm font-medium text-[#33450E] truncate">
// //                                                 {trx.itemName}
// //                                             </p>
// //                                             <p className="text-[11px] text-muted-foreground flex items-center gap-2">
// //                                                 {trx.providerName} · {trx.date}
// //                                                 <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType]}`}>
// //                                                     {trx.transactionType}
// //                                                 </span>
// //                                             </p>
// //                                         </div>
// //                                         <span className={`text-sm font-semibold shrink-0 ${
// //                                             trx.transactionType === "INCOME"   ? "text-green-700" :
// //                                                 trx.transactionType === "EXPENSE"  ? "text-red-700"   :
// //                                                     "text-blue-700"
// //                                         }`}>
// //                                             {trx.transactionType === "EXPENSE" ? "-" : "+"}৳ {trx.amount.toLocaleString()}
// //                                         </span>
// //                                     </div>
// //                                     <Separator className="mt-2 bg-white/40" />
// //                                 </div>
// //                             ))
// //                         )}
// //                     </CardContent>
// //                 </Card>
// //
// //                 <div className="flex flex-col gap-4">
// //
// //                     {/* Family Members */}
// //                     <Card className="bg-[#DEDDCB] border-white/60">
// //                         <CardHeader className="pb-2 flex flex-row items-center justify-between">
// //                             <CardTitle className="text-sm font-semibold text-[#33450E]">
// //                                 Family Members
// //                             </CardTitle>
// //                             <Link href="/subusers" className="text-xs text-[#33450E] hover:underline">
// //                                 Manage →
// //                             </Link>
// //                         </CardHeader>
// //                         <CardContent>
// //                             {memberSpending.length === 0 ? (
// //                                 <p className="text-sm text-muted-foreground text-center py-2">
// //                                     No members added yet
// //                                 </p>
// //                             ) : (
// //                                 <div className="grid grid-cols-3 gap-2">
// //                                     {memberSpending.map((m, i) => (
// //                                         <div key={m.id} className="flex items-center gap-2 bg-white/40 rounded-lg px-3 py-2">
// //                                             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
// //                                                 {initials(m.name)}
// //                                             </div>
// //                                             <div className="min-w-0">
// //                                                 <p className="text-xs font-semibold text-[#33450E] truncate">
// //                                                     {m.name.split(" ")[0]}
// //                                                 </p>
// //                                                 <p className="text-[10px] text-muted-foreground">
// //                                                     ৳ {m.spent.toLocaleString()}
// //                                                 </p>
// //                                             </div>
// //                                         </div>
// //                                     ))}
// //                                 </div>
// //                             )}
// //                         </CardContent>
// //                     </Card>
// //
// //                     {/* Accounts */}
// //                     <Card className="bg-[#DEDDCB] border-white/60">
// //                         <CardHeader className="pb-2 flex flex-row items-center justify-between">
// //                             <CardTitle className="text-sm font-semibold text-[#33450E]">
// //                                 Accounts
// //                             </CardTitle>
// //                             <Link href="/accounts" className="text-xs text-[#33450E] hover:underline">
// //                                 See all →
// //                             </Link>
// //                         </CardHeader>
// //                         <CardContent className="flex flex-col gap-2">
// //                             {userAccounts.length === 0 ? (
// //                                 <p className="text-sm text-muted-foreground text-center py-2">
// //                                     No accounts yet
// //                                 </p>
// //                             ) : (
// //                                 userAccounts.slice(0, 3).map((acc) => (
// //                                     <div key={acc.accountId} className="flex items-center gap-3 bg-white/40 rounded-lg px-3 py-2">
// //                                         <div className="w-8 h-8 rounded-lg bg-[#33450E] flex items-center justify-center shrink-0">
// //                                             <span className="text-[#DEDDCB] text-xs font-bold">
// //                                                 {acc.paymentMethod === "Bank" ? "B" : acc.paymentMethod === "MFS" ? "M" : "₳"}
// //                                             </span>
// //                                         </div>
// //                                         <div className="flex-1 min-w-0">
// //                                             <div className="flex items-center gap-2">
// //                                                 <p className="text-xs font-semibold text-[#33450E]">
// //                                                     {acc.providerName}
// //                                                 </p>
// //                                                 <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${accountTypeBadge[acc.paymentMethod]}`}>
// //                                                     {acc.paymentMethod}
// //                                                 </span>
// //                                             </div>
// //                                             <p className="text-[10px] text-muted-foreground">
// //                                                 {acc.accountNumber}
// //                                             </p>
// //                                         </div>
// //                                         <p className="text-xs font-semibold text-[#33450E] shrink-0">
// //                                             ৳ {Number(acc.currentBalance).toLocaleString()}
// //                                         </p>
// //                                     </div>
// //                                 ))
// //                             )}
// //                         </CardContent>
// //                     </Card>
// //
// //                 </div>
// //             </div>
// //         </main>
// //     )
// // }
//
//
//
// export const dynamic = "force-dynamic"
//
// import { getDashboard } from "@/lib/services/dashboardService"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Separator } from "@/components/ui/separator"
// import DashboardCharts from "./DashboardCharts"
// import Link from "next/link"
//
// const typeBadge: Record<string, string> = {
//     EXPENSE:  "bg-red-100   text-red-700",
//     INCOME:   "bg-green-100 text-green-800",
//     TRANSFER: "bg-blue-100  text-blue-700",
// }
//
// const accountTypeBadge: Record<string, string> = {
//     Bank: "bg-green-100 text-green-800",
//     MFS:  "bg-blue-100  text-blue-800",
//     Cash: "bg-amber-100 text-amber-800",
// }
//
// const avatarColors = [
//     "bg-lime-200 text-lime-900", "bg-blue-200 text-blue-900",
//     "bg-pink-200 text-pink-900", "bg-amber-200 text-amber-900",
//     "bg-teal-200 text-teal-900", "bg-purple-200 text-purple-900",
// ]
//
// function initials(name: string) {
//     return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
// }
//
// export default async function Dashboard() {
//     const data = await getDashboard()
//
//     const metrics = [
//         { label: "Total Balance",   value: `৳ ${Number(data.totalBalance).toLocaleString()}`,  sub: `Across ${data.accounts.length} accounts`,  positive: true  },
//         { label: "Monthly Income",  value: `৳ ${Number(data.monthlyIncome).toLocaleString()}`,  sub: `This month`,                               positive: true  },
//         { label: "Monthly Expense", value: `৳ ${Number(data.monthlyExpense).toLocaleString()}`, sub: `This month`,                               positive: false },
//         { label: "Savings Rate",    value: `${data.savingsRate}%`,                              sub: data.savingsRate >= 20 ? "Good health" : "Needs attention", positive: data.savingsRate >= 20 },
//     ]
//
//     return (
//         <main className="h-full flex flex-col w-full gap-4">
//
//             <div className="grid grid-cols-4 gap-3">
//                 {metrics.map((m) => (
//                     <Card key={m.label} className="bg-[#33450E] border-white/10 text-[#DEDDCB]">
//                         <CardHeader className="pb-1 pt-4 px-5">
//                             <CardTitle className="text-[11px] font-medium tracking-wide uppercase text-[#a8ba82]">
//                                 {m.label}
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent className="px-5 pb-4">
//                             <p className="text-2xl font-semibold">{m.value}</p>
//                             <p className={`text-[11px] mt-1 ${m.positive ? "text-green-400" : "text-red-400"}`}>
//                                 {m.sub}
//                             </p>
//                         </CardContent>
//                     </Card>
//                 ))}
//             </div>
//
//             <DashboardCharts
//                 cashFlowData={data.cashFlowData}
//                 categoryData={[]}
//             />
//
//             <div className="grid grid-cols-2 gap-4">
//
//                 <Card className="bg-[#DEDDCB] border-white/60">
//                     <CardHeader className="pb-2 flex flex-row items-center justify-between">
//                         <CardTitle className="text-sm font-semibold text-[#33450E]">Recent Transactions</CardTitle>
//                         <Link href="/expenses" className="text-xs text-[#33450E] hover:underline">See all →</Link>
//                     </CardHeader>
//                     <CardContent className="flex flex-col gap-3">
//                         {data.recentTransactions.length === 0 ? (
//                             <p className="text-sm text-muted-foreground py-4 text-center">No transactions yet</p>
//                         ) : (
//                             data.recentTransactions.map((trx) => (
//                                 <div key={trx.id}>
//                                     <div className="flex items-center gap-3">
//                                         <div className="flex-1 min-w-0">
//                                             <p className="text-sm font-medium text-[#33450E] truncate">{trx.itemName}</p>
//                                             <p className="text-[11px] text-muted-foreground flex items-center gap-2">
//                                                 {trx.providerName} · {trx.date}
//                                                 <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType]}`}>
//                                                     {trx.transactionType}
//                                                 </span>
//                                             </p>
//                                         </div>
//                                         <span className={`text-sm font-semibold shrink-0 ${
//                                             trx.transactionType === "INCOME"   ? "text-green-700" :
//                                                 trx.transactionType === "EXPENSE"  ? "text-red-700"   : "text-blue-700"
//                                         }`}>
//                                             {trx.transactionType === "EXPENSE" ? "-" : "+"}৳ {Number(trx.amount).toLocaleString()}
//                                         </span>
//                                     </div>
//                                     <Separator className="mt-2 bg-white/40" />
//                                 </div>
//                             ))
//                         )}
//                     </CardContent>
//                 </Card>
//
//                 <div className="flex flex-col gap-4">
//                     <Card className="bg-[#DEDDCB] border-white/60">
//                         <CardHeader className="pb-2 flex flex-row items-center justify-between">
//                             <CardTitle className="text-sm font-semibold text-[#33450E]">Family Members</CardTitle>
//                             <Link href="/subusers" className="text-xs text-[#33450E] hover:underline">Manage →</Link>
//                         </CardHeader>
//                         <CardContent>
//                             {data.members.length === 0 ? (
//                                 <p className="text-sm text-muted-foreground text-center py-2">No members added yet</p>
//                             ) : (
//                                 <div className="grid grid-cols-3 gap-2">
//                                     {data.members.map((m, i) => (
//                                         <div key={m.id} className="flex items-center gap-2 bg-white/40 rounded-lg px-3 py-2">
//                                             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
//                                                 {initials(m.name)}
//                                             </div>
//                                             <div className="min-w-0">
//                                                 <p className="text-xs font-semibold text-[#33450E] truncate">{m.name.split(" ")[0]}</p>
//                                                 <p className="text-[10px] text-muted-foreground">৳ {Number(m.totalSpent).toLocaleString()}</p>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}
//                         </CardContent>
//                     </Card>
//
//                     <Card className="bg-[#DEDDCB] border-white/60">
//                         <CardHeader className="pb-2 flex flex-row items-center justify-between">
//                             <CardTitle className="text-sm font-semibold text-[#33450E]">Accounts</CardTitle>
//                             <Link href="/accounts" className="text-xs text-[#33450E] hover:underline">See all →</Link>
//                         </CardHeader>
//                         <CardContent className="flex flex-col gap-2">
//                             {data.accounts.slice(0, 3).map((acc) => (
//                                 <div key={acc.id} className="flex items-center gap-3 bg-white/40 rounded-lg px-3 py-2">
//                                     <div className="w-8 h-8 rounded-lg bg-[#33450E] flex items-center justify-center shrink-0">
//                                         <span className="text-[#DEDDCB] text-xs font-bold">
//                                             {acc.paymentMethod === "Bank" ? "B" : acc.paymentMethod === "MFS" ? "M" : "₳"}
//                                         </span>
//                                     </div>
//                                     <div className="flex-1 min-w-0">
//                                         <div className="flex items-center gap-2">
//                                             <p className="text-xs font-semibold text-[#33450E]">{acc.providerName}</p>
//                                             <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${accountTypeBadge[acc.paymentMethod]}`}>
//                                                 {acc.paymentMethod}
//                                             </span>
//                                         </div>
//                                         <p className="text-[10px] text-muted-foreground">{acc.accountNumber}</p>
//                                     </div>
//                                     <p className="text-xs font-semibold text-[#33450E] shrink-0">
//                                         ৳ {Number(acc.currentBalance).toLocaleString()}
//                                     </p>
//                                 </div>
//                             ))}
//                         </CardContent>
//                     </Card>
//                 </div>
//             </div>
//         </main>
//     )
// }

export const dynamic = "force-dynamic"

import { getDashboard } from "@/lib/services/dashboardService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import DashboardCharts from "./DashboardCharts"
import Link from "next/link"

const typeBadge: Record<string, string> = {
    EXPENSE:  "bg-red-100   text-red-700",
    INCOME:   "bg-green-100 text-green-800",
    TRANSFER: "bg-blue-100  text-blue-700",
}

const accountTypeBadge: Record<string, string> = {
    Bank: "bg-green-100 text-green-800",
    MFS:  "bg-blue-100  text-blue-800",
    Cash: "bg-amber-100 text-amber-800",
}

const avatarColors = [
    "bg-lime-200 text-lime-900", "bg-blue-200 text-blue-900",
    "bg-pink-200 text-pink-900", "bg-amber-200 text-amber-900",
    "bg-teal-200 text-teal-900", "bg-purple-200 text-purple-900",
]

function initials(name: string) {
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
}

export default async function Dashboard() {
    const data = await getDashboard()

    const metrics = [
        {
            label: "Total Balance",
            value: `৳ ${Number(data.totalBalance).toLocaleString()}`,
            sub:   `Across ${data.accounts.length} accounts`,
            positive: true,
        },
        {
            label: "Monthly Income",
            value: `৳ ${Number(data.monthlyIncome).toLocaleString()}`,
            sub:   "This month",
            positive: true,
        },
        {
            label: "Monthly Expense",
            value: `৳ ${Number(data.monthlyExpense).toLocaleString()}`,
            sub:   "This month",
            positive: false,
        },
        {
            label: "Savings Rate",
            value: `${data.savingsRate}%`,
            sub:   data.savingsRate >= 20 ? "Good health" : "Needs attention",
            positive: data.savingsRate >= 20,
        },
    ]

    // Build category data from the backend response
    const categoryData = Object.entries(data.categoryBreakdown || {})
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 6)
        .map(([name, value]) => ({ name, value: Number(value) }))

    const cashFlowData = (data.cashFlowData || []).map((d: any) => ({
        month:   String(d.month),
        income:  Number(d.income),
        expense: Number(d.expense),
    }))

    return (
        <main className="h-full flex flex-col w-full gap-4">

            {/* Metric cards */}
            <div className="grid grid-cols-4 gap-3">
                {metrics.map((m) => (
                    <Card key={m.label}
                          className="bg-[#33450E] border-white/10 text-[#DEDDCB]">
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

            {/* Charts — now with real category data */}
            <DashboardCharts
                cashFlowData={cashFlowData}
                categoryData={categoryData}
            />

            {/* Bottom row */}
            <div className="grid grid-cols-2 gap-4">

                {/* Recent Transactions */}
                <Card className="bg-[#DEDDCB] border-white/60">
                    <CardHeader className="pb-2 flex flex-row items-center justify-between">
                        <CardTitle className="text-sm font-semibold text-[#33450E]">
                            Recent Transactions
                        </CardTitle>
                        <Link href="/expenses"
                              className="text-xs text-[#33450E] hover:underline">
                            See all →
                        </Link>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                        {data.recentTransactions.length === 0 ? (
                            <p className="text-sm text-muted-foreground py-4 text-center">
                                No transactions yet
                            </p>
                        ) : (
                            data.recentTransactions.map((trx: any) => (
                                <div key={trx.id}>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-[#33450E] truncate">
                                                {trx.itemName}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground flex items-center gap-2">
                                                {trx.providerName} · {trx.date}
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType]}`}>
                                                    {trx.transactionType}
                                                </span>
                                            </p>
                                        </div>
                                        <span className={`text-sm font-semibold shrink-0 ${
                                            trx.transactionType === "INCOME"   ? "text-green-700" :
                                                trx.transactionType === "EXPENSE"  ? "text-red-700"   :
                                                    "text-blue-700"
                                        }`}>
                                            {trx.transactionType === "EXPENSE" ? "-" :
                                                trx.transactionType === "INCOME"  ? "+" : ""}
                                            ৳ {Number(trx.amount).toLocaleString()}
                                        </span>
                                    </div>
                                    <Separator className="mt-2 bg-white/40" />
                                </div>
                            ))
                        )}
                    </CardContent>
                </Card>

                <div className="flex flex-col gap-4">

                    {/* Family Members */}
                    <Card className="bg-[#DEDDCB] border-white/60">
                        <CardHeader className="pb-2 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-semibold text-[#33450E]">
                                Family Members
                            </CardTitle>
                            <Link href="/subusers"
                                  className="text-xs text-[#33450E] hover:underline">
                                Manage →
                            </Link>
                        </CardHeader>
                        <CardContent>
                            {data.members.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-2">
                                    No members added yet
                                </p>
                            ) : (
                                <div className="grid grid-cols-3 gap-2">
                                    {data.members.map((m: any, i: number) => (
                                        <div key={m.id}
                                             className="flex items-center gap-2 bg-white/40 rounded-lg px-3 py-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                                                {initials(m.name)}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-[#33450E] truncate">
                                                    {m.name.split(" ")[0]}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground">
                                                    ৳ {Number(m.totalSpent || 0).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Accounts */}
                    <Card className="bg-[#DEDDCB] border-white/60">
                        <CardHeader className="pb-2 flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-semibold text-[#33450E]">
                                Accounts
                            </CardTitle>
                            <Link href="/accounts"
                                  className="text-xs text-[#33450E] hover:underline">
                                See all →
                            </Link>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            {data.accounts.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-2">
                                    No accounts yet
                                </p>
                            ) : (
                                data.accounts.slice(0, 3).map((acc: any) => (
                                    <div key={acc.id}
                                         className="flex items-center gap-3 bg-white/40 rounded-lg px-3 py-2">
                                        <div className="w-8 h-8 rounded-lg bg-[#33450E] flex items-center justify-center shrink-0">
                                            <span className="text-[#DEDDCB] text-xs font-bold">
                                                {acc.paymentMethod === "Bank" ? "B" :
                                                    acc.paymentMethod === "MFS"  ? "M" : "₳"}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="text-xs font-semibold text-[#33450E]">
                                                    {acc.providerName}
                                                </p>
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${accountTypeBadge[acc.paymentMethod]}`}>
                                                    {acc.paymentMethod}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-muted-foreground">
                                                {acc.accountNumber}
                                            </p>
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
            </div>
        </main>
    )
}