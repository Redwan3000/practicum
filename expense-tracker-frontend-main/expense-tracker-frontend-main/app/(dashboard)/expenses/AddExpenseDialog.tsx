"use client"

import { useState, useMemo }   from "react"
import { useRouter }           from "next/navigation"
import { createTransaction,
    createTransfer }      from "@/lib/services/transactionService"
import { Account }             from "@/lib/services/accountService"
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogDescription,
} from "@/components/ui/dialog"

const CATEGORIES = [
    "FOOD","GROCERY","CLOTHING","TRANSPORT",
    "UTILITIES","HEALTH","EDUCATION","OTHER",
]
const INCOME_CATEGORIES = [
    "OTHER","FOOD","UTILITIES","HEALTH","EDUCATION",
]
const METHODS = ["Bank","MFS","Cash"]

type TxType = "EXPENSE" | "INCOME" | "TRANSFER"

const inputClass  = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#33450E]"
const selectClass = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white"

export default function AddExpenseDialog({
                                             accounts,
                                         }: {
    accounts: Account[]
}) {
    const [open,    setOpen]    = useState(false)
    const [error,   setError]   = useState("")
    const [loading, setLoading] = useState(false)
    const [txType,  setTxType]  = useState<TxType>("EXPENSE")
    const router = useRouter()

    // EXPENSE / INCOME state
    const [form, setForm] = useState({
        itemName:      "",
        sourceName:    "",
        description:   "",
        amount:        "",
        date:          "",
        category:      "OTHER",
        paymentMethod: "",
        accountId:     "",
    })

    // TRANSFER state
    const [transfer, setTransfer] = useState({
        fromAccountId: "",
        toAccountId:   "",
        amount:        "",
        date:          "",
        description:   "",
    })

    const filteredAccounts = useMemo(() =>
            form.paymentMethod
                ? accounts.filter(a =>
                    a.paymentMethod === form.paymentMethod &&
                    a.status === "ACTIVE")
                : [],
        [form.paymentMethod, accounts]
    )

    const selectedAccount = useMemo(() =>
            filteredAccounts.find(a => a.id === Number(form.accountId)) ?? null,
        [form.accountId, filteredAccounts]
    )

    const transferFromAccount = useMemo(() =>
            accounts.find(a => a.id === Number(transfer.fromAccountId)) ?? null,
        [transfer.fromAccountId, accounts]
    )

    const toAccountOptions = useMemo(() =>
            accounts.filter(a =>
                a.id !== Number(transfer.fromAccountId) &&
                a.status === "ACTIVE"),
        [transfer.fromAccountId, accounts]
    )

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target
        if (name === "paymentMethod") {
            setForm(prev => ({ ...prev, paymentMethod: value, accountId: "" }))
        } else {
            setForm(prev => ({ ...prev, [name]: value }))
        }
        setError("")
    }

    function handleTransferChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target
        if (name === "fromAccountId") {
            setTransfer(prev => ({ ...prev, fromAccountId: value, toAccountId: "" }))
        } else {
            setTransfer(prev => ({ ...prev, [name]: value }))
        }
        setError("")
    }

    function resetAll() {
        setForm({
            itemName: "", sourceName: "", description: "",
            amount: "", date: "", category: "OTHER",
            paymentMethod: "", accountId: "",
        })
        setTransfer({
            fromAccountId: "", toAccountId: "",
            amount: "", date: "", description: "",
        })
        setError("")
    }

    async function handleSubmit() {
        setLoading(true)
        setError("")

        try {
            if (txType === "TRANSFER") {
                if (!transfer.fromAccountId) return setError("Select source account")
                if (!transfer.toAccountId)   return setError("Select destination account")
                if (!transfer.amount)        return setError("Amount is required")
                if (!transfer.date)          return setError("Date is required")

                await createTransfer({
                    accountId:            Number(transfer.fromAccountId),
                    destinationAccountId: Number(transfer.toAccountId),
                    amount:               Number(transfer.amount),
                    date:                 transfer.date,
                    description:          transfer.description || undefined,
                    itemName:             "Transfer",
                })
            } else {
                if (txType === "EXPENSE" && !form.itemName)
                    return setError("Item name is required")
                if (txType === "INCOME" && !form.sourceName)
                    return setError("Income source is required")
                if (!form.amount)        return setError("Amount is required")
                if (!form.date)          return setError("Date is required")
                if (!form.paymentMethod) return setError("Select payment method")
                if (!form.accountId)     return setError("Select account")

                await createTransaction({
                    itemName:        txType === "INCOME"
                        ? form.sourceName
                        : form.itemName,
                    description:     form.description || undefined,
                    amount:          Number(form.amount),
                    date:            form.date,
                    transactionType: txType,
                    category:        form.category,
                    accountId:       Number(form.accountId),
                })
            }

            resetAll()
            setOpen(false)
            router.refresh()
        } catch (err: any) {
            setError(err.message || "Failed to create transaction")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <button onClick={() => setOpen(true)}
                    className="px-5 py-2 mr-2 font-bold rounded-xl bg-[#33450E] hover:animate-pulse text-[#DEDDCB]">
                Add Transaction
            </button>

            <Dialog open={open} onOpenChange={(v) => {
                setOpen(v)
                if (!v) resetAll()
            }}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add Transaction</DialogTitle>
                        <DialogDescription>
                            Select type and fill in the details.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col gap-4 mt-2">

                        {/* Type selector */}
                        <div className="grid grid-cols-3 gap-2">
                            {(["EXPENSE","INCOME","TRANSFER"] as TxType[]).map(t => (
                                <button key={t}
                                        onClick={() => { setTxType(t); resetAll() }}
                                        className={`py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                                            txType === t
                                                ? t === "EXPENSE"  ? "bg-red-600    border-red-600    text-white"
                                                    : t === "INCOME"   ? "bg-green-700  border-green-700  text-white"
                                                        :                    "bg-blue-700   border-blue-700   text-white"
                                                : "border-gray-200 text-gray-500 hover:border-gray-300"
                                        }`}>
                                    {t}
                                </button>
                            ))}
                        </div>

                        {/* ── EXPENSE form ── */}
                        {txType === "EXPENSE" && (
                            <>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Item Name</label>
                                    <input name="itemName" value={form.itemName}
                                           onChange={handleChange}
                                           placeholder="e.g. Grocery Shopping"
                                           className={inputClass} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Description</label>
                                    <input name="description" value={form.description}
                                           onChange={handleChange}
                                           placeholder="e.g. Weekly groceries"
                                           className={inputClass} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Amount (৳)</label>
                                        <input name="amount" type="number"
                                               value={form.amount}
                                               onChange={handleChange}
                                               placeholder="e.g. 1500"
                                               className={inputClass} />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Date</label>
                                        <input name="date" type="date"
                                               value={form.date}
                                               onChange={handleChange}
                                               className={inputClass} />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Category</label>
                                    <select name="category" value={form.category}
                                            onChange={handleChange} className={selectClass}>
                                        {CATEGORIES.map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Payment Method</label>
                                    <select name="paymentMethod"
                                            value={form.paymentMethod}
                                            onChange={handleChange}
                                            className={selectClass}>
                                        <option value="">Select method</option>
                                        {METHODS.map(m => (
                                            <option key={m} value={m}>{m}</option>
                                        ))}
                                    </select>
                                </div>
                                {form.paymentMethod && (
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Account</label>
                                        {filteredAccounts.length === 0 ? (
                                            <p className="text-xs text-red-600 py-2">
                                                No active {form.paymentMethod} accounts
                                            </p>
                                        ) : (
                                            <select name="accountId"
                                                    value={form.accountId}
                                                    onChange={handleChange}
                                                    className={selectClass}>
                                                <option value="">Select account</option>
                                                {filteredAccounts.map(a => (
                                                    <option key={a.id} value={a.id}>
                                                        {a.providerName} — {a.accountNumber}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                        {selectedAccount && (
                                            <div className="flex items-center justify-between mt-1 px-3 py-2 bg-[#33450E]/10 rounded-lg">
                                                <span className="text-xs text-[#33450E] font-medium">
                                                    Available balance
                                                </span>
                                                <span className="text-sm font-bold text-[#33450E]">
                                                    ৳ {Number(selectedAccount.currentBalance).toLocaleString()}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </>
                        )}

                        {/* ── INCOME form ── */}
                        {txType === "INCOME" && (
                            <>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">
                                        Income Source
                                    </label>
                                    <input name="sourceName" value={form.sourceName}
                                           onChange={handleChange}
                                           placeholder="e.g. Monthly Salary, Freelance, Business"
                                           className={inputClass} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Description</label>
                                    <input name="description" value={form.description}
                                           onChange={handleChange}
                                           placeholder="e.g. Salary for May 2026"
                                           className={inputClass} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Amount (৳)</label>
                                        <input name="amount" type="number"
                                               value={form.amount}
                                               onChange={handleChange}
                                               placeholder="e.g. 25000"
                                               className={inputClass} />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Date</label>
                                        <input name="date" type="date"
                                               value={form.date}
                                               onChange={handleChange}
                                               className={inputClass} />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Payment Method</label>
                                    <select name="paymentMethod"
                                            value={form.paymentMethod}
                                            onChange={handleChange}
                                            className={selectClass}>
                                        <option value="">Select method</option>
                                        {METHODS.map(m => (
                                            <option key={m} value={m}>{m}</option>
                                        ))}
                                    </select>
                                </div>
                                {form.paymentMethod && (
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">
                                            Credit to Account
                                        </label>
                                        {filteredAccounts.length === 0 ? (
                                            <p className="text-xs text-red-600 py-2">
                                                No active {form.paymentMethod} accounts
                                            </p>
                                        ) : (
                                            <select name="accountId"
                                                    value={form.accountId}
                                                    onChange={handleChange}
                                                    className={selectClass}>
                                                <option value="">Select account</option>
                                                {filteredAccounts.map(a => (
                                                    <option key={a.id} value={a.id}>
                                                        {a.providerName} — {a.accountNumber}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                        {selectedAccount && (
                                            <div className="flex items-center justify-between mt-1 px-3 py-2 bg-green-50 rounded-lg">
                                                <span className="text-xs text-green-700 font-medium">
                                                    Current balance
                                                </span>
                                                <span className="text-sm font-bold text-green-700">
                                                    ৳ {Number(selectedAccount.currentBalance).toLocaleString()}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </>
                        )}

                        {/* ── TRANSFER form ── */}
                        {txType === "TRANSFER" && (
                            <>
                                <p className="text-xs text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
                                    Transfer moves money between your own accounts.
                                    It does not affect your income or expense totals.
                                </p>

                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">
                                        From Account
                                    </label>
                                    <select name="fromAccountId"
                                            value={transfer.fromAccountId}
                                            onChange={handleTransferChange}
                                            className={selectClass}>
                                        <option value="">Select source account</option>
                                        {accounts.filter(a => a.status === "ACTIVE").map(a => (
                                            <option key={a.id} value={a.id}>
                                                {a.providerName} ({a.paymentMethod}) — ৳ {Number(a.currentBalance).toLocaleString()}
                                            </option>
                                        ))}
                                    </select>
                                    {transferFromAccount && (
                                        <div className="flex items-center justify-between mt-1 px-3 py-2 bg-[#33450E]/10 rounded-lg">
                                            <span className="text-xs text-[#33450E] font-medium">
                                                Available
                                            </span>
                                            <span className="text-sm font-bold text-[#33450E]">
                                                ৳ {Number(transferFromAccount.currentBalance).toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">
                                        To Account
                                    </label>
                                    <select name="toAccountId"
                                            value={transfer.toAccountId}
                                            onChange={handleTransferChange}
                                            className={selectClass}
                                            disabled={!transfer.fromAccountId}>
                                        <option value="">Select destination account</option>
                                        {toAccountOptions.map(a => (
                                            <option key={a.id} value={a.id}>
                                                {a.providerName} ({a.paymentMethod}) — ৳ {Number(a.currentBalance).toLocaleString()}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Amount (৳)</label>
                                        <input name="amount" type="number"
                                               value={transfer.amount}
                                               onChange={handleTransferChange}
                                               placeholder="e.g. 5000"
                                               className={inputClass} />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-sm font-semibold">Date</label>
                                        <input name="date" type="date"
                                               value={transfer.date}
                                               onChange={handleTransferChange}
                                               className={inputClass} />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">
                                        Note
                                        <span className="text-gray-400 font-normal ml-1">
                                            (optional)
                                        </span>
                                    </label>
                                    <input name="description"
                                           value={transfer.description}
                                           onChange={handleTransferChange}
                                           placeholder="e.g. Moving to savings"
                                           className={inputClass} />
                                </div>
                            </>
                        )}

                        {error && (
                            <p className="text-xs text-red-600 font-semibold bg-red-50 px-3 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button onClick={handleSubmit} disabled={loading}
                                className={`w-full mt-1 py-2 font-bold rounded-lg hover:opacity-90 disabled:opacity-60 text-white transition-all ${
                                    txType === "EXPENSE"  ? "bg-red-600"   :
                                        txType === "INCOME"   ? "bg-green-700" :
                                            "bg-blue-700"
                                }`}>
                            {loading
                                ? "Processing..."
                                : txType === "TRANSFER"
                                    ? "Transfer Money"
                                    : `Add ${txType}`
                            }
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}