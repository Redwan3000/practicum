"use client"

import { useState, useEffect }    from "react"
import { clientFetch }            from "@/lib/api"
import { exportReportPDF,
    type ReportData }        from "@/lib/utils/reportPdf"
import { Card, CardContent,
    CardHeader, CardTitle }  from "@/components/ui/card"

type SubUserOption = {
    id:       number
    name:     string
    userId:   number | null
    username: string | null
}

type Member = {
    label:  string
    userId: number
}

const PERIODS = [
    { value: "THIS_MONTH",    label: "This Month"   },
    { value: "LAST_6_MONTHS", label: "Last 6 Months"},
    { value: "LAST_YEAR",     label: "Last 1 Year"  },
]

const TYPES = [
    { value: "ALL",      label: "All Types" },
    { value: "INCOME",   label: "Income"    },
    { value: "EXPENSE",  label: "Expense"   },
    { value: "TRANSFER", label: "Transfer"  },
]

const typeBadge: Record<string, string> = {
    EXPENSE:  "bg-red-100   text-red-700",
    INCOME:   "bg-green-100 text-green-800",
    TRANSFER: "bg-blue-100  text-blue-700",
}

const methodBadge: Record<string, string> = {
    Bank: "bg-green-100 text-green-800",
    MFS:  "bg-blue-100  text-blue-800",
    Cash: "bg-amber-100 text-amber-800",
}

function StatCard({
                      label, value, sub, color,
                  }: {
    label: string; value: string; sub: string; color: string
}) {
    return (
        <div className={`rounded-xl px-5 py-3 ${color}`}>
            <p className="text-[10px] font-semibold uppercase
                tracking-wide opacity-60">
                {label}
            </p>
            <p className="text-xl font-bold mt-0.5">{value}</p>
            <p className="text-[11px] opacity-50 mt-0.5">{sub}</p>
        </div>
    )
}

function getInitials(name: string) {
    return (name || "?")
        .split(" ").filter(Boolean)
        .map(n => n[0]).join("")
        .toUpperCase().slice(0, 2)
}

export default function ReportsPage() {

    const [period,     setPeriod]     = useState("THIS_MONTH")
    const [type,       setType]       = useState("ALL")
    const [targetId,   setTargetId]   = useState<number | null>(null)
    const [members,    setMembers]    = useState<Member[]>([])
    const [report,     setReport]     = useState<ReportData | null>(null)
    const [loading,    setLoading]    = useState(false)
    const [exporting,  setExporting]  = useState(false)
    const [error,      setError]      = useState("")

    // fetch own user ID + subusers on mount
    useEffect(() => {
        async function load() {
            try {
                const [profile, subUsers] = await Promise.all([
                    clientFetch<{
                        id: number
                        firstName: string
                        lastName:  string
                    }>("/api/user/profile"),
                    clientFetch<{
                        id:              number
                        name:            string
                        linkedUserId?:   number
                        linkedUsername?: string
                    }[]>("/api/subusers"),
                ])

                const ownName =
                    `${profile.firstName} ${profile.lastName}`.trim()

                const list: Member[] = [
                    { label: `${ownName} (You)`, userId: profile.id },
                ]

                // only add subusers who have a linked login account
                subUsers.forEach(su => {
                    if (su.linkedUserId != null) {
                        list.push({
                            label:  `${su.name} (@${su.linkedUsername ?? "member"})`,
                            userId: su.linkedUserId,
                        })
                    }
                })

                setMembers(list)
                setTargetId(profile.id)
            } catch {}
        }
        load()
    }, [])

    async function generateReport() {
        if (!targetId) return
        setLoading(true)
        setError("")
        setReport(null)
        try {
            const data = await clientFetch<ReportData>(
                `/api/reports/full?targetUserId=${targetId}&period=${period}&type=${type}`
            )
            setReport(data)
        } catch (err: any) {
            setError(err.message || "Failed to generate report")
        } finally {
            setLoading(false)
        }
    }

    async function handleExport() {
        if (!report) return
        setExporting(true)
        try {
            await exportReportPDF(report)
        } catch {
            alert("Failed to export PDF")
        } finally {
            setExporting(false)
        }
    }

    const selectClass = `
        border border-gray-300 rounded-lg px-3 py-2 text-sm
        focus:outline-none focus:ring-2 focus:ring-[#33450E]
        bg-white text-gray-800
    `

    return (
        <main className="h-full flex flex-col w-full gap-4">

            {/* Header */}
            <div className="w-full bg-[#33450E] rounded-3xl px-8 py-4
                flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[#DEDDCB]">
                        Reports
                    </h1>
                    <p className="text-xs text-[#a8ba82] mt-0.5">
                        Generate and export financial reports
                    </p>
                </div>
                {report && (
                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="flex items-center gap-2 px-5 py-2
                        bg-[#DEDDCB] text-[#33450E] text-sm font-bold
                        rounded-xl hover:bg-white disabled:opacity-50
                        transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg"
                             fill="none" viewBox="0 0 24 24"
                             strokeWidth={2} stroke="currentColor"
                             className="w-4 h-4">
                            <path strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        {exporting ? "Exporting…" : "Save as PDF"}
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="bg-[#DEDDCB] border border-white/60
                rounded-2xl p-5 flex flex-col gap-4">
                <p className="text-sm font-bold text-[#33450E]">
                    Report Options
                </p>
                <div className="grid grid-cols-4 gap-3">

                    {/* Member */}
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold
                            text-[#33450E]">
                            Member
                        </label>
                        <select
                            value={targetId ?? ""}
                            onChange={e =>
                                setTargetId(Number(e.target.value))}
                            className={selectClass}>
                            {members.map(m => (
                                <option key={m.userId} value={m.userId}>
                                    {m.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Period */}
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold
                            text-[#33450E]">
                            Period
                        </label>
                        <select
                            value={period}
                            onChange={e => setPeriod(e.target.value)}
                            className={selectClass}>
                            {PERIODS.map(p => (
                                <option key={p.value} value={p.value}>
                                    {p.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Type */}
                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold
                            text-[#33450E]">
                            Transaction Type
                        </label>
                        <select
                            value={type}
                            onChange={e => setType(e.target.value)}
                            className={selectClass}>
                            {TYPES.map(t => (
                                <option key={t.value} value={t.value}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Generate */}
                    <div className="flex flex-col gap-1 justify-end">
                        <button
                            onClick={generateReport}
                            disabled={loading || !targetId}
                            className="py-2 bg-[#33450E] text-[#DEDDCB]
                            text-sm font-bold rounded-lg hover:opacity-90
                            disabled:opacity-50 transition-opacity">
                            {loading ? "Generating…" : "Generate Report"}
                        </button>
                    </div>
                </div>

                {error && (
                    <p className="text-xs text-red-600 bg-red-50
                        px-3 py-2 rounded-lg">
                        {error}
                    </p>
                )}
            </div>

            {/* Report */}
            {report && (
                <div className="flex flex-col gap-4">

                    {/* User info */}
                    <div className="bg-[#33450E] rounded-2xl p-5
                        flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full
                            bg-[#DEDDCB] flex items-center justify-center
                            text-xl font-bold text-[#33450E] shrink-0">
                            {getInitials(report.fullName)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[#DEDDCB] text-base
                                font-bold">
                                {report.fullName}
                            </p>
                            <p className="text-[#a8ba82] text-xs mt-0.5">
                                {report.email}
                                &nbsp;·&nbsp;
                                {report.phone || "—"}
                            </p>
                            <div className="flex gap-2 mt-1.5">
                                <span className="text-[10px] px-2 py-0.5
                                    rounded-full bg-[#DEDDCB]/20
                                    text-[#DEDDCB] font-medium">
                                    {report.role}
                                </span>
                                <span className="text-[10px] px-2 py-0.5
                                    rounded-full bg-[#a8ba82]/20
                                    text-[#a8ba82] font-medium">
                                    {report.type === "ALL"
                                        ? "All Types"
                                        : report.type}
                                </span>
                            </div>
                        </div>
                        <div className="text-right shrink-0">
                            <p className="text-[#a8ba82] text-[10px]">
                                Period
                            </p>
                            <p className="text-[#DEDDCB] text-sm
                                font-semibold">
                                {PERIODS.find(p =>
                                        p.value === report.period)?.label
                                    ?? report.period}
                            </p>
                            <p className="text-[#a8ba82] text-[10px]
                                mt-0.5">
                                {report.from} → {report.to}
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-3">
                        <StatCard
                            label="Total Income"
                            value={`৳ ${Number(report.totalIncome).toLocaleString()}`}
                            sub={`${report.incomeCount} transactions`}
                            color="bg-green-50 text-green-900"
                        />
                        <StatCard
                            label="Total Expense"
                            value={`৳ ${Number(report.totalExpense).toLocaleString()}`}
                            sub={`${report.expenseCount} transactions`}
                            color="bg-red-50 text-red-900"
                        />
                        <StatCard
                            label="Net Savings"
                            value={`৳ ${Number(report.netSavings).toLocaleString()}`}
                            sub="Income − Expense"
                            color={Number(report.netSavings) >= 0
                                ? "bg-blue-50 text-blue-900"
                                : "bg-orange-50 text-orange-900"}
                        />
                        <StatCard
                            label="Accounts"
                            value={report.accounts.length.toString()}
                            sub={`${report.transactionCount} total`}
                            color="bg-[#33450E] text-[#DEDDCB]"
                        />
                    </div>

                    {/* Tables */}
                    <div className="grid grid-cols-2 gap-4">

                        {/* Accounts */}
                        <Card className="bg-[#DEDDCB] border-white/60">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-semibold
                                    text-[#33450E]">
                                    Accounts ({report.accounts.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-2">
                                {report.accounts.length === 0 ? (
                                    <p className="text-xs text-muted-foreground
                                        text-center py-4">
                                        No accounts
                                    </p>
                                ) : (
                                    report.accounts.map(acc => (
                                        <div key={acc.id}
                                             className="flex items-center
                                            gap-3 py-2 border-b
                                            border-white/40 last:border-0">
                                            <div className="w-8 h-8
                                                rounded-lg bg-[#33450E]
                                                flex items-center
                                                justify-center text-white
                                                text-xs font-bold shrink-0">
                                                {acc.paymentMethod === "Bank"
                                                    ? "B"
                                                    : acc.paymentMethod === "MFS"
                                                        ? "M" : "₳"}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex
                                                    items-center gap-1.5">
                                                    <p className="text-xs
                                                        font-semibold
                                                        text-[#33450E]">
                                                        {acc.providerName}
                                                    </p>
                                                    <span className={`text-[9px]
                                                        px-1.5 py-0.5
                                                        rounded-full
                                                        font-medium
                                                        ${methodBadge[acc.paymentMethod]
                                                    ?? "bg-gray-100 text-gray-600"}`}>
                                                        {acc.paymentMethod}
                                                    </span>
                                                </div>
                                                <p className="text-[10px]
                                                    text-muted-foreground
                                                    font-mono">
                                                    {acc.accountNumber}
                                                </p>
                                            </div>
                                            <p className="text-xs font-bold
                                                text-[#33450E] shrink-0">
                                                ৳ {Number(acc.currentBalance)
                                                .toLocaleString()}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>

                        {/* Transactions */}
                        <Card className="bg-[#DEDDCB] border-white/60">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-semibold
                                    text-[#33450E]">
                                    Transactions ({report.transactions.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-2
                                max-h-72 overflow-y-auto">
                                {report.transactions.length === 0 ? (
                                    <p className="text-xs text-muted-foreground
                                        text-center py-4">
                                        No transactions in this period
                                    </p>
                                ) : (
                                    report.transactions.map(trx => (
                                        <div key={trx.id}
                                             className="flex items-center
                                            gap-3 py-1.5 border-b
                                            border-white/40 last:border-0">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex
                                                    items-center gap-1.5">
                                                    <p className="text-xs
                                                        font-medium
                                                        text-[#33450E]
                                                        truncate">
                                                        {trx.itemName}
                                                    </p>
                                                    <span className={`text-[9px]
                                                        px-1.5 py-0.5
                                                        rounded-full
                                                        font-semibold
                                                        shrink-0
                                                        ${typeBadge[trx.transactionType]
                                                    ?? "bg-gray-100 text-gray-600"}`}>
                                                        {trx.transactionType}
                                                    </span>
                                                </div>
                                                <p className="text-[10px]
                                                    text-muted-foreground">
                                                    {trx.providerName}
                                                    &nbsp;·&nbsp;
                                                    {trx.date}
                                                </p>
                                            </div>
                                            <p className={`text-xs font-bold
                                                shrink-0 ${
                                                trx.transactionType === "INCOME"
                                                    ? "text-green-700"
                                                    : trx.transactionType === "EXPENSE"
                                                        ? "text-red-700"
                                                        : "text-blue-700"
                                            }`}>
                                                {trx.transactionType === "EXPENSE"
                                                    ? "-" : "+"}
                                                ৳ {Number(trx.amount)
                                                .toLocaleString()}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </main>
    )
}