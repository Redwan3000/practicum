"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { OpenEye }   from "@/components/OpenEye"
import { ClosedEye } from "@/components/ClosedEye"
import { mockLogin } from "@/app/services/mockAuthService"
import { login } from "@/lib/services/authService"


export default function Login() {
    const router = useRouter()
    const [eyeicon,  setEyeIcon]  = useState(false)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [loading,  setLoading]  = useState(false)
    const [error,    setError]    = useState("")
    const [success,  setSuccess]  = useState("")



// replace handleLogin function
    async function handleLogin(e: React.FormEvent) {
        e.preventDefault()
        setError("")
        setSuccess("")
        setLoading(true)
        try {
            const result = await login(username, password)
            setSuccess("Login successful! Redirecting...")
            setTimeout(() => router.push(result.redirect), 1000)
        } catch (err: any) {
            setError(err.message || "Invalid credentials")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="h-full w-full bg-[#DBD9BC] rounded-sm shadow-sm border-2 border-white/70 flex overflow-hidden">

            {/* Left */}
            <div className="h-full w-1/2 flex flex-col justify-center items-center gap-4 px-12">
                <Image src="/sidebarIcons/main_logo.png" alt="logo"
                       width={200} height={200} className="animate-pulse" />
                <h1 className="font-extrabold font-serif text-[#33450E] text-5xl">Haltrack</h1>
                <p className="text-[#BB9668] font-semibold font-serif text-lg">Money is Honey</p>
                <p className="text-[#33450E]/50 text-sm text-center max-w-xs leading-relaxed mt-2">
                    Track your family expenses, manage accounts and stay in control of every taka.
                </p>
            </div>

            {/* Right */}
            <div className="h-full w-1/2 flex justify-center items-center bg-[#F2F2F2] rounded-l-3xl">
                <div className="w-[65%] bg-[#DBD9BC] rounded-2xl p-8 flex flex-col gap-4 shadow-sm border border-white/60">

                    <div className="flex justify-end">
                        <Link href="/register"
                              className="text-sm text-[#BB9668] hover:text-[#33450E] hover:underline font-serif">
                            Create account →
                        </Link>
                    </div>

                    <div>
                        <h2 className="font-extrabold font-serif text-[#33450E] text-3xl">Sign In</h2>
                        <p className="text-[#BB9668] text-sm mt-1">Welcome back to Haltrack</p>
                    </div>

                    {error && (
                        <div className="bg-red-100 border border-red-300 text-red-700 rounded-xl px-4 py-2 text-sm text-center">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-100 border border-green-300 text-green-700 rounded-xl px-4 py-2 text-sm text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="flex flex-col gap-3">

                        <div className="relative">
                            <input type="text" placeholder="Username"
                                   value={username} onChange={e => setUsername(e.target.value)}
                                   className="w-full bg-[#F2F2F2] pl-9 pr-4 py-3 rounded-xl text-[#33450E] border-2 border-white/60 focus:outline-none focus:border-[#33450E] text-sm placeholder:text-[#BB9668]/60"
                            />
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                 className="size-4 absolute left-3 top-3.5 text-[#BB9668]">
                                <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
                            </svg>
                        </div>

                        <div className="relative">
                            <input type={eyeicon ? "text" : "password"} placeholder="Password"
                                   value={password} onChange={e => setPassword(e.target.value)}
                                   className="w-full bg-[#F2F2F2] pl-9 pr-10 py-3 rounded-xl text-[#33450E] border-2 border-white/60 focus:outline-none focus:border-[#33450E] text-sm placeholder:text-[#BB9668]/60"
                            />
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                 className="size-4 absolute left-3 top-3.5 text-[#BB9668]">
                                <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
                            </svg>
                            <button type="button" onClick={() => setEyeIcon(!eyeicon)}
                                    className="absolute right-8 top-14 text-[#BB9668]">
                                {eyeicon ? <OpenEye /> : <ClosedEye />}
                            </button>
                        </div>

                        <div className="flex justify-between items-center">
                            <Link href="/forgot"
                                  className="text-xs text-[#BB9668] underline hover:text-[#33450E]">
                                Forgot password?
                            </Link>

                        </div>

                        <button type="submit" disabled={loading}
                                className="w-full py-3 bg-[#33450E] text-[#DEDDCB] font-bold rounded-xl text-sm hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#33450E]/30 disabled:opacity-60 disabled:cursor-not-allowed transition-all">
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>



                </div>
            </div>
        </div>
    )
}