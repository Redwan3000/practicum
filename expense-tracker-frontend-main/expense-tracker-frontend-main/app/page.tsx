import Link from "next/link"
import Image from "next/image"

const features = [
  {
    icon: "💳",
    title: "Multi-Account Management",
    desc: "Add bank accounts, mobile banking (bKash, Nagad, Rocket) and a cash wallet. Track balances across all of them in one place.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family Spending Control",
    desc: "Add family members as subusers. Assign accounts, set monthly spending limits, and see exactly what each member spends.",
  },
  {
    icon: "📊",
    title: "Smart Reports",
    desc: "Generate income and expense reports by month, category, account or family member. Export to PDF or CSV anytime.",
  },
  {
    icon: "🔔",
    title: "Spending Limits & Alerts",
    desc: "Set limits per subuser. Get warned when they hit 80% of their limit. Freeze or restrict accounts instantly.",
  },
  {
    icon: "📈",
    title: "Visual Dashboard",
    desc: "See your cash flow, income vs expense ratio, and category breakdown at a glance with clean charts updated in real time.",
  },
  {
    icon: "🔒",
    title: "Role-Based Access",
    desc: "Main users, subusers and admins each see exactly what they need. Nothing more, nothing less.",
  },
]

const steps = [
  { step: "01", title: "Create your account",    desc: "Sign up as the main account holder in under a minute."              },
  { step: "02", title: "Add your accounts",       desc: "Link your bank, MFS, and cash wallet accounts."                    },
  { step: "03", title: "Invite family members",   desc: "Add subusers, assign accounts and set spending limits."            },
  { step: "04", title: "Track every transaction", desc: "Log income, expenses and transfers. Balances update instantly."    },
  { step: "05", title: "Generate reports",        desc: "Filter by date, category or member and export anytime."            },
]

const roles = [
  {
    role: "Main User",
    color: "bg-[#33450E]",
    textColor: "text-[#DEDDCB]",
    subColor: "text-[#a8ba82]",
    points: [
      "Full control over all accounts",
      "See all family transactions",
      "Set limits for subusers",
      "Generate any report",
    ],
  },
  {
    role: "Family Member",
    color: "bg-[#BB9668]",
    textColor: "text-white",
    subColor: "text-white/70",
    points: [
      "Access assigned accounts",
      "Log own transactions",
      "View own spending",
      "Respect spending limits",
    ],
  },
  {
    role: "Admin",
    color: "bg-[#1a1a2e]",
    textColor: "text-white",
    subColor: "text-white/50",
    points: [
      "Platform-wide visibility",
      "Manage all users",
      "Freeze any account",
      "View all transactions",
    ],
  },
]

export default function Hero() {
  return (
      <div className="min-h-screen bg-[#F2F2F2] overflow-y-auto">

        {/* ── Navbar ── */}
        <nav className="sticky top-0 z-50 bg-[#DBD9BC]/90 backdrop-blur border-b border-white/40 px-12 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/sidebarIcons/main_logo.png" alt="logo" width={36} height={36} />
            <span className="font-extrabold font-serif text-[#33450E] text-xl">Haltrack</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <button className="px-5 py-2 text-sm font-bold text-[#33450E] border-2 border-[#33450E]/30 rounded-xl hover:bg-[#33450E]/10 transition-all">
                Login
              </button>
            </Link>
            <Link href="/register">
              <button className="px-5 py-2 text-sm font-bold bg-[#33450E] text-[#DEDDCB] rounded-xl hover:opacity-90 transition-all">
                Get Started
              </button>
            </Link>
          </div>
        </nav>

        {/* ── Hero section ── */}
        <section className="bg-[#DBD9BC] border-b border-white/40">
          <div className="max-w-6xl mx-auto px-12 py-20 flex items-center gap-16">
            <div className="flex-1 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                            <span className="text-xs px-3 py-1 rounded-full bg-[#33450E]/10 text-[#33450E] font-semibold border border-[#33450E]/20">
                                Family Finance Tracker
                            </span>
              </div>
              <h1 className="font-extrabold font-serif text-[#33450E] text-6xl leading-tight">
                Money is Honey.<br />
                <span className="text-[#BB9668]">Track every drop.</span>
              </h1>
              <p className="text-[#33450E]/60 text-lg leading-relaxed max-w-lg">
                Haltrack helps families manage their finances together —
                track expenses, set limits, assign accounts, and generate
                reports all in one place.
              </p>
              <div className="flex gap-3">
                <Link href="/register">
                  <button className="px-8 py-3 bg-[#33450E] text-[#DEDDCB] font-bold rounded-xl text-base hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#33450E]/30 transition-all">
                    Get Started — it's free
                  </button>
                </Link>
                <Link href="/login">
                  <button className="px-8 py-3 border-2 border-[#33450E]/30 text-[#33450E] font-bold rounded-xl text-base hover:bg-[#33450E]/10 hover:-translate-y-0.5 transition-all">
                    Login
                  </button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {["Bank accounts", "Mobile banking", "Cash wallet", "Family members", "Spending limits", "Reports"].map(f => (
                    <span key={f} className="text-xs px-3 py-1 rounded-full bg-white/60 text-[#33450E] font-medium border border-[#33450E]/10">
                                    {f}
                                </span>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <Image src="/sidebarIcons/main_logo.png" alt="Haltrack"
                     width={280} height={280} className="animate-pulse opacity-80" />
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="max-w-6xl mx-auto px-12 py-20">
          <div className="text-center mb-12">
            <h2 className="font-extrabold font-serif text-[#33450E] text-4xl mb-3">
              Everything your family needs
            </h2>
            <p className="text-[#33450E]/50 text-base">
              Built specifically for Bangladeshi families managing money together.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {features.map((f) => (
                <div key={f.title} className="bg-[#DBD9BC] border border-white/60 rounded-2xl p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform">
                  <span className="text-3xl">{f.icon}</span>
                  <h3 className="font-bold text-[#33450E] text-base">{f.title}</h3>
                  <p className="text-[#33450E]/60 text-sm leading-relaxed">{f.desc}</p>
                </div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="bg-[#33450E] py-20">
          <div className="max-w-6xl mx-auto px-12">
            <div className="text-center mb-12">
              <h2 className="font-extrabold font-serif text-[#DEDDCB] text-4xl mb-3">
                How it works
              </h2>
              <p className="text-[#a8ba82] text-base">
                Up and running in five simple steps.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {steps.map((s, i) => (
                  <div key={s.step} className="flex items-center gap-6 bg-white/5 border border-white/10 rounded-2xl px-8 py-5">
                                <span className="font-extrabold font-serif text-[#BB9668] text-3xl shrink-0 w-12">
                                    {s.step}
                                </span>
                    <div className="flex-1">
                      <p className="font-bold text-[#DEDDCB] text-base">{s.title}</p>
                      <p className="text-[#a8ba82] text-sm mt-0.5">{s.desc}</p>
                    </div>
                    {i < steps.length - 1 && (
                        <span className="text-[#a8ba82] text-xl shrink-0">→</span>
                    )}
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Roles ── */}
        <section className="max-w-6xl mx-auto px-12 py-20">
          <div className="text-center mb-12">
            <h2 className="font-extrabold font-serif text-[#33450E] text-4xl mb-3">
              Built for every role
            </h2>
            <p className="text-[#33450E]/50 text-base">
              Different views, different controls — everyone sees what they need.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {roles.map((r) => (
                <div key={r.role} className={`${r.color} rounded-2xl p-6 flex flex-col gap-4`}>
                  <h3 className={`font-extrabold font-serif text-xl ${r.textColor}`}>{r.role}</h3>
                  <ul className="flex flex-col gap-2">
                    {r.points.map(p => (
                        <li key={p} className={`text-sm flex items-center gap-2 ${r.subColor}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                          {p}
                        </li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-[#DBD9BC] border-t border-white/40 py-20">
          <div className="max-w-2xl mx-auto px-12 text-center flex flex-col items-center gap-6">
            <Image src="/sidebarIcons/main_logo.png" alt="logo" width={60} height={60} className="animate-pulse" />
            <h2 className="font-extrabold font-serif text-[#33450E] text-4xl">
              Start tracking today
            </h2>
            <p className="text-[#33450E]/60 text-base leading-relaxed">
              Join families already using Haltrack to take control
              of their finances. Free to use, easy to set up.
            </p>
            <div className="flex gap-3 w-full max-w-sm">
              <Link href="/register" className="flex-1">
                <button className="w-full py-3 bg-[#33450E] text-[#DEDDCB] font-bold rounded-xl hover:opacity-90 hover:-translate-y-0.5 transition-all">
                  Get Started
                </button>
              </Link>
              <Link href="/login" className="flex-1">
                <button className="w-full py-3 border-2 border-[#33450E]/30 text-[#33450E] font-bold rounded-xl hover:bg-[#33450E]/10 transition-all">
                  Login
                </button>
              </Link>
            </div>
            <p className="text-xs text-[#BB9668]/60">
              Haltrack — Your money, your family, your control.
            </p>
          </div>
        </section>

      </div>
  )
}