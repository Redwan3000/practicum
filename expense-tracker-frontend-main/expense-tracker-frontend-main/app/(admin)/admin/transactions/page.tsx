export const dynamic = "force-dynamic"

import { getAllAdminTransactions } from "@/lib/services/adminService"
import { Searchbar }               from "@/components/Searchbar"
import AdminTransactionsTable      from "./AdminTransactionsTable"
import {
    Pagination, PaginationContent, PaginationEllipsis,
    PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export default async function AdminTransactions({
                                                    searchParams,
                                                }: {
    searchParams: Promise<{ page?: string; keyword?: string }>
}) {
    const params      = await searchParams
    const currentPage = Number(params.page ?? 1)
    const keyword     = params.keyword ?? ""

    const result = await getAllAdminTransactions(
        keyword || undefined,
        currentPage - 1,
        15
    )

    const totalPages    = result.totalPages    ?? 1
    const totalElements = result.totalElements ?? 0
    const transactions  = result.content       ?? []

    const paginatedNumbers = Array.from(
        { length: totalPages }, (_, i) => i + 1
    )

    const totalVolume = transactions
        .reduce((s, t) => s + Number(t.amount), 0)

    return (
        <main className="h-full flex flex-col w-full gap-3">

            <div className="min-w-full bg-[#1a1a2e] rounded-3xl px-6 py-3 flex justify-start">
                <Searchbar />
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Total transactions", value: totalElements.toString()                     },
                    { label: "Page volume",        value: `৳ ${totalVolume.toLocaleString()}`         },
                    { label: "Unique users",       value: new Set(transactions.map(t => t.userId)).size.toString() },
                ].map(m => (
                    <div key={m.label} className="bg-[#1a1a2e] rounded-xl px-5 py-3">
                        <p className="text-[10px] text-white/40 uppercase tracking-wide">
                            {m.label}
                        </p>
                        <p className="text-lg font-semibold text-white">{m.value}</p>
                    </div>
                ))}
            </div>

            <div className="flex-1 w-full p-5 border border-gray-100 bg-white rounded-xl shadow-sm">
                <AdminTransactionsTable transactions={transactions} />

                <div className="flex justify-center mt-5">
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious
                                    href={`?page=${Math.max(1, currentPage - 1)}`} />
                            </PaginationItem>
                            {paginatedNumbers.map(page => (
                                <PaginationItem key={page}>
                                    <PaginationLink
                                        href={`?page=${page}`}
                                        isActive={page === currentPage}>
                                        {page}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}
                            <PaginationItem><PaginationEllipsis /></PaginationItem>
                            <PaginationItem>
                                <PaginationNext
                                    href={`?page=${Math.min(totalPages, currentPage + 1)}`} />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            </div>
        </main>
    )
}