"use client"

import { Transaction } from "@/types/transaction"

export default function ReportExport({
                                         transactions,
                                         month,
                                         totalIncome,
                                         totalExpense,
                                         netSavings,
                                     }: {
    transactions:  Transaction[]
    month:         string
    totalIncome:   number
    totalExpense:  number
    netSavings:    number
}) {
    async function exportPDF() {
        const { default: jsPDF } = await import("jspdf")
        const { default: autoTable } = await import("jspdf-autotable")

        const doc = new jsPDF()

        // Header
        doc.setFontSize(20)
        doc.setTextColor(51, 69, 14)
        doc.text("Haltrack — Transaction Report", 14, 20)

        doc.setFontSize(11)
        doc.setTextColor(100)
        doc.text(`Period: ${month === "ALL" ? "All time" : month}`, 14, 30)
        doc.text(`Generated: ${new Date().toLocaleDateString("en-GB")}`, 14, 37)

        // Summary box
        doc.setFontSize(11)
        doc.setTextColor(51, 69, 14)
        doc.text(`Total Income:   ৳ ${totalIncome.toLocaleString()}`, 14, 50)
        doc.text(`Total Expense:  ৳ ${totalExpense.toLocaleString()}`, 14, 57)
        doc.text(`Net Savings:    ৳ ${netSavings.toLocaleString()}`, 14, 64)
        doc.text(`Transactions:   ${transactions.length}`, 14, 71)

        // Table
        autoTable(doc, {
            startY: 80,
            head: [["Date", "Item", "Category", "Type", "Provider", "Method", "Amount"]],
            body: transactions.map(t => [
                t.date,
                t.itemName,
                t.category,
                t.transactionType,
                t.providerName,
                t.paymentMethod,
                `৳ ${t.amount.toLocaleString()}`,
            ]),
            headStyles: {
                fillColor:  [51, 69, 14],
                textColor:  [222, 221, 203],
                fontStyle:  "bold",
                fontSize:   9,
            },
            bodyStyles:  { fontSize: 8, textColor: [50, 50, 50] },
            alternateRowStyles: { fillColor: [245, 244, 238] },
            columnStyles: {
                0: { cellWidth: 22 },
                6: { halign: "right" },
            },
        })

        doc.save(`haltrack-report-${month}.pdf`)
    }

    async function exportCSV() {
        const headers = ["Date", "Item", "Category", "Type", "Provider", "Method", "Amount"]
        const rows = transactions.map(t => [
            t.date,
            t.itemName,
            t.category,
            t.transactionType,
            t.providerName,
            t.paymentMethod,
            t.amount.toString(),
        ])

        const csv = [headers, ...rows]
            .map(row => row.map(cell => `"${cell}"`).join(","))
            .join("\n")

        const blob = new Blob([csv], { type: "text/csv" })
        const url  = URL.createObjectURL(blob)
        const a    = document.createElement("a")
        a.href     = url
        a.download = `haltrack-report-${month}.csv`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="flex gap-2">
            <button
                onClick={exportPDF}
                className="flex items-center gap-2 px-4 py-2 bg-[#33450E] text-[#DEDDCB] text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
                ↓ Export PDF
            </button>
            <button
                onClick={exportCSV}
                className="flex items-center gap-2 px-4 py-2 border-2 border-[#33450E]/30 text-[#33450E] text-sm font-semibold rounded-xl hover:bg-[#33450E]/10 transition-colors"
            >
                ↓ Export CSV
            </button>
        </div>
    )
}