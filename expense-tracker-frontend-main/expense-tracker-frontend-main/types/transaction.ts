export type TransactionCategory =
    | "FOOD"
    | "GROCERY"
    | "CLOTHING"
    | "TRANSPORT"
    | "UTILITIES"
    | "HEALTH"
    | "EDUCATION"
    | "OTHER"

export type TransactionType = "EXPENSE" | "INCOME" | "TRANSFER"

export type Transaction = {
    id: number
    userId: number
    amount: number
    itemName: string
    description: string
    date: string
    invoicePath: string | null
    createdAt: string
    updatedAt: string
    accountId: number
    accountNumber: string
    providerName: string
    paymentMethod: string
    transactionType: TransactionType
    category: TransactionCategory   // 👈 new field
}