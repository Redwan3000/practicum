// "use client"
//
// import { useState } from "react"
// import { SubUser }  from "@/types/subuser"
// import {
//     Table, TableBody, TableCell,
//     TableHead, TableHeader, TableRow,
// } from "@/components/ui/table"
// import {
//     Sheet, SheetContent, SheetHeader,
//     SheetTitle, SheetDescription,
// } from "@/components/ui/sheet"
//
// const statusBadge: Record<string, string> = {
//     ACTIVE:     "bg-green-100  text-green-800",
//     RESTRICTED: "bg-orange-100 text-orange-700",
//     FROZEN:     "bg-blue-100   text-blue-700",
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
// export default function AdminSubusersTable({ subUsers: initialSubUsers }: { subUsers: SubUser[] }) {
//     const [subUsers, setSubUsers] = useState(initialSubUsers)
//     const [selected, setSelected] = useState<SubUser | null>(null)
//
//     function changeStatus(id: number, status: SubUser["status"]) {
//         setSubUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u))
//         setSelected(prev => prev?.id === id ? { ...prev, status } : prev)
//     }
//
//     return (
//         <>
//             <Table>
//                 <TableHeader>
//                     <TableRow className="bg-gray-50">
//                         <TableHead className="text-center font-semibold">ID</TableHead>
//                         <TableHead className="font-semibold">Name</TableHead>
//                         <TableHead className="font-semibold">Email</TableHead>
//                         <TableHead className="text-center font-semibold">Relation</TableHead>
//                         <TableHead className="text-center font-semibold">Parent ID</TableHead>
//                         <TableHead className="text-right font-semibold">Total Spent</TableHead>
//                         <TableHead className="text-center font-semibold">Spending Limit</TableHead>
//                         <TableHead className="text-center font-semibold">Status</TableHead>
//                         <TableHead className="text-center font-semibold">Actions</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {subUsers.length === 0 ? (
//                         <TableRow>
//                             <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
//                                 No members found
//                             </TableCell>
//                         </TableRow>
//                     ) : (
//                         subUsers.map((u) => (
//                             <TableRow key={u.id}>
//                                 <TableCell className="text-center text-xs text-gray-400 font-mono">
//                                     #{u.id}
//                                 </TableCell>
//                                 <TableCell>
//                                     <div className="flex items-center gap-2">
//                                         <div className="w-7 h-7 rounded-full bg-[#1a1a2e] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
//                                             {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
//                                         </div>
//                                         <span className="text-sm font-medium">{u.name}</span>
//                                     </div>
//                                 </TableCell>
//                                 <TableCell className="text-sm text-gray-500">{u.email}</TableCell>
//                                 <TableCell className="text-center text-sm">{u.relation}</TableCell>
//                                 <TableCell className="text-center text-xs text-gray-400 font-mono">
//                                     #{u.parentUserId}
//                                 </TableCell>
//                                 <TableCell className="text-right font-semibold text-red-700">
//                                     ৳ {u.totalSpent.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-center text-sm">
//                                     {u.spendingLimit
//                                         ? `৳ ${u.spendingLimit.toLocaleString()}`
//                                         : <span className="text-gray-400">No limit</span>
//                                     }
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge[u.status] ?? "bg-gray-100 text-gray-600"}`}>
//                                         {u.status}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <button
//                                         onClick={() => setSelected(u)}
//                                         className="bg-[#1a1a2e] text-white text-[11px] px-3 py-1 rounded-lg hover:opacity-80"
//                                     >
//                                         Manage
//                                     </button>
//                                 </TableCell>
//                             </TableRow>
//                         ))
//                     )}
//                 </TableBody>
//             </Table>
//
//             <Sheet open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null) }}>
//                 <SheetContent>
//                     <SheetHeader>
//                         <SheetTitle>Manage Member</SheetTitle>
//                         <SheetDescription>View and control this family member</SheetDescription>
//                     </SheetHeader>
//                     {selected && (
//                         <div className="mt-6 flex flex-col gap-4 px-4">
//
//                             <div className="bg-[#1a1a2e] rounded-xl p-4 flex items-center gap-3">
//                                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-bold text-white">
//                                     {selected.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
//                                 </div>
//                                 <div>
//                                     <p className="text-white font-bold">{selected.name}</p>
//                                     <p className="text-white/50 text-xs">{selected.email}</p>
//                                     <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${statusBadge[selected.status]}`}>
//                                         {selected.status}
//                                     </span>
//                                 </div>
//                             </div>
//
//                             <DetailRow label="Member ID"      value={`#${selected.id}`} />
//                             <DetailRow label="Parent User ID" value={`#${selected.parentUserId}`} />
//                             <DetailRow label="Phone"          value={selected.phone} />
//                             <DetailRow label="Relation"       value={selected.relation} />
//                             <DetailRow label="Total Spent"    value={`৳ ${selected.totalSpent.toLocaleString()}`} />
//                             <DetailRow label="Spending Limit" value={selected.spendingLimit ? `৳ ${selected.spendingLimit.toLocaleString()}` : "No limit"} />
//                             <DetailRow label="Member Since"   value={selected.createdAt} />
//
//                             <div className="flex flex-col gap-2 mt-2">
//                                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
//                                     Admin Actions
//                                 </p>
//                                 <button
//                                     onClick={() => changeStatus(selected.id, "ACTIVE")}
//                                     disabled={selected.status === "ACTIVE"}
//                                     className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed"
//                                 >
//                                     Activate Member
//                                 </button>
//                                 <button
//                                     onClick={() => changeStatus(selected.id, "RESTRICTED")}
//                                     disabled={selected.status === "RESTRICTED"}
//                                     className="w-full py-2 bg-orange-500 text-white rounded-lg text-sm font-semibold hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed"
//                                 >
//                                     Restrict Member
//                                 </button>
//                                 <button
//                                     onClick={() => changeStatus(selected.id, "FROZEN")}
//                                     disabled={selected.status === "FROZEN"}
//                                     className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
//                                 >
//                                     Freeze Member
//                                 </button>
//                             </div>
//                         </div>
//                     )}
//                 </SheetContent>
//             </Sheet>
//         </>
//     )
// }