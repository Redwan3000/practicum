export type AccountStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED" | "PENDING"

export type Account = {
    accountId: number
    currency: string
    accountType: string
    paymentMethod: string
    accountNumber: string
    nomineeName: string
    providerName: string
    currentBalance: number
    lastBalanceUpdatedAt: string
    accountHolder: string
    userId: number
    createdAt: string
    updatedAt: string
    status: AccountStatus
}