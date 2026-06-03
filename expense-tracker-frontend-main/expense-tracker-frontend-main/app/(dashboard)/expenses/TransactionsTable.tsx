// "use client"
//
// import {useEffect, useState} from "react"
// import {useRouter} from "next/navigation"
// import {Transaction} from "@/lib/services/transactionService"
// import {deleteTransaction} from "@/lib/services/transactionService"
// import {
//     Table, TableBody, TableCell,
//     TableHead, TableHeader, TableRow,
// } from "@/components/ui/table"
// import {
//     Sheet, SheetContent, SheetHeader,
//     SheetTitle, SheetDescription,
// } from "@/components/ui/sheet"
//
// function TypeBadge({type}: { type: string }) {
//     const styles: Record<string, string> = {
//         EXPENSE: "bg-red-100   text-red-700",
//         INCOME: "bg-green-100 text-green-800",
//         TRANSFER: "bg-blue-100  text-blue-700",
//     }
//     return (
//         <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[type] ?? "bg-gray-100 text-gray-600"}`}>
//             {type}
//         </span>
//     )
// }
//
// const catBadge: Record<string, string> = {
//     FOOD: "bg-orange-100 text-orange-800",
//     GROCERY: "bg-lime-100   text-lime-800",
//     CLOTHING: "bg-purple-100 text-purple-800",
//     TRANSPORT: "bg-pink-100   text-pink-800",
//     UTILITIES: "bg-cyan-100   text-cyan-800",
//     HEALTH: "bg-rose-100   text-rose-800",
//     EDUCATION: "bg-indigo-100 text-indigo-800",
//     OTHER: "bg-gray-100   text-gray-600",
// }
//
// function DetailRow({label, value}: { label: string; value: string }) {
//     return (
//         <div className="flex justify-between border-b pb-2">
//             <span className="text-sm font-semibold text-muted-foreground">{label}</span>
//             <span className="text-sm">{value}</span>
//         </div>
//     )
// }
//
// export default function TransactionsTable({
//                                               transactions: initialTransactions,
//                                           }: {
//     transactions: Transaction[]
// }) {
//     const [transactions, setTransactions] = useState(initialTransactions)
//     const [selected, setSelected] = useState<Transaction | null>(null)
//     const [deletingId, setDeletingId] = useState<number | null>(null)
//     const router = useRouter()
//
//     useEffect(() => {
//         const test = async () => {
//             setTransactions(initialTransactions)
//         }
//         test();
//     }, [initialTransactions])
//
//
//     async function handleDelete(id: number) {
//         setDeletingId(id)
//         try {
//             await deleteTransaction(id)
//             setTransactions(prev => prev.filter(t => t.id !== id))
//             setSelected(null)
//             router.refresh()
//         } catch (err: any) {
//             alert(err.message || "Failed to delete transaction")
//         } finally {
//             setDeletingId(null)
//         }
//     }
//
//     return (
//         <>
//             <Table>
//                 <TableHeader>
//                     <TableRow className="bg-[#F2f2f2] font-extrabold">
//                         <TableHead className="text-center">Trx ID</TableHead>
//                         <TableHead className="text-center">User ID</TableHead>
//                         <TableHead className="text-center">Item</TableHead>
//                         <TableHead className="text-center">Category</TableHead>
//                         <TableHead className="text-center">Type</TableHead>
//                         <TableHead className="text-center">Provider</TableHead>
//                         <TableHead className="text-center">Amount</TableHead>
//                         <TableHead className="text-center">Date</TableHead>
//                         <TableHead className="text-center">Actions</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {transactions.length === 0 ? (
//                         <TableRow>
//                             <TableCell colSpan={9}
//                                        className="text-center py-12 text-muted-foreground">
//                                 No transactions found
//                             </TableCell>
//                         </TableRow>
//                     ) : (
//                         transactions.map((trx) => (
//                             <TableRow key={trx.id}>
//                                 <TableCell className="text-center">{trx.id}</TableCell>
//                                 <TableCell className="text-center">{trx.userId}</TableCell>
//                                 <TableCell className="text-center">{trx.itemName}</TableCell>
//                                 <TableCell className="text-center">
//                                     <span
//                                         className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${catBadge[trx.category] ?? "bg-gray-100 text-gray-600"}`}>
//                                         {trx.category}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <TypeBadge type={trx.transactionType}/>
//                                 </TableCell>
//                                 <TableCell className="text-center">{trx.providerName}</TableCell>
//                                 <TableCell className={`text-center font-semibold ${
//                                     trx.transactionType === "INCOME" ? "text-green-700" :
//                                         trx.transactionType === "EXPENSE" ? "text-red-700" :
//                                             "text-blue-700"
//                                 }`}>
//                                     {trx.transactionType === "EXPENSE" ? "-" :
//                                         trx.transactionType === "INCOME" ? "+" : ""}
//                                     ৳ {Number(trx.amount).toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-center">{trx.date}</TableCell>
//                                 <TableCell className="text-center">
//                                     <button
//                                         onClick={() => setSelected(trx)}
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
//             <Sheet open={selected !== null}
//                    onOpenChange={(open) => {
//                        if (!open) setSelected(null)
//                    }}>
//                 <SheetContent>
//                     <SheetHeader>
//                         <SheetTitle>Transaction Details</SheetTitle>
//                         <SheetDescription>
//                             Full information for this transaction
//                         </SheetDescription>
//                     </SheetHeader>
//                     {selected && (
//                         <div className="mt-6 flex flex-col gap-4 px-4">
//                             <DetailRow label="Transaction ID" value={selected.id.toString()}/>
//                             <DetailRow label="Item" value={selected.itemName}/>
//                             <DetailRow label="Description" value={selected.description || "-"}/>
//                             <DetailRow label="Category" value={selected.category}/>
//                             <DetailRow label="Type" value={selected.transactionType}/>
//                             <DetailRow label="Amount" value={`৳ ${Number(selected.amount).toLocaleString()}`}/>
//                             <DetailRow label="Date" value={selected.date}/>
//                             <DetailRow label="Provider" value={selected.providerName}/>
//                             <DetailRow label="Method" value={selected.paymentMethod}/>
//                             <DetailRow label="Account No." value={selected.accountNumber}/>
//                             {selected.destinationAccountId && (
//                                 <DetailRow label="To Account ID"
//                                            value={selected.destinationAccountId.toString()}/>
//                             )}
//                             <DetailRow label="Created At" value={selected.createdAt || "-"}/>
//
//                             <button
//                                 disabled={deletingId === selected.id}
//                                 onClick={() => handleDelete(selected.id)}
//                                 className="mt-6 w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold disabled:opacity-50">
//                                 {deletingId === selected.id
//                                     ? "Deleting..." : "Delete Transaction"}
//                             </button>
//                         </div>
//                     )}
//                 </SheetContent>
//             </Sheet>
//         </>
//     )
// }



"use client"

import { useState, useEffect } from "react"
import { useRouter }           from "next/navigation"
import { Transaction, deleteTransaction, updateTransaction } from "@/lib/services/transactionService"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"
import {sort} from "eslint-config-next";

function TypeBadge({ type }: { type: string }) {
    const styles: Record<string, string> = {
        EXPENSE:  "bg-red-100   text-red-700",
        INCOME:   "bg-green-100 text-green-800",
        TRANSFER: "bg-blue-100  text-blue-700",
    }
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[type] ?? "bg-gray-100 text-gray-600"}`}>
            {type}
        </span>
    )
}

const catBadge: Record<string, string> = {
    FOOD:      "bg-orange-100 text-orange-800",
    GROCERY:   "bg-lime-100   text-lime-800",
    CLOTHING:  "bg-purple-100 text-purple-800",
    TRANSPORT: "bg-pink-100   text-pink-800",
    UTILITIES: "bg-cyan-100   text-cyan-800",
    HEALTH:    "bg-rose-100   text-rose-800",
    EDUCATION: "bg-indigo-100 text-indigo-800",
    OTHER:     "bg-gray-100   text-gray-600",
}

const CATEGORIES = ["FOOD", "GROCERY", "CLOTHING", "TRANSPORT", "UTILITIES", "HEALTH", "EDUCATION", "OTHER"]

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">{label}</span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

export default function TransactionsTable({
                                              transactions: initialTransactions,
                                          }: {
    transactions: Transaction[]
}) {
    const [transactions, setTransactions] = useState(initialTransactions)
    const [selected,     setSelected]     = useState<Transaction | null>(null)
    const [deletingId,   setDeletingId]   = useState<number | null>(null)

    // NEW: Edit State
    const [isEditing,    setIsEditing]    = useState(false)
    const [editForm,     setEditForm]     = useState<Partial<Transaction>>({})
    const [isSaving,     setIsSaving]     = useState(false)

    const router = useRouter()

    useEffect(() => {
        setTransactions(initialTransactions)

    }, [initialTransactions])

    async function handleDelete(id: number) {
        setDeletingId(id)
        try {
            await deleteTransaction(id)
            setTransactions(prev => prev.filter(t => t.id !== id))
            setSelected(null)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to delete transaction")
        } finally {
            setDeletingId(null)
        }
    }

    // NEW: Handle Update Submission
    async function handleUpdate() {
        if (!selected) return
        setIsSaving(true)
        try {
            const updated = await updateTransaction(selected.id, editForm)
            // Update local state for immediate UI feedback
            setTransactions(prev => prev.map(t => t.id === selected.id ? updated : t))
            setSelected(updated) // Update the sheet view
            setIsEditing(false)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to update transaction")
        } finally {
            setIsSaving(false)
        }
    }
console.log(transactions);
    const inputClass = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white"

    return (
        <>
            <Table>
                <TableHeader>
                    <TableRow className="bg-[#F2f2f2] font-extrabold">
                        <TableHead className="text-center">Trx ID</TableHead>
                        <TableHead className="text-center">User ID</TableHead>
                        <TableHead className="text-center">Item</TableHead>
                        <TableHead className="text-center">Category</TableHead>
                        <TableHead className="text-center">Type</TableHead>
                        <TableHead className="text-center">Provider</TableHead>
                        <TableHead className="text-center">Amount</TableHead>
                        <TableHead className="text-center">Date</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                                No transactions found
                            </TableCell>
                        </TableRow>
                    ) : (
                       transactions.map((trx) => (
                            <TableRow key={trx.id}>
                                <TableCell className="text-center">{trx.id}</TableCell>
                                <TableCell className="text-center">{trx.userId}</TableCell>
                                <TableCell className="text-center">{trx.itemName}</TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${catBadge[trx.category] ?? "bg-gray-100 text-gray-600"}`}>
                                        {trx.category}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <TypeBadge type={trx.transactionType} />
                                </TableCell>
                                <TableCell className="text-center">{trx.providerName}</TableCell>
                                <TableCell className={`text-center font-semibold ${
                                    trx.transactionType === "INCOME"   ? "text-green-700" :
                                        trx.transactionType === "EXPENSE"  ? "text-red-700"   :
                                            "text-blue-700"
                                }`}>
                                    {trx.transactionType === "EXPENSE" ? "-" : trx.transactionType === "INCOME" ? "+" : ""}
                                    ৳ {Number(trx.amount).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center">{trx.date}</TableCell>
                                <TableCell className="text-center">
                                    <button
                                        onClick={() => setSelected(trx)}
                                        className="bg-[#33450E] border border-white/60 rounded-sm px-3 py-1 text-[12px] text-[#DEDDCB] hover:animate-pulse">
                                        Details
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <Sheet open={selected !== null}
                   onOpenChange={(open) => {
                       if (!open) {
                           setSelected(null)
                           setIsEditing(false) // Reset edit mode on close
                       }
                   }}>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>{isEditing ? "Edit Transaction" : "Transaction Details"}</SheetTitle>
                        <SheetDescription>
                            {isEditing ? "Modify transaction details below" : "Full information for this transaction"}
                        </SheetDescription>
                    </SheetHeader>

                    {selected && !isEditing && (
                        <div className="mt-6 flex flex-col gap-4 px-4">
                            <DetailRow label="Transaction ID" value={selected.id.toString()} />
                            <DetailRow label="Item"           value={selected.itemName} />
                            <DetailRow label="Description"    value={selected.description || "-"} />
                            <DetailRow label="Category"       value={selected.category} />
                            <DetailRow label="Type"           value={selected.transactionType} />
                            <DetailRow label="Amount"         value={`৳ ${Number(selected.amount).toLocaleString()}`} />
                            <DetailRow label="Date"           value={selected.date} />
                            <DetailRow label="Provider"       value={selected.providerName} />
                            <DetailRow label="Method"         value={selected.paymentMethod} />
                            <DetailRow label="Account No."    value={selected.accountNumber} />

                            <div className="flex gap-2 mt-4">
                                <button
                                    onClick={() => {
                                        setEditForm(selected)
                                        setIsEditing(true)
                                    }}
                                    disabled={selected.transactionType === "TRANSFER"}
                                    className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                                    {selected.transactionType === "TRANSFER" ? "Cannot Edit Transfer" : "Edit"}
                                </button>
                                <button
                                    disabled={deletingId === selected.id}
                                    onClick={() => handleDelete(selected.id)}
                                    className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold disabled:opacity-50">
                                    {deletingId === selected.id ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    )}

                    {selected && isEditing && (
                        <div className="mt-6 flex flex-col gap-3 px-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Item Name</label>
                                <input
                                    value={editForm.itemName || ""}
                                    onChange={e => setEditForm({ ...editForm, itemName: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Description</label>
                                <input
                                    value={editForm.description || ""}
                                    onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Amount (৳)</label>
                                <input
                                    type="number"
                                    value={editForm.amount || ""}
                                    onChange={e => setEditForm({ ...editForm, amount: Number(e.target.value) })}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Date</label>
                                <input
                                    type="date"
                                    value={editForm.date || ""}
                                    onChange={e => setEditForm({ ...editForm, date: e.target.value })}
                                    className={inputClass}
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Category</label>
                                <select
                                    value={editForm.category || "OTHER"}
                                    onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                                    className={inputClass}>
                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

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