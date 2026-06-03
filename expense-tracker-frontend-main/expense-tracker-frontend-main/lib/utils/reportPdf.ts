export type ReportData = {
    userId:           number
    fullName:         string
    email:            string
    phone:            string
    role:             string
    totalIncome:      number
    totalExpense:     number
    netSavings:       number
    transactionCount: number
    incomeCount:      number
    expenseCount:     number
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
    period: string
    type:   string
    from:   string
    to:     string
}

const PERIOD_LABEL: Record<string, string> = {
    THIS_MONTH:    "This Month",
    LAST_6_MONTHS: "Last 6 Months",
    LAST_YEAR:     "Last 1 Year",
}

export async function exportReportPDF(report: ReportData) {
    const { default: jsPDF }    = await import("jspdf")
    const { default: autoTable } = await import("jspdf-autotable")

    const doc    = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
    const PAGE_W = 210
    const MARGIN = 14
    const COL_W  = PAGE_W - MARGIN * 2
    const DARK   = [26, 26, 46]   as [number,number,number]
    const GREEN  = [21, 128, 61]  as [number,number,number]
    const RED    = [185, 28, 28]  as [number,number,number]
    const MUTED  = [107, 114, 128]as [number,number,number]
    const LIGHT  = [249, 250, 251]as [number,number,number]

    let y = 14

    // Header
    doc.setFillColor(...DARK)
    doc.rect(0, 0, PAGE_W, 22, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(13)
    doc.setTextColor(255, 255, 255)
    doc.text("HALTRACK", MARGIN, 10)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.setTextColor(200, 200, 220)
    doc.text("Personal Report", MARGIN, 16)
    doc.text(
        `Generated: ${new Date().toLocaleDateString("en-GB", {
            day: "2-digit", month: "short", year: "numeric",
        })}`,
        PAGE_W - MARGIN, 16,
        { align: "right" }
    )

    y = 32

    // User block
    doc.setFillColor(...LIGHT)
    doc.roundedRect(MARGIN, y, COL_W, 28, 2, 2, "F")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.setTextColor(...DARK)
    doc.text(report.fullName || "—", MARGIN + 4, y + 8)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.setTextColor(...MUTED)
    doc.text(
        `${report.email}   ·   ${report.phone || "—"}   ·   ${report.role}`,
        MARGIN + 4, y + 15
    )
    doc.text(
        `User ID: #${report.userId}   ·   Period: ${PERIOD_LABEL[report.period] ?? report.period}   ·   Type: ${report.type || "ALL"}   ·   ${report.from} → ${report.to}`,
        MARGIN + 4, y + 21
    )

    y += 36

    // Summary boxes
    const boxes = [
        { label: "Income",       value: `BDT ${Number(report.totalIncome).toLocaleString()}`,  bg: [240,253,244] as [number,number,number], fg: GREEN },
        { label: "Expense",      value: `BDT ${Number(report.totalExpense).toLocaleString()}`, bg: [254,242,242] as [number,number,number], fg: RED   },
        { label: "Net Savings",  value: `BDT ${Number(report.netSavings).toLocaleString()}`,   bg: [239,246,255] as [number,number,number], fg: [29,78,216]  as [number,number,number] },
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

    // Accounts table
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9)
    doc.setTextColor(...DARK)
    doc.text("Accounts", MARGIN, y)
    y += 4

    autoTable(doc, {
        startY: y,
        margin: { left: MARGIN, right: MARGIN },
        head:   [["Provider", "Method", "Account No.", "Balance", "Status"]],
        body:   report.accounts.map(a => [
            a.providerName,
            a.paymentMethod,
            a.accountNumber,
            `BDT ${Number(a.currentBalance).toLocaleString()}`,
            a.status,
        ]),
        headStyles:         { fillColor: DARK, textColor: [255,255,255], fontSize: 7, fontStyle: "bold", cellPadding: 3 },
        bodyStyles:         { fontSize: 7.5, cellPadding: 3, textColor: [55,65,81] },
        alternateRowStyles: { fillColor: LIGHT },
        columnStyles:       { 3: { halign: "right" } },
        tableLineColor:     [229,231,235],
        tableLineWidth:     0.1,
    })

    y = (doc as any).lastAutoTable.finalY + 10

    // Transactions table
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9)
    doc.setTextColor(...DARK)
    doc.text(`Transactions (${report.from} → ${report.to})`, MARGIN, y)
    y += 4

    autoTable(doc, {
        startY: y,
        margin: { left: MARGIN, right: MARGIN },
        head:   [["Item", "Type", "Category", "Provider", "Date", "Amount"]],
        body:   report.transactions.map(t => [
            t.itemName,
            t.transactionType,
            t.category,
            t.providerName,
            t.date,
            `${t.transactionType === "EXPENSE" ? "-" : "+"}BDT ${Number(t.amount).toLocaleString()}`,
        ]),
        headStyles:         { fillColor: DARK, textColor: [255,255,255], fontSize: 7, fontStyle: "bold", cellPadding: 3 },
        bodyStyles:         { fontSize: 7, cellPadding: 3, textColor: [55,65,81] },
        alternateRowStyles: { fillColor: LIGHT },
        columnStyles:       { 5: { halign: "right" } },
        didParseCell: (data) => {
            if (data.section === "body") {
                if (data.column.index === 1) {
                    const v = String(data.cell.raw)
                    data.cell.styles.textColor =
                        v === "EXPENSE"  ? RED   :
                            v === "INCOME"   ? GREEN :
                                [29,78,216]
                }
                if (data.column.index === 5) {
                    data.cell.styles.textColor =
                        String(data.cell.raw).startsWith("-") ? RED : GREEN
                }
            }
        },
        tableLineColor: [229,231,235],
        tableLineWidth: 0.1,
    })

    // Footer
    const pageCount = (doc as any).internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFillColor(...DARK)
        doc.rect(0, 287, PAGE_W, 10, "F")
        doc.setFont("helvetica", "normal")
        doc.setFontSize(6)
        doc.setTextColor(180, 180, 200)
        doc.text("Haltrack · Personal Finance Report", MARGIN, 293)
        doc.text(`Page ${i} of ${pageCount}`, PAGE_W - MARGIN, 293, { align: "right" })
    }

    doc.save(
        `haltrack-report-${report.fullName.replace(/\s+/g, "-").toLowerCase()}-${report.from}.pdf`
    )
}