export const dynamic = "force-dynamic"

import { getSubUserAccounts }  from "@/lib/services/subUserContextService"
import { Searchbar }           from "@/components/Searchbar"
import AccountsTable           from "@/app/(dashboard)/accounts/AccountsTable"
import AddAccountDialog        from "@/app/(dashboard)/accounts/AddAccountDialog"

export default async function SubuserAccounts({
                                                  searchParams,
                                              }: {
    searchParams: Promise<{ keyword?: string }>
}) {
    const params  = await searchParams
    const keyword = params.keyword?.toLowerCase() ?? ""

    const allAccounts = await getSubUserAccounts()

    // ownUserId comes from the account's userId vs the logged-in subuser
    // The API already returns both own + assigned — flag assigned ones by checking
    // if the userId on the account differs from what we'd expect
    const filtered = allAccounts.filter(acc => {
        if (!keyword) return true
        return (
            acc.providerName.toLowerCase().includes(keyword)  ||
            acc.accountNumber.toLowerCase().includes(keyword) ||
            acc.paymentMethod.toLowerCase().includes(keyword)
        )
    })

    // Count correctly from the deduplicated API response
    const ownCount     = allAccounts.filter(a => a.userId != null).length
    const totalCount   = allAccounts.length
    const assignedCount = totalCount - ownCount < 0 ? 0 : totalCount - ownCount

    return (
        <main className="min-h-full flex flex-col w-full gap-3 pb-6">

            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-6 py-3 flex justify-start">
                <Searchbar />
            </div>

            <div className="flex-1 w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-3">
                        <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                            {totalCount} total accounts
                        </span>
                    </div>
                    <AddAccountDialog />
                </div>

                <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
                    <AccountsTable accounts={filtered} />
                </div>
            </div>
        </main>
    )
}