"use client"

import { useState, useMemo } from "react"
import { useRouter }         from "next/navigation"
import { createAccount }     from "@/lib/services/accountService"
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogDescription,
} from "@/components/ui/dialog"

const PROVIDERS: Record<string, string[]> = {
    Bank: [
        "DBBL", "City Bank", "EBL", "Sonali Bank",
        "Dhaka Bank", "BRAC Bank", "Islami Bank",
        "Dutch-Bangla", "Standard Chartered",
    ],
    MFS:  ["bKash", "Nagad", "Rocket", "Upay"],
    Cash: ["Cash Wallet"],
}

const inputClass = `
    w-full border border-gray-300 rounded-md px-3 py-2 text-sm
    focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white
`

export default function AddAccountDialog() {
    const [open,    setOpen]    = useState(false)
    const [error,   setError]   = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const [form, setForm] = useState({
        paymentMethod:  "",
        providerName:   "",
        accountType:    "",
        accountNumber:  "",
        accountHolder:  "",
        nomineeName:    "",
        currency:       "BDT",
        initialBalance: "",
    })

    const providerOptions = useMemo(() =>
            form.paymentMethod ? PROVIDERS[form.paymentMethod] ?? [] : [],
        [form.paymentMethod]
    )

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target
        if (name === "paymentMethod") {
            // reset provider when method changes
            setForm(prev => ({
                ...prev,
                paymentMethod: value,
                providerName:  value === "Cash" ? "Cash Wallet" : "",
            }))
        } else {
            setForm(prev => ({ ...prev, [name]: value }))
        }
        setError("")
    }

    async function handleSubmit() {
        if (!form.paymentMethod)  return setError("Select a payment method")
        if (!form.providerName)   return setError("Select a provider")
        if (!form.accountNumber && form.paymentMethod !== "Cash")
            return setError("Account number is required")

        setLoading(true)
        try {
            await createAccount({
                paymentMethod:  form.paymentMethod,
                providerName:   form.providerName,
                accountType:    form.accountType  || "SAVINGS",
                accountNumber:  form.paymentMethod === "Cash"
                    ? "CASH-WALLET" : form.accountNumber,
                accountHolder:  form.accountHolder,
                nomineeName:    form.nomineeName,
                currency:       form.currency,
                initialBalance: Number(form.initialBalance) || 0,
            })
            setForm({
                paymentMethod: "", providerName:  "",
                accountType:   "", accountNumber: "",
                accountHolder: "", nomineeName:   "",
                currency: "BDT",  initialBalance: "",
            })
            setOpen(false)
            router.refresh()
        } catch (err: any) {
            setError(err.message || "Failed to create account")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="px-5 py-2 mr-2 font-bold rounded-xl bg-[#33450E] hover:animate-pulse text-[#DEDDCB]">
                Add Account
            </button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add New Account</DialogTitle>
                        <DialogDescription>
                            Fill in the details below to add a new account.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col gap-3 mt-4">

                        {/* 1. Payment Method — first */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">
                                Payment Method
                            </label>
                            <select name="paymentMethod"
                                    value={form.paymentMethod}
                                    onChange={handleChange}
                                    className={inputClass}>
                                <option value="">Select method</option>
                                <option value="Bank">Bank</option>
                                <option value="MFS">MFS (Mobile Banking)</option>
                                <option value="Cash">Cash Wallet</option>
                            </select>
                        </div>

                        {/* 2. Provider — depends on method */}
                        {form.paymentMethod && (
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">
                                    Provider
                                </label>
                                {form.paymentMethod === "Cash" ? (
                                    <input value="Cash Wallet"
                                           disabled
                                           className={`${inputClass} bg-gray-100 cursor-not-allowed`} />
                                ) : (
                                    <select name="providerName"
                                            value={form.providerName}
                                            onChange={handleChange}
                                            className={inputClass}>
                                        <option value="">Select provider</option>
                                        {providerOptions.map(p => (
                                            <option key={p} value={p}>{p}</option>
                                        ))}
                                    </select>
                                )}
                            </div>
                        )}

                        {/* 3. Account Type — only for Bank */}
                        {form.paymentMethod === "Bank" && (
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">
                                    Account Type
                                </label>
                                <select name="accountType"
                                        value={form.accountType}
                                        onChange={handleChange}
                                        className={inputClass}>
                                    <option value="">Select type</option>
                                    <option value="SAVINGS">Savings</option>
                                    <option value="CURRENT">Current</option>
                                </select>
                            </div>
                        )}

                        {/* 4. Account Number — hidden for Cash */}
                        {form.paymentMethod !== "Cash" && (
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">
                                    Account Number
                                </label>
                                <input name="accountNumber"
                                       value={form.accountNumber}
                                       onChange={handleChange}
                                       placeholder={
                                           form.paymentMethod === "MFS"
                                               ? "e.g. 01XXXXXXXXX"
                                               : "e.g. 0923987123"
                                       }
                                       className={inputClass} />
                            </div>
                        )}

                        {/* 5. Account Holder */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">
                                Account Holder
                            </label>
                            <input name="accountHolder"
                                   value={form.accountHolder}
                                   onChange={handleChange}
                                   placeholder="e.g. Karim Hossain"
                                   className={inputClass} />
                        </div>

                        {/* 6. Nominee — optional */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">
                                Nominee Name
                                <span className="text-gray-400 font-normal ml-1">
                                    (optional)
                                </span>
                            </label>
                            <input name="nomineeName"
                                   value={form.nomineeName}
                                   onChange={handleChange}
                                   placeholder="e.g. Rahim Uddin"
                                   className={inputClass} />
                        </div>

                        {/* 7. Initial Balance */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">
                                Initial Balance (৳)
                            </label>
                            <input name="initialBalance" type="number"
                                   value={form.initialBalance}
                                   onChange={handleChange}
                                   placeholder="e.g. 5000"
                                   className={inputClass} />
                        </div>

                        {error && (
                            <p className="text-xs text-red-600 font-medium bg-red-50 px-3 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button onClick={handleSubmit} disabled={loading}
                                className="w-full mt-2 py-2 bg-[#33450E] text-[#DEDDCB] font-bold rounded-lg hover:opacity-90 disabled:opacity-60">
                            {loading ? "Creating..." : "Submit"}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}