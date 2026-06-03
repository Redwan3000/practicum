export const dynamic = "force-dynamic"

import { getAccounts } from "@/lib/services/accountService"
import AccountsTable   from "./AccountsTable"
import AddAccountDialog from "./AddAccountDialog"
import { Searchbar }   from "@/components/Searchbar"
import AccountFilters  from "./AccountFilters"

export default async function AccountsPage({
                                               searchParams,
                                           }: {
    searchParams: Promise<{ keyword?: string, method?: string, provider?: string, status?: string }>
}) {
    const params = await searchParams

    // 1. Grab all parameters from the URL
    const keyword        = params.keyword?.toLowerCase() || ""
    const methodFilter   = params.method   || "ALL"
    const providerFilter = params.provider || "ALL"
    const statusFilter   = params.status   || "ALL"

    // 2. Fetch all accounts from backend
    const allAccounts = await getAccounts()

    // 3. Extract unique providers (e.g. ["bKash", "DBBL", "Cash Wallet"]) to pass to the dropdown
    const uniqueProviders = Array.from(new Set(allAccounts.map(a => a.providerName))).sort()

    // 4. Apply all filters + search keyword!
    const filteredAccounts = allAccounts.filter((acc) => {
        // Keyword Search
        const matchKeyword = !keyword || (
            acc.providerName.toLowerCase().includes(keyword) ||
            acc.accountNumber.toLowerCase().includes(keyword) ||
            acc.paymentMethod.toLowerCase().includes(keyword) ||
            acc.accountHolder?.toLowerCase().includes(keyword)
        )

        // Dropdown Filters
        const matchMethod   = methodFilter   === "ALL" || acc.paymentMethod === methodFilter
        const matchProvider = providerFilter === "ALL" || acc.providerName  === providerFilter
        const matchStatus   = statusFilter   === "ALL" || acc.status        === statusFilter

        return matchKeyword && matchMethod && matchProvider && matchStatus
    })

    // 5. Calculate totals based on the FILTERED accounts
    const totalBalance = filteredAccounts.reduce((sum, acc) => sum + Number(acc.currentBalance), 0)
    const totalCount   = filteredAccounts.length

    const bankAccounts = filteredAccounts.filter(a => a.paymentMethod === "Bank")
    const bankBalance  = bankAccounts.reduce((sum, acc) => sum + Number(acc.currentBalance), 0)

    const mfsAccounts  = filteredAccounts.filter(a => a.paymentMethod === "MFS")
    const mfsBalance   = mfsAccounts.reduce((sum, acc) => sum + Number(acc.currentBalance), 0)

    const cashAccounts = filteredAccounts.filter(a => a.paymentMethod === "Cash")
    const cashBalance  = cashAccounts.reduce((sum, acc) => sum + Number(acc.currentBalance), 0)

    const summaryCards = [
        { label: "Total Balance",  count: totalCount,          balance: totalBalance },
        { label: "Bank Accounts",  count: bankAccounts.length, balance: bankBalance  },
        { label: "Mobile Banking", count: mfsAccounts.length,  balance: mfsBalance   },
        { label: "Cash Wallets",   count: cashAccounts.length, balance: cashBalance  },
    ]

    return (
        <main className="h-full flex flex-col w-full gap-3">

            {/* Search Bar & Filters Section */}
            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-6 py-3 flex items-center justify-between gap-4">
                <Searchbar />
                <AccountFilters
                    currentMethod={methodFilter}
                    currentProvider={providerFilter}
                    currentStatus={statusFilter}
                    uniqueProviders={uniqueProviders}
                />
            </div>

            {/* 4 Cards Summary Strip */}
            <div className="grid grid-cols-4 gap-3">
                {summaryCards.map(card => (
                    <div key={card.label} className="bg-[#33450E] rounded-xl px-5 py-3">
                        <p className="text-[10px] text-[#a8ba82] uppercase tracking-wide flex justify-between">
                            <span>{card.label}</span>
                            <span>{card.count} {card.count === 1 ? "Account" : "Accounts"}</span>
                        </p>
                        <p className="text-lg font-semibold text-[#DEDDCB] mt-1">
                            ৳ {card.balance.toLocaleString()}
                        </p>
                    </div>
                ))}
            </div>

            {/* Main Table Area */}
            <div className="flex-1 w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
                <div className="flex justify-end mb-4">
                    <AddAccountDialog />
                </div>

                <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
                    <AccountsTable accounts={filteredAccounts} />
                </div>
            </div>
        </main>
    )
}