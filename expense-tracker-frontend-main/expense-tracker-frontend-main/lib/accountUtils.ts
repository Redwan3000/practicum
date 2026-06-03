
import { Dummy_Accounts } from "@/data/accounts"

export function getAccountsByMethod(userId: number, method: string) {
    return Dummy_Accounts.filter(
        a => a.userId === userId && a.paymentMethod === method && a.status === "ACTIVE"
    )
}

export function updateAccountBalance(accountId: number, amount: number, type: "INCOME" | "EXPENSE" | "TRANSFER") {
    const account = Dummy_Accounts.find(a => a.accountId === accountId)
    if (!account) return false

    if (type === "INCOME") {
        account.currentBalance += amount
    } else if (type === "EXPENSE" || type === "TRANSFER") {
        if (account.currentBalance < amount) return false  // insufficient balance
        account.currentBalance -= amount
    }
    return true
}