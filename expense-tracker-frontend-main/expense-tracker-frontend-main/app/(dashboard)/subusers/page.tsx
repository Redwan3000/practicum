// import { Dummy_SubUsers } from "@/data/subusers"
// import { Searchbar } from "@/components/Searchbar"
// import SubUsersTable from "./SubUsersTable"
// import AddSubUserDialog from "./AddSubUserDialog"
// import {
//     Pagination, PaginationContent, PaginationEllipsis,
//     PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
// } from "@/components/ui/pagination"
//
// export default async function SubUsers({
//                                            searchParams,
//                                        }: {
//     searchParams: Promise<{ page?: string; keyword?: string }>
// }) {
//     const perPage = 10
//     const params  = await searchParams
//     const currentPage = Number(params.page ?? 1)
//     const keyword = params.keyword ?? ""
//
//     const filtered = Dummy_SubUsers.filter((u) => {
//         if (!keyword) return true
//         const kw = keyword.toLowerCase()
//         return (
//             u.name.toLowerCase().includes(kw)     ||
//             u.email.toLowerCase().includes(kw)    ||
//             u.phone.includes(kw)                  ||
//             u.relation.toLowerCase().includes(kw) ||
//             u.status.toLowerCase().includes(kw)
//         )
//     })
//
//     const totalPages      = Math.ceil(filtered.length / perPage)
//     const paginatedNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
//     const startIndex      = (currentPage - 1) * perPage
//     const paginated       = filtered.slice(startIndex, startIndex + perPage)
//
//     return (
//         <main className="h-full flex flex-col w-full">
//
//             <div className="min-w-full w-full h-18 mb-3 pl-10 p-3 flex justify-start bg-[#DEDDCB] rounded-3xl">
//                 <Searchbar />
//             </div>
//
//             <div className="flex-1 h-full w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
//
//                 <div className="flex items-center justify-between mb-4">
//                     <p className="text-sm text-muted-foreground">
//                         {filtered.length} member{filtered.length !== 1 ? "s" : ""} found
//                     </p>
//                     <AddSubUserDialog />
//                 </div>
//
//                 <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
//                     <SubUsersTable subUsers={paginated} />
//                 </div>
//
//                 <div className="flex justify-center mt-5 items-center">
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
//
//             </div>
//         </main>
//     )
// }


export const dynamic = "force-dynamic"

import { getSubUsers } from "@/lib/services/subUserService"
import { Searchbar }   from "@/components/Searchbar"
import SubUsersTable   from "./SubUsersTable"
import AddSubUserDialog from "./AddSubUserDialog"
import {
    Pagination, PaginationContent, PaginationEllipsis,
    PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"

export default async function SubUsers({
                                           searchParams,
                                       }: {
    searchParams: Promise<{ page?: string; keyword?: string }>
}) {
    const perPage = 10
    const params  = await searchParams
    const currentPage = Number(params.page ?? 1)
    const keyword     = params.keyword?.toLowerCase() ?? ""

    const allSubUsers = await getSubUsers()

    const filtered = allSubUsers.filter(u => {
        if (!keyword) return true
        return (
            u.name.toLowerCase().includes(keyword)     ||
            u.email.toLowerCase().includes(keyword)    ||
            u.phone.includes(keyword)                  ||
            u.relation.toLowerCase().includes(keyword) ||
            u.status.toLowerCase().includes(keyword)
        )
    })

    const totalPages       = Math.ceil(filtered.length / perPage)
    const paginatedNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
    const startIndex       = (currentPage - 1) * perPage
    const paginated        = filtered.slice(startIndex, startIndex + perPage)

    return (
        <main className="h-full flex flex-col w-full">
            <div className="min-w-full w-full h-18 mb-3 pl-10 p-3 flex justify-start bg-[#DEDDCB] rounded-3xl">
                <Searchbar />
            </div>
            <div className="flex-1 h-full w-full p-4 border-2 shadow-sm border-white/60 bg-[#DEDDCB] rounded-xl">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">
                        {filtered.length} member{filtered.length !== 1 ? "s" : ""} found
                    </p>
                    <AddSubUserDialog />
                </div>
                <div className="p-6 border-2 border-white/60 backdrop-blur-sm rounded-sm shadow-md">
                    <SubUsersTable subUsers={paginated} />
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