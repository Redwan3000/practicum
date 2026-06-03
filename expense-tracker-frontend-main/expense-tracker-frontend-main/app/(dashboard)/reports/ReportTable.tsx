import { Transaction } from "@/types/transaction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

const typeBadge: Record<string, string> = {
    EXPENSE:  "bg-red-100   text-red-700",
    INCOME:   "bg-green-100 text-green-800",
    TRANSFER: "bg-blue-100  text-blue-700",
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

export default function ReportTable({ transactions }: { transactions: Transaction[] }) {
    return (
        <Card className="bg-[#DEDDCB] border-white/60">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-semibold text-[#33450E]">
                    Transaction breakdown
                </CardTitle>
                <span className="text-xs text-muted-foreground">
          {transactions.length} transactions
        </span>
            </CardHeader>
            <CardContent className="p-0">
                <div className="rounded-lg border border-white/40 overflow-hidden mx-4 mb-4">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-white/40">
                                <TableHead className="text-[#33450E] font-semibold">Item</TableHead>
                                <TableHead className="text-[#33450E] font-semibold">Type</TableHead>
                                <TableHead className="text-[#33450E] font-semibold">Category</TableHead>
                                <TableHead className="text-[#33450E] font-semibold">Account</TableHead>
                                <TableHead className="text-[#33450E] font-semibold">Date</TableHead>
                                <TableHead className="text-[#33450E] font-semibold text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                                        No transactions match the selected filters
                                    </TableCell>
                                </TableRow>
                            ) : (
                                transactions.map((trx) => (
                                    <TableRow key={trx.id} className="bg-white/20 hover:bg-white/40">
                                        <TableCell className="font-medium text-[#33450E]">{trx.itemName}</TableCell>
                                        <TableCell>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeBadge[trx.transactionType]}`}>
                        {trx.transactionType}
                      </span>
                                        </TableCell>
                                        <TableCell>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${catBadge[trx.category]}`}>
                        {trx.category}
                      </span>
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{trx.providerName}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{trx.date}</TableCell>
                                        <TableCell className={`text-right font-semibold text-sm ${
                                            trx.transactionType === "INCOME"   ? "text-green-700" :
                                                trx.transactionType === "EXPENSE"  ? "text-red-700"   : "text-blue-700"
                                        }`}>
                                            {trx.transactionType === "EXPENSE" ? "-" : "+"}৳ {trx.amount.toLocaleString()}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}