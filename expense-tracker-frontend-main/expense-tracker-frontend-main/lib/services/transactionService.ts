import { serverFetch, clientFetch } from "@/lib/api"

export type Transaction = {
    id:                  number
    userId:              number
    accountId:           number
    accountNumber:       string
    providerName:        string
    paymentMethod:       string
    destinationAccountId?: number
    itemName:            string
    description:         string
    amount:              number
    date:                string
    transactionType:     "INCOME" | "EXPENSE" | "TRANSFER"
    category:            string
    createdAt:           string
}

export type PageResponse<T> = {
    content:       T[]
    currentPage:   number
    totalPages:    number
    totalElements: number
    pageSize:      number
}

// Inside transactionService.ts
export async function getTransactions(params: {
    type?:     string
    category?: string
    month?:    string
    keyword?:  string
    userId?:   number // 1. Add userId to the interface
    page?:     number
    size?:     number
}): Promise<PageResponse<Transaction>> {
    const q = new URLSearchParams()

    // 2. Only append if they exist AND are not "ALL"
    if (params.type && params.type !== "ALL")         q.set("type",     params.type)
    if (params.category && params.category !== "ALL") q.set("category", params.category)
    if (params.month && params.month !== "ALL")       q.set("month",    params.month)
    if (params.keyword)                               q.set("keyword",  params.keyword)
    if (params.userId)                                q.set("userId",   String(params.userId))

    q.set("page", String(params.page ?? 0))
    q.set("size", String(params.size ?? 13))
    return serverFetch<PageResponse<Transaction>>(
        `/api/transactions?${q.toString()}`
    )
}

export async function createTransaction(data: {
    itemName:        string
    description?:    string
    amount:          number
    date:            string
    transactionType: "INCOME" | "EXPENSE"
    category?:       string
    accountId:       number
}): Promise<Transaction> {
    return clientFetch<Transaction>("/api/transactions", {
        method: "POST",
        body:   JSON.stringify(data),
    })
}

export async function createTransfer(data: {
    itemName?:            string
    description?:         string
    amount:               number
    date:                 string
    accountId:            number
    destinationAccountId: number
}): Promise<Transaction> {
    return clientFetch<Transaction>("/api/transactions/transfer", {
        method: "POST",
        body:   JSON.stringify({
            ...data,
            transactionType: "TRANSFER",
            itemName: data.itemName || "Transfer",
        }),
    })
}

export async function deleteTransaction(id: number): Promise<void> {
    return clientFetch<void>(`/api/transactions/${id}`, {
        method: "DELETE",
    })
}

// Add this below your existing functions
export async function updateTransaction(id: number, data: Partial<Transaction>): Promise<Transaction> {
    return clientFetch<Transaction>(`/api/transactions/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    })
}