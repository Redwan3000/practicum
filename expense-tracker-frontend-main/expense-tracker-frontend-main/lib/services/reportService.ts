import { serverFetch } from "@/lib/api"
import { Transaction } from "./transactionService"

export type ReportData = {
    totalIncome:       number
    totalExpense:      number
    netSavings:        number
    transactionCount:  number
    incomeCount:       number
    expenseCount:      number
    transactions:      Transaction[]
    categoryBreakdown: Record<string, number>
    dailyData:         { date: number; income: number; expense: number }[]
}

export async function getReport(params: {
    month?:    string
    type?:     string
    category?: string
    memberId?: string
}): Promise<ReportData> {
    const q = new URLSearchParams()
    if (params.month)    q.set("month",    params.month)
    if (params.type)     q.set("type",     params.type)
    if (params.category) q.set("category", params.category)
    if (params.memberId) q.set("memberId", params.memberId)

    return serverFetch<ReportData>(`/api/reports?${q.toString()}`)
}