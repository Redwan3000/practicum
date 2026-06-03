export const dynamic = "force-dynamic"

import { getSubUserTransactions, getSubUserSpendingLimit, getSubUserAccounts } from "@/lib/services/subUserContextService"
import { Searchbar }      from "@/components/Searchbar"
import TransactionsTable  from "@/app/(dashboard)/expenses/TransactionsTable"
import AddExpenseDialog   from "@/app/(dashboard)/expenses/AddExpenseDialog"
import {
    Pagination, PaginationContent, PaginationEllipsis,
    PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export default async function SubuserExpenses({
                                                  searchParams,
                                              }: {
    searchParams: Promise<{ page?: string }>
}) {
    const params      = await searchParams
    const currentPage = Number(params.page ?? 1)

    const [pageData, limitInfo, accounts] = await Promise.all([
        getSubUserTransactions(currentPage - 1, 13),
        getSubUserSpendingLimit(),
        getSubUserAccounts(),
    ])

    const spendingLimit  = limitInfo.spendingLimit !== "none" ? Number(limitInfo.spendingLimit) : null
    const monthlySpent   = Number(limitInfo.monthlySpent)
    const totalPages     = pageData.totalPages
    const paginatedNums  = Array.from({ length: totalPages }, (_, i) => i + 1)

    return (
        <main className="min-h-full flex flex-col w-full gap-3 pb-6">

            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-6 py-3 flex items-center justify-between">
                <Searchbar />
            </div>

            {spendingLimit && monthlySpent >= spendingLimit * 0.8 && (
                <div className="bg-yellow-100 border border-yellow-300 rounded-xl px-5 py-3 text-sm text-yellow-800 font-semibold">
                    You have spent ৳ {monthlySpent.toLocaleString()} of your ৳ {spendingLimit.toLocaleString()} monthly limit.
                </div>
            )}

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "My transactions",  value: `${pageData.totalElements} total`            },
                    { label: "This month spent", value: `৳ ${monthlySpent.toLocaleString()}`         },
                    { label: "Spending limit",   value: spendingLimit ? `৳ ${spendingLimit.toLocaleString()}` : "No limit" },
                ].map(m => (
                    <div key={m.label} className="bg-[#33450E] rounded-xl px-5 py-3">
                        <p className="text-[10px] text-[#a8ba82] uppercase tracking-wide">{m.label}</p>
                        <p className="text-lg font-semibold text-[#DEDDCB]">{m.value}</p>
                    </div>
                ))}
            </div>

            <div className="flex-1 w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
                <div className="flex justify-end mb-4">
                    <AddExpenseDialog accounts={accounts} />
                </div>

                <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
                    <TransactionsTable transactions={pageData.content} />
                </div>

                <div className="flex justify-center mt-5">
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious href={`?page=${Math.max(1, currentPage - 1)}`} />
                            </PaginationItem>
                            {paginatedNums.map(page => (
                                <PaginationItem key={page}>
                                    <PaginationLink href={`?page=${page}`} isActive={page === currentPage}>
                                        {page}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}
                            <PaginationItem><PaginationEllipsis /></PaginationItem>
                            <PaginationItem>
                                <PaginationNext href={`?page=${Math.min(totalPages, currentPage + 1)}`} />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            </div>
        </main>
    )
}