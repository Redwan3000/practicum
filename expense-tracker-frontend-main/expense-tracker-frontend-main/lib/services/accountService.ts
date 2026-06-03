import { serverFetch, clientFetch } from "@/lib/api"

export type Account = {
    id:             number
    userId:         number
    providerName:   string
    paymentMethod:  string
    accountType:    string
    accountNumber:  string
    accountHolder:  string
    nomineeName:    string
    currency:       string
    currentBalance: number
    status:         string
    createdAt:      string
}

// server component use
export async function getAccounts(method?: string): Promise<Account[]> {
    const query = method ? `?method=${method}` : ""
    return serverFetch<Account[]>(`/api/accounts${query}`)
}

// client component use
export async function createAccount(data: {
    providerName:   string
    paymentMethod:  string
    accountType:    string
    accountNumber:  string
    accountHolder:  string
    nomineeName:    string
    currency:       string
    initialBalance: number
}): Promise<Account> {
    return clientFetch<Account>("/api/accounts", {
        method: "POST",
        body:   JSON.stringify(data),
    })
}

// ✅ FIXED: Using clientFetch so it automatically includes the Base URL, Authorization token, and handles the 204 response.
export async function deleteAccount(id: number): Promise<void> {
    return clientFetch<void>(`/api/accounts/${id}`, {
        method: "DELETE",
    })

}


export async function updateAccount(id: number, data: {
    providerName:   string
    paymentMethod:  string
    accountType:    string
    accountNumber:  string
    accountHolder:  string
    nomineeName:    string
    currency:       string
    initialBalance: number
}): Promise<Account> {
    return clientFetch<Account>(`/api/accounts/${id}`, {
        method: "PUT",
        body:   JSON.stringify(data),
    })
}
