import { serverFetch, clientFetch } from "@/lib/api"
import { Account }     from "./accountService"
import { Transaction } from "./transactionService"
import { SubUser }     from "./subUserService"

export type AdminUser = {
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

export type AdminDashboard = {
    totalUsers:         number
    activeUsers:        number
    totalAccounts:      number
    flaggedAccounts:    number
    totalTransactions:  number
    totalVolume:        number
    topSpenders:        AdminUser[]
    flaggedAccountList: Account[]
    recentTransactions: Transaction[]
    cashFlowData:       { month: string; income: number; expense: number }[]
}

export type PageResponse<T> = {
    content:       T[]
    currentPage:   number
    totalPages:    number
    totalElements: number
    pageSize:      number
}

export async function getAdminDashboard(): Promise<AdminDashboard> {
    return serverFetch<AdminDashboard>("/api/admin/dashboard")
}

export async function getAllUsers(keyword?: string): Promise<AdminUser[]> {
    const q = keyword ? `?keyword=${encodeURIComponent(keyword)}` : ""
    return serverFetch<AdminUser[]>(`/api/admin/users${q}`)
}

export async function updateUserStatus(
    id: number, status: string
): Promise<AdminUser> {
    return clientFetch<AdminUser>(`/api/admin/users/${id}/status`, {
        method: "PATCH",
        body:   JSON.stringify({ status }),
    })
}

export async function getAllAdminAccounts(
    keyword?: string, page = 0, size = 15
): Promise<PageResponse<Account>> {
    const q = new URLSearchParams()
    if (keyword) q.set("keyword", keyword)
    q.set("page", String(page))
    q.set("size", String(size))
    return serverFetch<PageResponse<Account>>(
        `/api/admin/accounts?${q.toString()}`
    )
}

export async function updateAdminAccountStatus(
    id: number, status: string
): Promise<Account> {
    return clientFetch<Account>(`/api/admin/accounts/${id}/status`, {
        method: "PATCH",
        body:   JSON.stringify({ status }),
    })
}

export async function getAllAdminTransactions(
    keyword?: string, page = 0, size = 15
): Promise<PageResponse<Transaction>> {
    const q = new URLSearchParams()
    if (keyword) q.set("keyword", keyword)
    q.set("page", String(page))
    q.set("size", String(size))
    return serverFetch<PageResponse<Transaction>>(
        `/api/admin/transactions?${q.toString()}`
    )
}

export async function adminDeleteTransaction(id: number): Promise<void> {
    return clientFetch<void>(`/api/admin/transactions/${id}`, {
        method: "DELETE",
    })
}

export async function getAllAdminSubUsers(): Promise<SubUser[]> {
    return serverFetch<SubUser[]>("/api/admin/subusers")
}

export async function updateAdminSubUserStatus(
    id: number, status: string
): Promise<SubUser> {
    return clientFetch<SubUser>(`/api/admin/subusers/${id}/status`, {
        method: "PATCH",
        body:   JSON.stringify({ status }),
    })
}

export async function getPlatformSettings(): Promise<Record<string, boolean>> {
    return serverFetch<Record<string, boolean>>("/api/admin/platform/settings")
}

export async function updatePlatformSettings(
    settings: Record<string, boolean>
): Promise<Record<string, boolean>> {
    return clientFetch<Record<string, boolean>>(
        "/api/admin/platform/settings", {
            method: "PUT",
            body:   JSON.stringify(settings),
        }
    )
}

export async function clearAllTransactions(
    password: string
): Promise<void> {
    return clientFetch<void>("/api/admin/platform/clear-transactions", {
        method: "POST",
        body:   JSON.stringify({ password }),
    })
}

export async function resetPlatformData(
    password: string
): Promise<void> {
    return clientFetch<void>("/api/admin/platform/reset", {
        method: "POST",
        body:   JSON.stringify({ password }),
    })
}