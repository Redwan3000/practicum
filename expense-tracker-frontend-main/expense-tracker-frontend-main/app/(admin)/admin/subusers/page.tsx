// export const dynamic = "force-dynamic"
//
// import { getAllAdminSubUsers } from "@/lib/services/adminService"
// import { Searchbar }          from "@/components/Searchbar"
// import AdminSubusersTable     from "./AdminSubusersTable"
//
// export default async function AdminSubusers({
//                                                 searchParams,
//                                             }: {
//     searchParams: Promise<{ keyword?: string }>
// }) {
//     const params  = await searchParams
//     const keyword = params.keyword?.toLowerCase() ?? ""
//
//     const allSubUsers = await getAllAdminSubUsers()
//
//     const filtered = allSubUsers.filter(u => {
//         if (!keyword) return true
//         return (
//             u.name.toLowerCase().includes(keyword)     ||
//             u.email?.toLowerCase().includes(keyword)   ||
//             u.relation?.toLowerCase().includes(keyword)||
//             u.id.toString().includes(keyword)
//         )
//     })
//
//     return (
//         <main className="h-full flex flex-col w-full gap-3">
//
//             <div className="min-w-full bg-[#1a1a2e] rounded-3xl px-6 py-3 flex justify-start">
//                 <Searchbar />
//             </div>
//
//             <div className="grid grid-cols-3 gap-3">
//                 {[
//                     { label: "Total members",     value: filtered.length.toString()                                      },
//                     { label: "Active members",    value: filtered.filter(u => u.status === "ACTIVE").length.toString()  },
//                     { label: "Restricted/Frozen", value: filtered.filter(u => u.status !== "ACTIVE").length.toString()  },
//                 ].map(m => (
//                     <div key={m.label} className="bg-[#1a1a2e] rounded-xl px-5 py-3">
//                         <p className="text-[10px] text-white/40 uppercase tracking-wide">{m.label}</p>
//                         <p className="text-lg font-semibold text-white">{m.value}</p>
//                     </div>
//                 ))}
//             </div>
//
//             <div className="flex-1 w-full p-5 border border-gray-100 bg-white rounded-xl shadow-sm">
//                 <div className="flex items-center justify-between mb-4">
//                     <p className="text-sm text-gray-400">
//                         {filtered.length} member{filtered.length !== 1 ? "s" : ""} found
//                     </p>
//                 </div>
//                 <AdminSubusersTable subUsers={filtered} />
//             </div>
//
//         </main>
//     )
// }