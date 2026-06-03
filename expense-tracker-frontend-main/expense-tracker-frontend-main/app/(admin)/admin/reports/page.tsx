"use client"

import { useState }   from "react"
import { clientFetch } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// ── Types ─────────────────────────────────────────────────────────
type UserReport = {
    userDetails: {
        id:           number
        username:     string
        fullName:     string
        email:        string
        phone:        string
        role:         string
        active:       boolean
        accountCount: number
        totalSpent:   number
        createdAt:    string
    }
    accounts: {
        id:             number
        providerName:   string
        paymentMethod:  string
        accountNumber:  string
        currentBalance: number
        status:         string
    }[]
    transactions: {
        id:              number
        itemName:        string
        amount:          number
        date:            string
        transactionType: string
        category:        string
        providerName:    string
    }[]
    totalIncome:      number
    totalExpense:     number
    netSavings:       number
    transactionCount: number
    incomeCount:      number
    expenseCount:     number
    period:           string
    from:             string
    to:               string
}

// ── Constants ─────────────────────────────────────────────────────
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

// ── PDF export — plain async function, NO hooks inside ────────────
async function exportPDF(report: UserReport, period: string) {
    const { default: jsPDF }     = await import("jspdf")
    const { default: autoTable } = await import("jspdf-autotable")

    const doc    = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
    const PAGE_W = 210
    const MARGIN = 14
    const COL_W  = PAGE_W - MARGIN * 2
    const DARK   = [26, 26, 46]    as [number,number,number]
    const MUTED  = [107, 114, 128] as [number,number,number]
    const LIGHT  = [249, 250, 251] as [number,number,number]
    const GREEN  = [21, 128, 61]   as [number,number,number]
    const RED    = [185, 28, 28]   as [number,number,number]

    let y = 14

    // header
    doc.setFillColor(...DARK)
    doc.rect(0, 0, PAGE_W, 22, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(13)
    doc.setTextColor(255, 255, 255)
    doc.text("HALTRACK", MARGIN, 10)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.setTextColor(200, 200, 220)
    doc.text("Admin Panel · User Report", MARGIN, 16)
    doc.text(
        `Generated: ${new Date().toLocaleDateString("en-GB", {
            day: "2-digit", month: "short", year: "numeric",
        })}`,
        PAGE_W - MARGIN, 16, { align: "right" }
    )

    y = 32

    // user block
    doc.setFillColor(...LIGHT)
    doc.roundedRect(MARGIN, y, COL_W, 28, 2, 2, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.setTextColor(...DARK)
    doc.text(report.userDetails.fullName || "—", MARGIN + 4, y + 8)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.setTextColor(...MUTED)
    doc.text(
        `@${report.userDetails.username}   ·   ${report.userDetails.email}   ·   ${report.userDetails.phone || "—"}`,
        MARGIN + 4, y + 15
    )
    doc.text(
        `Role: ${report.userDetails.role}   ·   ID: #${report.userDetails.id}   ·   Status: ${report.userDetails.active ? "ACTIVE" : "INACTIVE"}`,
        MARGIN + 4, y + 21
    )

    const periodLabel = PERIODS.find(p => p.value === period)?.label ?? period
    doc.setFillColor(...DARK)
    doc.roundedRect(PAGE_W - MARGIN - 38, y + 4, 38, 8, 1, 1, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(7)
    doc.setTextColor(255, 255, 255)
    doc.text(periodLabel, PAGE_W - MARGIN - 19, y + 9, { align: "center" })

    y += 36

    // summary boxes
    const boxes = [
        { label: "Income",       value: `BDT ${Number(report.totalIncome).toLocaleString()}`,  bg: [240,253,244] as [number,number,number], fg: GREEN },
        { label: "Expense",      value: `BDT ${Number(report.totalExpense).toLocaleString()}`, bg: [254,242,242] as [number,number,number], fg: RED   },
        { label: "Net Savings",  value: `BDT ${Number(report.netSavings).toLocaleString()}`,   bg: [239,246,255] as [number,number,number], fg: [29,78,216] as [number,number,number] },
        { label: "Transactions", value: String(report.transactionCount),                        bg: LIGHT,                                   fg: DARK  },
    ]
    const bw = (COL_W - 9) / 4
    boxes.forEach((b, i) => {
        const bx = MARGIN + i * (bw + 3)
        doc.setFillColor(...b.bg)
        doc.roundedRect(bx, y, bw, 16, 2, 2, "F")
        doc.setFont("helvetica", "normal")
        doc.setFontSize(7)
        doc.setTextColor(...MUTED)
        doc.text(b.label.toUpperCase(), bx + bw / 2, y + 5, { align: "center" })
        doc.setFont("helvetica", "bold")
        doc.setFontSize(9)
        doc.setTextColor(...b.fg)
        doc.text(b.value, bx + bw / 2, y + 12, { align: "center" })
    })
    y += 24

    // accounts table
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9)
    doc.setTextColor(...DARK)
    doc.text("Accounts", MARGIN, y)
    y += 4
    autoTable(doc, {
        startY: y,
        margin: { left: MARGIN, right: MARGIN },
        head:   [["#", "Provider", "Method", "Account No.", "Balance", "Status"]],
        body:   report.accounts.map(a => [
            `#${a.id}`,
            a.providerName,
            a.paymentMethod,
            a.accountNumber,
            `BDT ${Number(a.currentBalance).toLocaleString()}`,
            a.status,
        ]),
        headStyles:         { fillColor: DARK, textColor: [255,255,255], fontSize: 7, fontStyle: "bold", cellPadding: 3 },
        bodyStyles:         { fontSize: 7.5, cellPadding: 3, textColor: [55,65,81] },
        alternateRowStyles: { fillColor: LIGHT },
        columnStyles:       { 4: { halign: "right" } },
        tableLineColor:     [229,231,235],
        tableLineWidth:     0.1,
    })
    y = (doc as any).lastAutoTable.finalY + 10

    // transactions table
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9)
    doc.setTextColor(...DARK)
    doc.text(`Transactions — ${report.from} to ${report.to}`, MARGIN, y)
    y += 4
    autoTable(doc, {
        startY: y,
        margin: { left: MARGIN, right: MARGIN },
        head:   [["#", "Item", "Type", "Category", "Provider", "Date", "Amount"]],
        body:   report.transactions.map(tx => [
            `#${tx.id}`,
            tx.itemName,
            tx.transactionType,
            tx.category,
            tx.providerName,
            tx.date,
            `${tx.transactionType === "EXPENSE" ? "-" : "+"}BDT ${Number(tx.amount).toLocaleString()}`,
        ]),
        headStyles:         { fillColor: DARK, textColor: [255,255,255], fontSize: 7, fontStyle: "bold", cellPadding: 3 },
        bodyStyles:         { fontSize: 7, cellPadding: 3, textColor: [55,65,81] },
        alternateRowStyles: { fillColor: LIGHT },
        columnStyles:       { 6: { halign: "right" } },
        didParseCell: (data) => {
            if (data.section !== "body") return
            if (data.column.index === 2) {
                const v = String(data.cell.raw)
                data.cell.styles.textColor =
                    v === "EXPENSE"  ? RED   :
                        v === "INCOME"   ? GREEN :
                            [29, 78, 216]
            }
            if (data.column.index === 6) {
                data.cell.styles.textColor =
                    String(data.cell.raw).startsWith("-") ? RED : GREEN
            }
        },
        tableLineColor: [229,231,235],
        tableLineWidth: 0.1,
    })

    // footer
    const pageCount = (doc as any).internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFillColor(...DARK)
        doc.rect(0, 287, PAGE_W, 10, "F")
        doc.setFont("helvetica", "normal")
        doc.setFontSize(6)
        doc.setTextColor(180, 180, 200)
        doc.text("Haltrack · Confidential · Admin Report", MARGIN, 293)
        doc.text(`Page ${i} of ${pageCount}`, PAGE_W - MARGIN, 293, { align: "right" })
    }

    doc.save(`haltrack-report-user${report.userDetails.id}-${report.from}.pdf`)
}

// ── Small components ──────────────────────────────────────────────
function StatCard({ label, value, sub, color }: {
    label: string; value: string; sub: string; color: string
}) {
    return (
        <div className={`rounded-xl px-5 py-3 ${color}`}>
            <p className="text-[10px] font-semibold uppercase tracking-wide opacity-60">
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

// ── Page component — ALL useState here, never inside other functions
export default function AdminReports() {

    // ← ALL state at the top of the component
    const [userId,    setUserId]    = useState("")
    const [period,    setPeriod]    = useState("THIS_MONTH")
    const [type,      setType]      = useState("ALL")       // ← moved here
    const [report,    setReport]    = useState<UserReport | null>(null)
    const [loading,   setLoading]   = useState(false)
    const [exporting, setExporting] = useState(false)
    const [error,     setError]     = useState("")

    async function generateReport() {
        if (!userId || isNaN(Number(userId)))
            return setError("Enter a valid User ID")
        setLoading(true)
        setError("")
        setReport(null)
        try {
            const data = await clientFetch<UserReport>(
                `/api/admin/users/${userId}/report?period=${period}&type=${type}`
            )
            setReport(data)
        } catch (err: any) {
            setError(err.message || "User not found")
        } finally {
            setLoading(false)
        }
    }

    async function handleExport() {
        if (!report) return
        setExporting(true)
        try {
            await exportPDF(report, period)  // ← pass period as argument
        } catch {
            alert("Failed to export PDF")
        } finally {
            setExporting(false)
        }
    }

    const selectClass = "border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a1a2e] bg-white"

    return (
        <main className="h-full flex flex-col w-full gap-4">

            {/* Header */}
            <div className="w-full bg-[#1a1a2e] rounded-3xl px-8 py-4
                flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-white">
                        User Reports
                    </h1>
                    <p className="text-xs text-white/40 mt-0.5">
                        Generate a full report for any user by ID
                    </p>
                </div>
                {report && (
                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="flex items-center gap-2 px-5 py-2
                        bg-red-700 text-white text-sm font-bold rounded-xl
                        hover:bg-red-800 disabled:opacity-50 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                             viewBox="0 0 24 24" strokeWidth={2}
                             stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                  d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        {exporting ? "Exporting…" : "Save as PDF"}
                    </button>
                )}
            </div>

            {/* Search form */}
            <div className="bg-white border border-gray-100 rounded-2xl
                p-5 shadow-sm flex flex-col gap-4">
                <p className="text-sm font-semibold text-[#1a1a2e]">
                    Generate Report
                </p>
                <div className="grid grid-cols-4 gap-3 items-end">

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-gray-500">
                            User ID
                        </label>
                        <input
                            type="number"
                            placeholder="e.g. 2"
                            value={userId}
                            onChange={e => {
                                setUserId(e.target.value)
                                setError("")
                            }}
                            onKeyDown={e => {
                                if (e.key === "Enter") generateReport()
                            }}
                            className={selectClass}
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-gray-500">
                            Period
                        </label>
                        <select value={period}
                                onChange={e => setPeriod(e.target.value)}
                                className={selectClass}>
                            {PERIODS.map(p => (
                                <option key={p.value} value={p.value}>
                                    {p.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-gray-500">
                            Type
                        </label>
                        <select value={type}
                                onChange={e => setType(e.target.value)}
                                className={selectClass}>
                            {TYPES.map(t => (
                                <option key={t.value} value={t.value}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={generateReport}
                        disabled={loading}
                        className="py-2 bg-[#1a1a2e] text-white text-sm
                        font-bold rounded-lg hover:opacity-90
                        disabled:opacity-50">
                        {loading ? "Loading…" : "Generate"}
                    </button>
                </div>

                {error && (
                    <p className="text-xs text-red-600 bg-red-50
                        px-3 py-2 rounded-lg">
                        {error}
                    </p>
                )}
            </div>

            {/* Report output */}
            {report && (
                <div className="flex flex-col gap-4">

                    {/* User card */}
                    <div className="bg-[#1a1a2e] rounded-2xl p-5
                        flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-red-700
                            flex items-center justify-center text-xl
                            font-bold text-white shrink-0">
                            {getInitials(report.userDetails.fullName)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-base font-bold">
                                {report.userDetails.fullName}
                            </p>
                            <p className="text-white/50 text-xs mt-0.5">
                                @{report.userDetails.username}
                                &nbsp;·&nbsp;{report.userDetails.email}
                                &nbsp;·&nbsp;{report.userDetails.phone || "—"}
                            </p>
                            <div className="flex gap-2 mt-1.5">
                                <span className="text-[10px] px-2 py-0.5
                                    rounded-full bg-white/10 text-white/70
                                    font-medium">
                                    {report.userDetails.role}
                                </span>
                                <span className={`text-[10px] px-2 py-0.5
                                    rounded-full font-medium ${
                                    report.userDetails.active
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-red-500/20 text-red-400"
                                }`}>
                                    {report.userDetails.active
                                        ? "ACTIVE" : "INACTIVE"}
                                </span>
                            </div>
                        </div>
                        <div className="text-right shrink-0">
                            <p className="text-white/40 text-[10px]">Period</p>
                            <p className="text-white text-sm font-semibold">
                                {PERIODS.find(p =>
                                        p.value === report.period)?.label
                                    ?? report.period}
                            </p>
                            <p className="text-white/40 text-[10px] mt-0.5">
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
                            value={report.userDetails.accountCount.toString()}
                            sub={`${report.transactionCount} total`}
                            color="bg-[#1a1a2e] text-white"
                        />
                    </div>

                    {/* Tables */}
                    <div className="grid grid-cols-2 gap-4">

                        <Card className="bg-white border-gray-100">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-semibold
                                    text-[#1a1a2e]">
                                    Accounts ({report.accounts.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-2">
                                {report.accounts.length === 0 ? (
                                    <p className="text-xs text-gray-400
                                        text-center py-4">
                                        No accounts
                                    </p>
                                ) : (
                                    report.accounts.map(acc => (
                                        <div key={acc.id}
                                             className="flex items-center gap-3
                                            py-2 border-b border-gray-50
                                            last:border-0">
                                            <div className="w-8 h-8 rounded-lg
                                                bg-[#1a1a2e] flex items-center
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
                                                        text-gray-800">
                                                        {acc.providerName}
                                                    </p>
                                                    <span className={`text-[9px]
                                                        px-1.5 py-0.5
                                                        rounded-full font-medium
                                                        ${methodBadge[acc.paymentMethod]
                                                    ?? "bg-gray-100 text-gray-600"}`}>
                                                        {acc.paymentMethod}
                                                    </span>
                                                </div>
                                                <p className="text-[10px]
                                                    text-gray-400 font-mono">
                                                    {acc.accountNumber}
                                                </p>
                                            </div>
                                            <p className="text-xs font-bold
                                                text-[#1a1a2e] shrink-0">
                                                ৳ {Number(acc.currentBalance)
                                                .toLocaleString()}
                                            </p>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>

                        <Card className="bg-white border-gray-100">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-semibold
                                    text-[#1a1a2e]">
                                    Transactions ({report.transactions.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-2
                                max-h-72 overflow-y-auto">
                                {report.transactions.length === 0 ? (
                                    <p className="text-xs text-gray-400
                                        text-center py-4">
                                        No transactions in this period
                                    </p>
                                ) : (
                                    report.transactions.map(trx => (
                                        <div key={trx.id}
                                             className="flex items-center gap-3
                                            py-1.5 border-b border-gray-50
                                            last:border-0">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex
                                                    items-center gap-1.5">
                                                    <p className="text-xs
                                                        font-medium
                                                        text-gray-800 truncate">
                                                        {trx.itemName}
                                                    </p>
                                                    <span className={`text-[9px]
                                                        px-1.5 py-0.5
                                                        rounded-full font-semibold
                                                        shrink-0 ${typeBadge[trx.transactionType]
                                                    ?? "bg-gray-100 text-gray-600"}`}>
                                                        {trx.transactionType}
                                                    </span>
                                                </div>
                                                <p className="text-[10px]
                                                    text-gray-400">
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