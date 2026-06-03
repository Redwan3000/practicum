"use client"

import { useState, useEffect } from "react"
import { useRouter }           from "next/navigation"
import { Separator }           from "@/components/ui/separator"
import { getProfile, updateProfile, changePassword } from "@/lib/services/userService"
import { logout } from "@/lib/services/authService"

const inputClass = `
    w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
    focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white/60
`

export default function ProfileForm() {
    const router = useRouter()

    const [profile, setProfile] = useState({
        firstName: "",
        lastName:  "",
        email:     "",
        phone:     "",
    })
    const [profileLoading, setProfileLoading] = useState(true)
    const [profileSaved,   setProfileSaved]   = useState(false)
    const [profileError,   setProfileError]   = useState("")

    const [passwords, setPasswords] = useState({
        current: "", newPass: "", confirm: "",
    })
    const [passwordSaved, setPasswordSaved] = useState(false)
    const [passwordError, setPasswordError] = useState("")

    // fetch real profile on mount
    useEffect(() => {
        getProfile()
            .then(data => {
                setProfile({
                    firstName: data.firstName || "",
                    lastName:  data.lastName  || "",
                    email:     data.email     || "",
                    phone:     data.phone     || "",
                })
            })
            .catch(() => {
                // fallback to localStorage if API fails
                try {
                    const stored = JSON.parse(
                        localStorage.getItem("user") || "{}"
                    )
                    const parts = (stored.fullName || "").split(" ")
                    setProfile({
                        firstName: parts[0] || "",
                        lastName:  parts.slice(1).join(" ") || "",
                        email:     stored.email || "",
                        phone:     stored.phone || "",
                    })
                } catch {}
            })
            .finally(() => setProfileLoading(false))
    }, [])

    function handleProfileChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        setProfile({ ...profile, [e.target.name]: e.target.value })
        setProfileSaved(false)
        setProfileError("")
    }

    function handlePasswordChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        setPasswords({ ...passwords, [e.target.name]: e.target.value })
        setPasswordSaved(false)
        setPasswordError("")
    }

    async function saveProfile() {
        try {
            const updated = await updateProfile({
                firstName: profile.firstName,
                lastName:  profile.lastName,
                email:     profile.email,
                phone:     profile.phone,
            })
            setProfile({
                firstName: updated.firstName,
                lastName:  updated.lastName,
                email:     updated.email,
                phone:     updated.phone,
            })
            setProfileSaved(true)
        } catch (err: any) {
            setProfileError(err.message || "Failed to save profile")
        }
    }

    async function handleSavePassword() {
        if (!passwords.current)
            return setPasswordError("Enter your current password")
        if (passwords.newPass.length < 6)
            return setPasswordError("At least 6 characters required")
        if (passwords.newPass !== passwords.confirm)
            return setPasswordError("Passwords do not match")
        try {
            await changePassword({
                currentPassword: passwords.current,
                newPassword:     passwords.newPass,
            })
            setPasswordSaved(true)
            setPasswords({ current: "", newPass: "", confirm: "" })
        } catch (err: any) {
            setPasswordError(err.message || "Failed to change password")
        }
    }

    function handleLogout() {
        logout()
        router.push("/login")
    }

    function handleDeleteAccount() {
        const confirmed = window.confirm(
            "Are you sure? This action cannot be undone."
        )
        if (!confirmed) return
        logout()
        router.push("/register")
    }

    const fullName = `${profile.firstName} ${profile.lastName}`.trim()

    function initials(name: string) {
        return name
            .split(" ")
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2)
    }

    return (
        <div className="grid grid-cols-2 gap-4 flex-1">

            {/* ── Left — profile ── */}
            <div className="flex flex-col gap-4">

                <div className="bg-[#33450E] rounded-2xl p-6 flex flex-col items-center gap-3">
                    <div className="w-20 h-20 rounded-full bg-[#DEDDCB] flex items-center justify-center text-3xl font-bold text-[#33450E]">
                        {profileLoading ? "…" : initials(fullName || "U")}
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-[#DEDDCB] text-lg">
                            {profileLoading ? "Loading…" : fullName || "—"}
                        </p>
                        <p className="text-[#a8ba82] text-xs mt-0.5">
                            {profile.email}
                        </p>
                        <p className="text-[#a8ba82] text-xs">
                            {profile.phone}
                        </p>
                    </div>
                    <span className="text-[10px] px-3 py-1 rounded-full bg-green-500/20 text-green-400 font-semibold uppercase tracking-wide">
                        Active account
                    </span>
                </div>

                <div className="bg-[#DEDDCB] border border-white/60 rounded-2xl p-5 flex flex-col gap-3 flex-1">
                    <p className="text-sm font-bold text-[#33450E]">
                        Personal Information
                    </p>
                    <Separator className="bg-white/40" />

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            First Name
                        </label>
                        <input name="firstName" value={profile.firstName}
                               onChange={handleProfileChange}
                               className={inputClass} placeholder="First name" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            Last Name
                        </label>
                        <input name="lastName" value={profile.lastName}
                               onChange={handleProfileChange}
                               className={inputClass} placeholder="Last name" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            Email
                        </label>
                        <input name="email" type="email" value={profile.email}
                               onChange={handleProfileChange}
                               className={inputClass} placeholder="your@email.com" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            Phone
                        </label>
                        <input name="phone" type="tel" value={profile.phone}
                               onChange={handleProfileChange}
                               className={inputClass} placeholder="01XXXXXXXXX" />
                    </div>

                    {profileError && (
                        <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                            {profileError}
                        </p>
                    )}

                    <button onClick={saveProfile}
                            className="w-full py-2 bg-[#33450E] text-[#DEDDCB] text-sm font-bold rounded-lg hover:opacity-90 transition-opacity mt-auto">
                        {profileSaved ? "✓ Profile Saved" : "Save Profile"}
                    </button>
                </div>
            </div>

            {/* ── Right — password + danger ── */}
            <div className="flex flex-col gap-4">

                <div className="bg-[#DEDDCB] border border-white/60 rounded-2xl p-5 flex flex-col gap-3 flex-1">
                    <p className="text-sm font-bold text-[#33450E]">
                        Change Password
                    </p>
                    <Separator className="bg-white/40" />

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            Current Password
                        </label>
                        <input name="current" type="password"
                               value={passwords.current}
                               onChange={handlePasswordChange}
                               className={inputClass} placeholder="••••••••" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            New Password
                        </label>
                        <input name="newPass" type="password"
                               value={passwords.newPass}
                               onChange={handlePasswordChange}
                               className={inputClass} placeholder="••••••••" />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold text-[#33450E]">
                            Confirm New Password
                        </label>
                        <input name="confirm" type="password"
                               value={passwords.confirm}
                               onChange={handlePasswordChange}
                               className={inputClass} placeholder="••••••••" />
                    </div>

                    {passwordError && (
                        <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                            {passwordError}
                        </p>
                    )}

                    <button onClick={handleSavePassword}
                            className="w-full py-2 bg-[#33450E] text-[#DEDDCB] text-sm font-bold rounded-lg hover:opacity-90 transition-opacity mt-auto">
                        {passwordSaved ? "✓ Password Updated" : "Update Password"}
                    </button>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex flex-col gap-3">
                    <p className="text-sm font-bold text-red-700">Danger Zone</p>
                    <Separator className="bg-red-200" />
                    <p className="text-xs text-red-500">
                        These actions are permanent and cannot be undone.
                    </p>
                    <div className="flex gap-3">
                        <button onClick={handleLogout}
                                className="flex-1 py-2 border border-red-300 text-red-700 text-sm font-semibold rounded-lg hover:bg-red-100 transition-colors">
                            Log Out
                        </button>
                        <button onClick={handleDeleteAccount}
                                className="flex-1 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}