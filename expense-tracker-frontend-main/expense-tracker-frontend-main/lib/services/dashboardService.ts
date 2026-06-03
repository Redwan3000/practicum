import { serverFetch } from "@/lib/api"
import { Account }     from "./accountService"
import { Transaction } from "./transactionService"
import { SubUser }     from "./subUserService"

export type DashboardData = {
    totalBalance:       number
    monthlyIncome:      number
    monthlyExpense:     number
    savingsRate:        number
    recentTransactions: Transaction[]
    accounts:           Account[]
    members:            SubUser[]
    cashFlowData:       { month: string; income: number; expense: number }[]
}

export async function getDashboard(): Promise<DashboardData> {
    return serverFetch<DashboardData>("/api/dashboard")
}