import { serverFetch } from "@/lib/api"
import { Account }     from "./accountService"

export type SubUserDashboard = {
    totalBalance:       number
    monthlyIncome:      number
    monthlyExpense:     number
    recentTransactions: any[]
    accounts:           Account[]
}

export type SpendingLimitInfo = {
    spendingLimit:  number | "none"
    monthlySpent:   number
    percentageUsed: number
}

export type SubUserPage<T> = {
    content:         T[]
    currentPage:     number
    totalPages:      number
    totalElements:   number
    pageSize:        number
}

export async function getSubUserDashboard(): Promise<SubUserDashboard> {
    return serverFetch<SubUserDashboard>("/api/subuser/dashboard")
}

export async function getSubUserAccounts(): Promise<Account[]> {
    return serverFetch<Account[]>("/api/subuser/accounts")
}

export async function getSubUserTransactions(page = 0, size = 13): Promise<SubUserPage<any>> {
    return serverFetch<SubUserPage<any>>(`/api/subuser/transactions?page=${page}&size=${size}`)
}

export async function getSubUserSpendingLimit(): Promise<SpendingLimitInfo> {
    return serverFetch<SpendingLimitInfo>("/api/subuser/spending-limit")
}