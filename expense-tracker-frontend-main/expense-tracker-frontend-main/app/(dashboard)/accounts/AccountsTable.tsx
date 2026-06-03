// "use client"
//
// import {useEffect, useState} from "react"
// import { Account }  from "@/lib/services/accountService"
// import { deleteAccount } from "@/lib/services/accountService"
// import { useRouter } from "next/navigation"
// import {
//     Table, TableBody, TableCell,
//     TableHead, TableHeader, TableRow,
// } from "@/components/ui/table"
// import {
//     Sheet, SheetContent, SheetHeader,
//     SheetTitle, SheetDescription,
// } from "@/components/ui/sheet"
//
// const methodBadge: Record<string, string> = {
//     Bank: "bg-green-100 text-green-800",
//     MFS:  "bg-blue-100  text-blue-800",
//     Cash: "bg-amber-100 text-amber-800",
// }
//
// const statusBadge: Record<string, string> = {
//     ACTIVE:    "bg-green-100  text-green-800",
//     INACTIVE:  "bg-gray-100   text-gray-600",
//     SUSPENDED: "bg-red-100    text-red-700",
//     PENDING:   "bg-yellow-100 text-yellow-800",
// }
//
// function DetailRow({ label, value }: { label: string; value: string }) {
//     return (
//         <div className="flex justify-between border-b pb-2">
//             <span className="text-sm font-semibold text-muted-foreground">
//                 {label}
//             </span>
//             <span className="text-sm">{value}</span>
//         </div>
//     )
// }
//
// export default function AccountsTable({
//                                           accounts: initialAccounts,
//                                       }: {
//     accounts: Account[]
// }) {
//     const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
//     const [selected, setSelected] = useState<Account | null>(null)
//     const router = useRouter()
//
//     useEffect(() => {
//         const test= async ()=>{
//             setAccounts(initialAccounts)
//         }
//         test();
//
//     }, [initialAccounts])
//
//     async function handleDelete(id: number) {
//         try {
//             await deleteAccount(id)
//             setAccounts(prev => prev.filter(a => a.id !== id))
//             setSelected(null)
//             router.refresh()
//         } catch (err: any) {
//             alert(err.message || "Failed to delete account")
//         }
//     }
//
//     return (
//         <>
//             <Table>
//                 <TableHeader>
//                     <TableRow className="bg-[#F2f2f2] font-extrabold">
//                         <TableHead className="text-center">Account ID</TableHead>
//                         <TableHead className="text-center">User ID</TableHead>
//                         <TableHead className="text-center">Provider</TableHead>
//                         <TableHead className="text-center">Method</TableHead>
//                         <TableHead className="text-center">Account Number</TableHead>
//                         <TableHead className="text-center">Balance</TableHead>
//                         <TableHead className="text-center">Status</TableHead>
//                         <TableHead className="text-center">Actions</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {accounts.length === 0 ? (
//                         <TableRow>
//                             <TableCell colSpan={8}
//                                        className="text-center py-12 text-muted-foreground">
//                                 No accounts found
//                             </TableCell>
//                         </TableRow>
//                     ) : (
//                         accounts.map((account) => (
//                             <TableRow key={account.id}>
//                                 <TableCell className="text-center">
//                                     {account.id}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     {account.userId}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     {account.providerName}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${methodBadge[account.paymentMethod] ?? "bg-gray-100 text-gray-700"}`}>
//                                         {account.paymentMethod}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center font-mono text-sm">
//                                     {account.accountNumber}
//                                 </TableCell>
//                                 <TableCell className="text-center font-semibold">
//                                     ৳ {Number(account.currentBalance).toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge[account.status] ?? "bg-gray-100 text-gray-700"}`}>
//                                         {account.status}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <button
//                                         onClick={() => setSelected(account)}
//                                         className="bg-[#33450E] border border-white/60 rounded-sm px-3 py-1 text-[12px] text-[#DEDDCB] hover:animate-pulse">
//                                         Details
//                                     </button>
//                                 </TableCell>
//                             </TableRow>
//                         ))
//                     )}
//                 </TableBody>
//             </Table>
//
//             <Sheet
//                 open={selected !== null}
//                 onOpenChange={(open) => { if (!open) setSelected(null) }}
//             >
//                 <SheetContent>
//                     <SheetHeader>
//                         <SheetTitle>Account Details</SheetTitle>
//                         <SheetDescription>
//                             Full information for this account
//                         </SheetDescription>
//                     </SheetHeader>
//
//                     {selected && (
//                         <div className="mt-6 flex flex-col gap-4 px-4">
//                             <DetailRow label="Account ID"
//                                        value={selected.id?.toString() ?? "-"} />
//                             <DetailRow label="Account Holder"
//                                        value={selected.accountHolder ?? "-"} />
//                             <DetailRow label="Account Number"
//                                        value={selected.accountNumber} />
//                             <DetailRow label="Provider"
//                                        value={selected.providerName} />
//                             <DetailRow label="Payment Method"
//                                        value={selected.paymentMethod} />
//                             <DetailRow label="Account Type"
//                                        value={selected.accountType ?? "-"} />
//                             <DetailRow label="Balance"
//                                        value={`৳ ${Number(selected.currentBalance).toLocaleString()}`} />
//                             <DetailRow label="Currency"
//                                        value={selected.currency ?? "BDT"} />
//                             <DetailRow label="Status"
//                                        value={selected.status} />
//                             <DetailRow label="Nominee"
//                                        value={selected.nomineeName ?? "-"} />
//                             <DetailRow label="Created At"
//                                        value={selected.createdAt ?? "-"} />
//
//                             <button
//                                 onClick={() => handleDelete(selected.id)}
//                                 className="mt-6 w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold">
//                                 Delete Account
//                             </button>
//                         </div>
//                     )}
//                 </SheetContent>
//             </Sheet>
//         </>
//     )
// }


"use client"

import { useEffect, useState } from "react"
import { Account, deleteAccount, updateAccount } from "@/lib/services/accountService"
import { useRouter } from "next/navigation"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"

const methodBadge: Record<string, string> = {
    Bank: "bg-green-100 text-green-800",
    MFS:  "bg-blue-100  text-blue-800",
    Cash: "bg-amber-100 text-amber-800",
}

const statusBadge: Record<string, string> = {
    ACTIVE:    "bg-green-100  text-green-800",
    INACTIVE:  "bg-gray-100   text-gray-600",
    SUSPENDED: "bg-red-100    text-red-700",
    PENDING:   "bg-yellow-100 text-yellow-800",
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">{label}</span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

export default function AccountsTable({
                                          accounts: initialAccounts,
                                      }: {
    accounts: Account[]
}) {
    const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
    const [selected, setSelected] = useState<Account | null>(null)

    // NEW: Edit State
    const [isEditing, setIsEditing] = useState(false)
    const [editForm,  setEditForm]  = useState<Partial<Account>>({})
    const [isSaving,  setIsSaving]  = useState(false)

    const router = useRouter()

    useEffect(() => {

        setAccounts(initialAccounts)
    }, [initialAccounts])

    const handleDelete = async (accountId: number) => {
        const confirmed = confirm(
            "This account will be deactivated and hidden from all views.\n" +
            "Your transaction history will be preserved. Continue?"
        )
        if (!confirmed) return

        try {
            await clientFetch(`/api/accounts/${accountId}`, { method: "DELETE" })
            // trigger a refresh — router.refresh() or refetch
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to deactivate account.")
        }
    }

    async function handleUpdate() {
        if (!selected) return
        setIsSaving(true)
        try {
            const updated = await updateAccount(selected.id, {
                // Fields the user can edit
                accountHolder: editForm.accountHolder  ?? selected.accountHolder,
                nomineeName:   editForm.nomineeName    ?? selected.nomineeName,
                accountType:   editForm.accountType    ?? selected.accountType,
                accountNumber: editForm.accountNumber  ?? selected.accountNumber,
                // Required by @NotBlank / @NotNull on AccountRequest — pass unchanged values
                providerName:  selected.providerName,
                paymentMethod: selected.paymentMethod,
                currency:      selected.currency,
                initialBalance: Number(selected.currentBalance),   // backend ignores this for balance, but validation needs it
            })
            setAccounts(prev => prev.map(a => a.id === selected.id ? updated : a))
            setSelected(updated)
            setIsEditing(false)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to update account")
        } finally {
            setIsSaving(false)
        }
    }



    const inputClass = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white"

    return (
        <>
            <Table>
                {/* ... (Keep your existing TableHeader and TableBody exactly as they were) ... */}
                <TableHeader>
                    <TableRow className="bg-[#F2f2f2] font-extrabold">
                        <TableHead className="text-center">Account ID</TableHead>
                        <TableHead className="text-center">User ID</TableHead>
                        <TableHead className="text-center">Provider</TableHead>
                        <TableHead className="text-center">Method</TableHead>
                        <TableHead className="text-center">Account Number</TableHead>
                        <TableHead className="text-center">Balance</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {accounts.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                                No accounts found
                            </TableCell>
                        </TableRow>
                    ) : (
                        accounts.map((account) => (
                            <TableRow key={account.id}>
                                <TableCell className="text-center">{account.id}</TableCell>
                                <TableCell className="text-center">{account.userId}</TableCell>
                                <TableCell className="text-center">{account.providerName}</TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${methodBadge[account.paymentMethod] ?? "bg-gray-100 text-gray-700"}`}>
                                        {account.paymentMethod}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center font-mono text-sm">{account.accountNumber}</TableCell>
                                <TableCell className="text-center font-semibold">
                                    ৳ {Number(account.currentBalance).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge[account.status] ?? "bg-gray-100 text-gray-700"}`}>
                                        {account.status}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <button
                                        onClick={() => setSelected(account)}
                                        className="bg-[#33450E] border border-white/60 rounded-sm px-3 py-1 text-[12px] text-[#DEDDCB] hover:animate-pulse">
                                        Details
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <Sheet
                open={selected !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelected(null)
                        setIsEditing(false)
                    }
                }}
            >
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>{isEditing ? "Edit Account" : "Account Details"}</SheetTitle>
                        <SheetDescription>
                            {isEditing ? "Modify account details below" : "Full information for this account"}
                        </SheetDescription>
                    </SheetHeader>

                    {selected && !isEditing && (
                        <div className="mt-6 flex flex-col gap-4 px-4">
                            <DetailRow label="Account ID"     value={selected.id?.toString() ?? "-"} />
                            <DetailRow label="Account Holder" value={selected.accountHolder ?? "-"} />
                            <DetailRow label="Account Number" value={selected.accountNumber} />
                            <DetailRow label="Provider"       value={selected.providerName} />
                            <DetailRow label="Payment Method" value={selected.paymentMethod} />
                            <DetailRow label="Account Type"   value={selected.accountType ?? "-"} />
                            <DetailRow label="Balance"        value={`৳ ${Number(selected.currentBalance).toLocaleString()}`} />
                            <DetailRow label="Currency"       value={selected.currency ?? "BDT"} />
                            <DetailRow label="Status"         value={selected.status} />
                            <DetailRow label="Nominee"        value={selected.nomineeName ?? "-"} />
                            <DetailRow label="Created At"     value={selected.createdAt ?? "-"} />

                            <div className="flex gap-2 mt-4">
                                <button
                                    onClick={() => {
                                        setEditForm(selected)
                                        setIsEditing(true)
                                    }}
                                    className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-semibold">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(selected.id)}
                                    className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold">
                                    Delete
                                </button>
                            </div>
                        </div>
                    )}

                    {selected && isEditing && (
                        <div className="mt-6 flex flex-col gap-3 px-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Account Holder</label>
                                <input
                                    value={editForm.accountHolder || ""}
                                    onChange={e => setEditForm({ ...editForm, accountHolder: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Account Number</label>
                                <input
                                    value={editForm.accountNumber || ""}
                                    onChange={e => setEditForm({ ...editForm, accountNumber: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                            {selected.paymentMethod === "Bank" && (
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Account Type</label>
                                    <select
                                        value={editForm.accountType || ""}
                                        onChange={e => setEditForm({ ...editForm, accountType: e.target.value })}
                                        className={inputClass}>
                                        <option value="SAVINGS">Savings</option>
                                        <option value="CURRENT">Current</option>
                                    </select>
                                </div>
                            )}
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Nominee Name</label>
                                <input
                                    value={editForm.nomineeName || ""}
                                    onChange={e => setEditForm({ ...editForm, nomineeName: e.target.value })}
                                    className={inputClass}
                                />
                            </div>

                            <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded mt-2 border border-gray-200">
                                Note: Balance, Method, and Provider cannot be edited after creation.
                            </p>

                            <div className="flex gap-2 mt-4">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="w-full py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-semibold">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    disabled={isSaving}
                                    className="w-full py-2 bg-[#33450E] text-[#DEDDCB] rounded-md hover:opacity-90 text-sm font-semibold disabled:opacity-50">
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </>
    )
}