"use client"

import Link from "next/link"
import { SlideShow }    from "@/components/SlideShow"
import { useState }     from "react"
import { useRouter }    from "next/navigation"
import { OpenEye }      from "@/components/OpenEye"
import { ClosedEye }    from "@/components/ClosedEye"

import { register } from "@/lib/services/authService"


export default function Register() {
    const router = useRouter()
    const [eyeicon, setEyeIcon] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error,   setError]   = useState("")
    const [success, setSuccess] = useState("")

    const [form, setForm] = useState({
        firstName: "", lastName: "", email: "",
        phone: "", username: "", dob: "",
        gender: "", password: "", confirmPassword: "",
    })

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }


// replace handleRegister
    async function handleRegister(e: React.FormEvent) {
        e.preventDefault()
        setError("")
        setSuccess("")
        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match")
            return
        }
        setLoading(true)
        try {
            await register({
                firstName: form.firstName,
                lastName:  form.lastName,
                username:  form.username,
                email:     form.email,
                phone:     form.phone,
                dob:       form.dob,
                gender:    form.gender,
                password:  form.password,
            })
            setSuccess("Account created! Redirecting to login...")
            setTimeout(() => router.push("/login"), 1500)
        } catch (err: any) {
            setError(err.message || "Registration failed")
        } finally {
            setLoading(false)
        }
    }

    const inputClass = `
        w-full bg-[#F2F2F2] px-3 py-2 rounded-xl text-[#33450E] text-sm
        border-2 border-white/60 focus:outline-none focus:border-[#33450E]
        placeholder:text-[#BB9668]/60
    `
    const labelClass = "text-[11px] font-semibold text-[#33450E] mb-0.5"

    return (
        <div className="h-full w-full bg-[#DBD9BC] rounded-sm shadow-sm border-2 border-white/70 flex overflow-hidden">

            {/* Left */}
            <div className="h-full w-1/2 flex flex-col justify-center items-center gap-2">
                <SlideShow />
                <h1 className="font-extrabold font-serif text-[#33450E] text-4xl">Haltrack</h1>
                <p className="text-[#BB9668] font-semibold font-serif text-sm">Your Money Our Responsibility</p>
            </div>

            {/* Right — no scroll */}
            <div className="h-full w-1/2 bg-[#F2F2F2] rounded-l-3xl flex justify-center items-center">
                <div className="w-[82%] bg-[#DBD9BC] rounded-2xl p-6 flex flex-col gap-3 shadow-sm border border-white/60">

                    {/* Header */}
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="font-extrabold font-serif text-[#33450E] text-2xl">Register</h2>
                            <p className="text-[#BB9668] text-xs mt-0.5">Create your Haltrack account</p>
                        </div>
                        <Link href="/login"
                              className="text-xs text-[#BB9668] hover:text-[#33450E] hover:underline font-serif">
                            Sign In →
                        </Link>
                    </div>

                    {error && (
                        <div className="bg-red-100 border border-red-300 text-red-700 rounded-xl px-3 py-1.5 text-xs text-center">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-100 border border-green-300 text-green-700 rounded-xl px-3 py-1.5 text-xs text-center">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="flex flex-col gap-2.5">

                        {/* Row 1: First + Last */}
                        <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex flex-col">
                                <label className={labelClass}>First Name</label>
                                <input name="firstName" type="text" required
                                       placeholder="First Name" value={form.firstName}
                                       onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="flex flex-col">
                                <label className={labelClass}>Last Name</label>
                                <input name="lastName" type="text" required
                                       placeholder="Last Name" value={form.lastName}
                                       onChange={handleChange} className={inputClass} />
                            </div>
                        </div>

                        {/* Row 2: Email + Phone */}
                        <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex flex-col">
                                <label className={labelClass}>Email</label>
                                <input name="email" type="email" required
                                       placeholder="Email Address" value={form.email}
                                       onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="flex flex-col">
                                <label className={labelClass}>Phone</label>
                                <input name="phone" type="tel" required
                                       placeholder="01XXXXXXXXX" value={form.phone}
                                       onChange={handleChange} className={inputClass} />
                            </div>
                        </div>

                        {/* Row 3: Username + DOB + Gender */}
                        <div className="grid grid-cols-3 gap-2.5">
                            <div className="flex flex-col">
                                <label className={labelClass}>Username</label>
                                <input name="username" type="text" required
                                       placeholder="Username" value={form.username}
                                       onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="flex flex-col">
                                <label className={labelClass}>Date of Birth</label>
                                <input name="dob" type="date" required
                                       value={form.dob} onChange={handleChange}
                                       className={inputClass} />
                            </div>
                            <div className="flex flex-col">
                                <label className={labelClass}>Gender</label>
                                <select name="gender" required
                                        value={form.gender} onChange={handleChange}
                                        className={inputClass}>
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Row 4: Password + Confirm */}
                        <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex flex-col relative">
                                <label className={labelClass}>Password</label>
                                <input name="password" type={eyeicon ? "text" : "password"} required
                                       placeholder="Min. 6 characters" value={form.password}
                                       onChange={handleChange} className={inputClass} />
                                <button type="button" onClick={() => setEyeIcon(!eyeicon)}
                                        className="absolute right-7 top-18 text-[#BB9668]">
                                    {eyeicon ? <OpenEye /> : <ClosedEye />}
                                </button>
                            </div>
                            <div className="flex flex-col relative">
                                <label className={labelClass}>Confirm Password</label>
                                <input name="confirmPassword" type={eyeicon ? "text" : "password"} required
                                       placeholder="Repeat password" value={form.confirmPassword}
                                       onChange={handleChange} className={inputClass} />
                                <button type="button" onClick={() => setEyeIcon(!eyeicon)}
                                        className="absolute right-7 top-18 text-[#BB9668]">
                                    {eyeicon ? <OpenEye /> : <ClosedEye />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                                className="w-full py-2.5 bg-[#33450E] text-[#DEDDCB] font-bold rounded-xl text-sm hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#33450E]/30 disabled:opacity-60 disabled:cursor-not-allowed transition-all mt-1">
                            {loading ? "Creating account..." : "Create Account"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    )
}