import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"


import {Dummy_Accounts} from "@/data/accounts";
import {Account} from "@/types/account";
import {Searchbar} from "@/components/Searchbar";

export default async function Permissions({searchParams}: { searchParams: Promise<{ page?: string ,keyword?:string}> }) {



    const accountPerPage = 13
    const pageNumber = await searchParams;
    const currentPage = Number(pageNumber.page ?? 1);
    const totalPages = Math.ceil(Dummy_Accounts.length / accountPerPage);


    const paginatedNumbers = Array.from({length: totalPages}, ((_, i) => (i + 1)));
    const startingIndex = (currentPage - 1) * accountPerPage;
    const paginatedAccount = Dummy_Accounts.slice(startingIndex, (startingIndex + accountPerPage));


    return (
        <main className={"h-full flex flex-col w-full"}>
            <div className={"min-w-full w-full h-18 mb-3 pl-10 p-3 flex justify-start bg-[#DEDDCB] rounded-3xl"}>
                <Searchbar/>

            </div>


            <div className={"flex-1 h-full w-full p-4 border-2 shadow-sm  border-white/60 bg-[#DEDDCB] rounded-xl"}>

                <div className={"flex justify-end mb-4"}> <button className={"px-5 py-2 mr-2 font-bold rounded-xl bg-[#33450E] hover:animate-pulse text-[#DEDDCB] "}>Add Account</button> </div>

                <div className={" p-10 border-2 border-white/60 backdrop-blur-sm  rounded-sm shadow-md"}>
                    <Table>
                        <TableHeader>
                            <TableRow className={"bg-[#F2f2f2] font-extrabold"}>
                                <TableHead className="text-center">AccountID</TableHead>
                                <TableHead className={"text-center"}>UserID</TableHead>
                                <TableHead className={"text-center"}>Provider</TableHead>
                                <TableHead className="text-center">Method</TableHead>
                                <TableHead className="text-center">Account Number </TableHead>
                                <TableHead className="text-center">Balance</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead className="text-center">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedAccount.map((account) => (

                                    <TableRow key={account.accountId}>
                                        <TableCell className="text-center">{account.accountId}</TableCell>
                                        <TableCell className="text-center">{account.userId}</TableCell>
                                        <TableCell className="text-center">{account.providerName}</TableCell>
                                        <TableCell className="text-center">{account.paymentMethod}</TableCell>
                                        <TableCell className="text-center">{account.accountNumber}</TableCell>
                                        <TableCell
                                            className="text-center"> {account.currentBalance.toString()}Tk</TableCell>
                                        <TableCell className="text-center">{account.status}</TableCell>
                                        <TableCell className="text-center">
                                            <button
                                                className={"bg-[#33450E] border1 border-white/60 rounded-sm backdrop-blur-sm shadow-sm pl-3 hover:animate-pulse hover:-translate-y-0.5 hover:shadow-[#33450E] pr-3 pt-1 pb-1 text-[12px] text-[#DEDDCB]"}>Details
                                            </button>
                                        </TableCell>
                                    </TableRow>

                                )
                            )
                            }

                        </TableBody>
                    </Table>
                </div>
                <div className={"flex justify-center mt-5 items-center"}>

                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious href={`?page=${Math.max(1, currentPage - 1)}`}/>
                            </PaginationItem>
                            {paginatedNumbers.map((page) => (
                                <PaginationItem key={page}>
                                    <PaginationLink href={`?page=${page}`}
                                                    isActive={page === currentPage}>{page}</PaginationLink>
                                </PaginationItem>
                            ))}
                            <PaginationItem>
                                <PaginationEllipsis/>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationNext href={`?page=${Math.min(totalPages, currentPage + 1)}`}/>
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>

            </div>
        </main>

    );
}
