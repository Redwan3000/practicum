// "use client"
//
// import { useState }              from "react"
// import { useRouter }             from "next/navigation"
// import { Transaction }           from "@/lib/services/transactionService"
// import { adminDeleteTransaction } from "@/lib/services/adminService"
// import {
//     Table, TableBody, TableCell,
//     TableHead, TableHeader, TableRow,
// } from "@/components/ui/table"
// import {
//     Sheet, SheetContent, SheetHeader,
//     SheetTitle, SheetDescription,
// } from "@/components/ui/sheet"
//
// const typeBadge: Record<string, string> = {
//     EXPENSE:  "bg-red-100   text-red-700",
//     INCOME:   "bg-green-100 text-green-800",
//     TRANSFER: "bg-blue-100  text-blue-700",
// }
//
// function DetailRow({ label, value }: { label: string; value: string }) {
//     return (
//         <div className="flex justify-between border-b pb-2">
//             <span className="text-sm font-semibold text-muted-foreground">{label}</span>
//             <span className="text-sm">{value}</span>
//         </div>
//     )
// }
//
// export default function AdminTransactionsTable({
//                                                    transactions: initialTransactions,
//                                                }: {
//     transactions: Transaction[]
// }) {
//     const [transactions, setTransactions] =
//         useState<Transaction[]>(initialTransactions)
//     const [selected,  setSelected]  = useState<Transaction | null>(null)
//     const [deletingId, setDeletingId] = useState<number | null>(null)
//     const router = useRouter()
//
//     async function handleDelete(id: number) {
//         if (!window.confirm("Delete this transaction? Account balances will be reversed."))
//             return
//         setDeletingId(id)
//         try {
//             await adminDeleteTransaction(id)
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
//                     <TableRow className="bg-gray-50">
//                         <TableHead className="text-center font-semibold">ID</TableHead>
//                         <TableHead className="text-center font-semibold">User</TableHead>
//                         <TableHead className="font-semibold">Item</TableHead>
//                         <TableHead className="text-center font-semibold">Type</TableHead>
//                         <TableHead className="font-semibold">Provider</TableHead>
//                         <TableHead className="text-right font-semibold">Amount</TableHead>
//                         <TableHead className="text-center font-semibold">Date</TableHead>
//                         <TableHead className="text-center font-semibold">Actions</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {transactions.length === 0 ? (
//                         <TableRow>
//                             <TableCell colSpan={8}
//                                        className="text-center py-12 text-muted-foreground">
//                                 No transactions found
//                             </TableCell>
//                         </TableRow>
//                     ) : (
//                         transactions.map((trx) => (
//                             <TableRow key={trx.id}>
//                                 <TableCell className="text-center text-xs text-gray-400 font-mono">
//                                     #{trx.id}
//                                 </TableCell>
//                                 <TableCell className="text-center text-xs text-gray-400">
//                                     #{trx.userId}
//                                 </TableCell>
//                                 <TableCell className="text-sm font-medium max-w-[120px] truncate">
//                                     {trx.itemName}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType] ?? "bg-gray-100 text-gray-600"}`}>
//                                         {trx.transactionType}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-sm text-gray-500">
//                                     {trx.providerName}
//                                 </TableCell>
//                                 <TableCell className={`text-right text-sm font-semibold ${
//                                     trx.transactionType === "INCOME"   ? "text-green-700" :
//                                         trx.transactionType === "EXPENSE"  ? "text-red-700"   :
//                                             "text-blue-700"
//                                 }`}>
//                                     ৳ {Number(trx.amount).toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-center text-sm text-gray-500">
//                                     {trx.date}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <div className="flex gap-1 justify-center">
//                                         <button
//                                             onClick={() => setSelected(trx)}
//                                             className="bg-[#1a1a2e] text-white text-[11px] px-2 py-1 rounded-lg hover:opacity-80">
//                                             Details
//                                         </button>
//                                         <button
//                                             disabled={deletingId === trx.id}
//                                             onClick={() => handleDelete(trx.id)}
//                                             className="bg-red-600 text-white text-[11px] px-2 py-1 rounded-lg hover:opacity-80 disabled:opacity-50">
//                                             {deletingId === trx.id ? "…" : "Del"}
//                                         </button>
//                                     </div>
//                                 </TableCell>
//                             </TableRow>
//                         ))
//                     )}
//                 </TableBody>
//             </Table>
//
//             <Sheet open={selected !== null}
//                    onOpenChange={(open) => { if (!open) setSelected(null) }}>
//                 <SheetContent>
//                     <SheetHeader>
//                         <SheetTitle>Transaction Details</SheetTitle>
//                         <SheetDescription>Full info for this transaction</SheetDescription>
//                     </SheetHeader>
//                     {selected && (
//                         <div className="mt-6 flex flex-col gap-4 px-4">
//                             <DetailRow label="ID"         value={`#${selected.id}`} />
//                             <DetailRow label="User ID"    value={`#${selected.userId}`} />
//                             <DetailRow label="Item"       value={selected.itemName} />
//                             <DetailRow label="Type"       value={selected.transactionType} />
//                             <DetailRow label="Category"   value={selected.category} />
//                             <DetailRow label="Amount"     value={`৳ ${Number(selected.amount).toLocaleString()}`} />
//                             <DetailRow label="Date"       value={selected.date} />
//                             <DetailRow label="Provider"   value={selected.providerName} />
//                             <DetailRow label="Method"     value={selected.paymentMethod} />
//                             <DetailRow label="Account No."value={selected.accountNumber} />
//
//                             <button
//                                 disabled={deletingId === selected.id}
//                                 onClick={() => handleDelete(selected.id)}
//                                 className="mt-4 w-full py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-50">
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

import { useState, useEffect }    from "react"
import { useRouter }              from "next/navigation"
import { Transaction }            from "@/lib/services/transactionService"
import { adminDeleteTransaction } from "@/lib/services/adminService"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"

const typeBadge: Record<string, string> = {
    EXPENSE:  "bg-red-100   text-red-700",
    INCOME:   "bg-green-100 text-green-800",
    TRANSFER: "bg-blue-100  text-blue-700",
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">{label}</span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

export default function AdminTransactionsTable({
                                                   transactions: initialTransactions,
                                               }: {
    transactions: Transaction[]
}) {
    const [transactions, setTransactions] =
        useState<Transaction[]>(initialTransactions)
    const [selected,   setSelected]   = useState<Transaction | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const router = useRouter()

    // ← KEY FIX: sync local state when server passes new filtered data
    useEffect(() => {
        setTransactions(initialTransactions)
    }, [initialTransactions])

    async function handleDelete(id: number) {
        if (!window.confirm(
            "Delete this transaction? Account balances will be reversed."
        )) return

        setDeletingId(id)
        try {
            await adminDeleteTransaction(id)
            setTransactions(prev => prev.filter(t => t.id !== id))
            setSelected(null)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to delete transaction")
        } finally {
            setDeletingId(null)
        }
    }

    return (
        <>
            <Table>
                <TableHeader>
                    <TableRow className="bg-gray-50">
                        <TableHead className="text-center font-semibold">ID</TableHead>
                        <TableHead className="text-center font-semibold">User</TableHead>
                        <TableHead className="font-semibold">Item</TableHead>
                        <TableHead className="text-center font-semibold">Type</TableHead>
                        <TableHead className="font-semibold">Provider</TableHead>
                        <TableHead className="text-right font-semibold">Amount</TableHead>
                        <TableHead className="text-center font-semibold">Date</TableHead>
                        <TableHead className="text-center font-semibold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8}
                                       className="text-center py-12 text-muted-foreground">
                                No transactions found
                            </TableCell>
                        </TableRow>
                    ) : (
                        transactions.map((trx) => (
                            <TableRow key={trx.id}>
                                <TableCell className="text-center text-xs text-gray-400 font-mono">
                                    #{trx.id}
                                </TableCell>
                                <TableCell className="text-center text-xs text-gray-400 font-mono">
                                    #{trx.userId}
                                </TableCell>
                                <TableCell className="text-sm font-medium max-w-[120px] truncate">
                                    {trx.itemName}
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType] ?? "bg-gray-100 text-gray-600"}`}>
                                        {trx.transactionType}
                                    </span>
                                </TableCell>
                                <TableCell className="text-sm text-gray-500">
                                    {trx.providerName}
                                </TableCell>
                                <TableCell className={`text-right text-sm font-semibold ${
                                    trx.transactionType === "INCOME"   ? "text-green-700" :
                                        trx.transactionType === "EXPENSE"  ? "text-red-700"   :
                                            "text-blue-700"
                                }`}>
                                    ৳ {Number(trx.amount).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center text-sm text-gray-500">
                                    {trx.date}
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex gap-1 justify-center">
                                        <button
                                            onClick={() => setSelected(trx)}
                                            className="bg-[#1a1a2e] text-white text-[11px] px-2 py-1 rounded-lg hover:opacity-80">
                                            Details
                                        </button>
                                        <button
                                            disabled={deletingId === trx.id}
                                            onClick={() => handleDelete(trx.id)}
                                            className="bg-red-600 text-white text-[11px] px-2 py-1 rounded-lg hover:opacity-80 disabled:opacity-50">
                                            {deletingId === trx.id ? "…" : "Del"}
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <Sheet open={selected !== null}
                   onOpenChange={(open) => { if (!open) setSelected(null) }}>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Transaction Details</SheetTitle>
                        <SheetDescription>Full info for this transaction</SheetDescription>
                    </SheetHeader>
                    {selected && (
                        <div className="mt-6 flex flex-col gap-4 px-4">
                            <DetailRow label="ID"          value={`#${selected.id}`} />
                            <DetailRow label="User ID"     value={`#${selected.userId}`} />
                            <DetailRow label="Item"        value={selected.itemName} />
                            <DetailRow label="Type"        value={selected.transactionType} />
                            <DetailRow label="Category"    value={selected.category} />
                            <DetailRow label="Amount"      value={`৳ ${Number(selected.amount).toLocaleString()}`} />
                            <DetailRow label="Date"        value={selected.date} />
                            <DetailRow label="Provider"    value={selected.providerName} />
                            <DetailRow label="Method"      value={selected.paymentMethod} />
                            <DetailRow label="Account No." value={selected.accountNumber} />

                            <button
                                disabled={deletingId === selected.id}
                                onClick={() => handleDelete(selected.id)}
                                className="mt-4 w-full py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-50">
                                {deletingId === selected.id
                                    ? "Deleting..." : "Delete Transaction"}
                            </button>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </>
    )
}