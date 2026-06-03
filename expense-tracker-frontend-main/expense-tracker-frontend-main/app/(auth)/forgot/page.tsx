"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function ForgotPassword() {
    const [email,     setEmail]     = useState("")
    const [submitted, setSubmitted] = useState(false)

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="h-full w-full bg-[#DBD9BC] rounded-sm shadow-sm border-2 border-white/70 flex overflow-hidden">

            <div className="h-full w-1/2 flex flex-col justify-center items-center gap-4 px-12">
                <Image src="/sidebarIcons/main_logo.png" alt="logo"
                       width={180} height={180} className="animate-pulse" />
                <h1 className="font-extrabold font-serif text-[#33450E] text-5xl">Haltrack</h1>
                <p className="text-[#BB9668] font-semibold font-serif">Money is Honey</p>
                <p className="text-[#33450E]/50 text-sm text-center max-w-xs leading-relaxed mt-2">
                    Enter your registered email and we will send you a link to reset your password.
                </p>
            </div>

            <div className="h-full w-1/2 flex justify-center items-center bg-[#F2F2F2] rounded-l-3xl">
                <div className="w-[60%] bg-[#DBD9BC] rounded-2xl p-8 flex flex-col gap-5 shadow-sm border border-white/60">

                    <div className="flex justify-end">
                        <Link href="/login"
                              className="text-sm text-[#BB9668] hover:text-[#33450E] hover:underline font-serif">
                            Back to login →
                        </Link>
                    </div>

                    <div>
                        <h2 className="font-extrabold font-serif text-[#33450E] text-3xl">
                            Forgot Password
                        </h2>
                        <p className="text-[#BB9668] text-sm mt-1">
                            We will send a reset link to your email
                        </p>
                    </div>

                    {submitted ? (
                        <div className="bg-green-100 border border-green-300 text-green-700 rounded-xl px-4 py-4 text-sm text-center">
                            <p className="font-bold mb-1">Reset link sent!</p>
                            <p>Check your email inbox for the password reset link.</p>
                            <Link href="/login"
                                  className="mt-3 inline-block text-green-800 underline font-semibold">
                                Back to Login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-xs font-semibold text-[#33450E]">
                                    Email Address
                                </label>
                                <input
                                    type="email" required
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="w-full bg-[#F2F2F2] px-4 py-3 rounded-xl text-[#33450E] border-2 border-white/60 focus:outline-none focus:border-[#33450E] text-sm placeholder:text-[#BB9668]/60"
                                />
                            </div>
                            <button type="submit"
                                    className="w-full py-3 bg-[#33450E] text-[#DEDDCB] font-bold rounded-xl text-sm hover:opacity-90 hover:-translate-y-0.5 transition-all">
                                Send Reset Link
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}