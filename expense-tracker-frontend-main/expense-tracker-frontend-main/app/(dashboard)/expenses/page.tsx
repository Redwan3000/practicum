// export const dynamic = "force-dynamic"
//
// import { Dummy_Transactions } from "@/data/transactions"
// import { Dummy_Accounts }     from "@/data/accounts"
// import { Dummy_SubUsers }     from "@/data/subusers"
// import { Searchbar }          from "@/components/Searchbar"
// import TransactionsTable      from "@/app/(dashboard)/expenses/TransactionsTable"
// import TransactionFilters     from "@/app/(dashboard)/expenses/TransactionFilters"
// import AddExpenseDialog       from "@/app/(dashboard)/expenses/AddExpenseDialog"
// import {
//     Pagination, PaginationContent, PaginationEllipsis,
//     PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
// } from "@/components/ui/pagination"
//
// // current logged-in main user — replace with real auth later
// const CURRENT_USER_ID = 2001
//
// export default async function Expenses({
//                                            searchParams,
//                                        }: {
//     searchParams: Promise<{
//         page?:     string
//         keyword?:  string
//         type?:     string
//         category?: string
//         month?:    string
//         member?:   string
//     }>
// }) {
//     const perPage  = 13
//     const params   = await searchParams
//
//     const currentPage    = Number(params.page     ?? 1)
//     const keyword        = params.keyword          ?? ""
//     const typeFilter     = params.type             ?? "ALL"
//     const catFilter      = params.category         ?? "ALL"
//     const monthFilter    = params.month            ?? "ALL"
//     const memberFilter   = params.member           ?? "ALL"
//
//     // main user's subusers
//     const subUsers = Dummy_SubUsers.filter(u => u.parentUserId === CURRENT_USER_ID)
//     const subUserIds = subUsers.map(u => u.id)
//
//     // all visible user ids = main user + his subusers
//     const visibleUserIds = [CURRENT_USER_ID, ...subUserIds]
//
//     const filtered = Dummy_Transactions.filter((trx) => {
//         const matchVisible  = visibleUserIds.includes(trx.userId)
//         const matchMember   = memberFilter === "ALL" || trx.userId.toString() === memberFilter
//         const matchKeyword  = !keyword || (
//             trx.itemName.toLowerCase().includes(keyword.toLowerCase())     ||
//             trx.description.toLowerCase().includes(keyword.toLowerCase())  ||
//             trx.providerName.toLowerCase().includes(keyword.toLowerCase()) ||
//             trx.id.toString().includes(keyword)
//         )
//         const matchType     = typeFilter  === "ALL" || trx.transactionType === typeFilter
//         const matchCategory = catFilter   === "ALL" || trx.category        === catFilter
//         const matchMonth    = monthFilter === "ALL" || trx.date.startsWith(monthFilter)
//
//         return matchVisible && matchMember && matchKeyword &&
//             matchType && matchCategory && matchMonth
//     })
//
//     const totalPages       = Math.ceil(filtered.length / perPage)
//     const paginatedNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
//     const startIndex       = (currentPage - 1) * perPage
//     const paginated        = filtered.slice(startIndex, startIndex + perPage)
//
//     const incomeTotal  = filtered
//         .filter(t => t.transactionType === "INCOME")
//         .reduce((s, t) => s + t.amount, 0)
//     const expenseTotal = filtered
//         .filter(t => t.transactionType === "EXPENSE")
//         .reduce((s, t) => s + t.amount, 0)
//
//     // accounts belonging to main user only (for the add dialog)
//     const userAccounts = Dummy_Accounts.filter(a => a.userId === CURRENT_USER_ID)
//
//     return (
//         <main className="h-full flex flex-col w-full gap-3">
//
//             {/* Search + filter bar */}
//             <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-6 py-3 flex items-center justify-between gap-4">
//                 <Searchbar />
//                 <TransactionFilters
//                     currentType={typeFilter}
//                     currentCategory={catFilter}
//                     currentMonth={monthFilter}
//                     currentMember={memberFilter}
//                     subUsers={subUsers}
//                 />
//             </div>
//
//             {/* Summary strip */}
//             <div className="grid grid-cols-3 gap-3">
//                 {[
//                     { label: "Showing",       value: `${filtered.length} transactions`      },
//                     { label: "Total income",  value: `৳ ${incomeTotal.toLocaleString()}`    },
//                     { label: "Total expense", value: `৳ ${expenseTotal.toLocaleString()}`   },
//                 ].map(m => (
//                     <div key={m.label} className="bg-[#33450E] rounded-xl px-5 py-3">
//                         <p className="text-[10px] text-[#a8ba82] uppercase tracking-wide">{m.label}</p>
//                         <p className="text-lg font-semibold text-[#DEDDCB]">{m.value}</p>
//                     </div>
//                 ))}
//             </div>
//
//             {/* Table */}
//             <div className="flex-1 w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
//                 <div className="flex justify-end mb-4">
//                     <AddExpenseDialog accounts={userAccounts} />
//                 </div>
//
//                 <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
//                     <TransactionsTable transactions={paginated} />
//                 </div>
//
//                 <div className="flex justify-center mt-5">
//                     <Pagination>
//                         <PaginationContent>
//                             <PaginationItem>
//                                 <PaginationPrevious href={`?page=${Math.max(1, currentPage - 1)}`} />
//                             </PaginationItem>
//                             {paginatedNumbers.map((page) => (
//                                 <PaginationItem key={page}>
//                                     <PaginationLink href={`?page=${page}`} isActive={page === currentPage}>
//                                         {page}
//                                     </PaginationLink>
//                                 </PaginationItem>
//                             ))}
//                             <PaginationItem><PaginationEllipsis /></PaginationItem>
//                             <PaginationItem>
//                                 <PaginationNext href={`?page=${Math.min(totalPages, currentPage + 1)}`} />
//                             </PaginationItem>
//                         </PaginationContent>
//                     </Pagination>
//                 </div>
//             </div>
//         </main>
//     )
// }


export const dynamic = "force-dynamic"

import { getTransactions } from "@/lib/services/transactionService"
import { getAccounts }     from "@/lib/services/accountService"
import { getSubUsers }     from "@/lib/services/subUserService"
import { Searchbar }       from "@/components/Searchbar"
import TransactionsTable   from "./TransactionsTable"
import TransactionFilters  from "./TransactionFilters"
import AddExpenseDialog    from "./AddExpenseDialog"
import {
    Pagination, PaginationContent, PaginationEllipsis,
    PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export default async function Expenses({
                                           searchParams,
                                       }: {
    searchParams: Promise<{
        page?: string; keyword?: string
        type?: string; category?: string; month?: string; member?: string
    }>
}) {
    const params       = await searchParams
    const currentPage  = Number(params.page     ?? 1)
    const keyword      = params.keyword          ?? ""
    const typeFilter   = params.type             ?? "ALL"
    const catFilter    = params.category         ?? "ALL"
    const monthFilter  = params.month            ?? "ALL"
    const memberFilter = params.member           ?? "ALL"

    const [result, accounts, subUsers] = await Promise.all([
        getTransactions({
            type:     typeFilter,
            category: catFilter,
            month:    monthFilter,
            keyword,
            // ADD THIS LINE to pass the member ID if it's not "ALL"
            userId:   memberFilter !== "ALL" ? Number(memberFilter) : undefined,
            page:     currentPage - 1,
            size:     13,
        }),
        getAccounts(),
        getSubUsers(),
    ])

    const totalPages       = result.totalPages
    const paginatedNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)

    const incomeTotal  = result.content
        .filter(t => t.transactionType === "INCOME")
        .reduce((s, t) => s + Number(t.amount), 0)
    const expenseTotal = result.content
        .filter(t => t.transactionType === "EXPENSE")
        .reduce((s, t) => s + Number(t.amount), 0)

    return (
        <main className="h-full flex flex-col w-full gap-3">
            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-6 py-3 flex items-center justify-between gap-4">
                <Searchbar />
                <TransactionFilters
                    currentType={typeFilter}
                    currentCategory={catFilter}
                    currentMonth={monthFilter}
                    currentMember={memberFilter}
                    subUsers={subUsers}
                />
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Showing",       value: `${result.totalElements} transactions`  },
                    { label: "Total income",  value: `৳ ${incomeTotal.toLocaleString()}`     },
                    { label: "Total expense", value: `৳ ${expenseTotal.toLocaleString()}`    },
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
                    <TransactionsTable transactions={result.content} />
                </div>
                <div className="flex justify-center mt-5">
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious href={`?page=${Math.max(1, currentPage - 1)}`} />
                            </PaginationItem>
                            {paginatedNumbers.map(page => (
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