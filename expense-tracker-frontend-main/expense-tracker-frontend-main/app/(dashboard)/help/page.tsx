const faqs = [
    { q: "How do I add a family member?",              a: "Go to Members in the sidebar and click Add Member. Fill in their name, email, phone and relation. They will receive an invitation to create their subuser account." },
    { q: "Can a family member see my transactions?",   a: "No. Family members only see their own transactions. Only the main account holder can see all members' transactions." },
    { q: "What is the difference between Bank, MFS and Cash?", a: "Bank accounts are traditional bank accounts (DBBL, City Bank etc). MFS are mobile financial services (bKash, Nagad, Rocket). Cash is a single physical cash wallet." },
    { q: "How do I set a spending limit for a member?", a: "Go to Members, click Details on a member, and set their monthly spending limit. They will see a warning when they reach 80% of the limit." },
    { q: "Can I delete a transaction after adding it?", a: "Yes. Go to Expenses, click Details on any transaction and click Delete Transaction." },
    { q: "How do I generate a report?",                a: "Go to Reports. Use the filters at the top to select a month, transaction type and category. Click Export PDF or Export CSV to download." },
    { q: "What happens when I freeze an account?",     a: "A frozen account cannot be used for any new transactions. Existing transactions are preserved. Only the admin can freeze accounts." },
    { q: "Can I have multiple bank accounts?",         a: "Yes. You can add as many bank and MFS accounts as you need. However you can only have one Cash Wallet." },
]

const steps = [
    { n: "1", title: "Add your accounts",          desc: "Start by adding your bank, MFS and cash accounts under Accounts." },
    { n: "2", title: "Record your first income",   desc: "Go to Expenses, click Add Transaction, select Income and fill in the details." },
    { n: "3", title: "Invite a family member",     desc: "Go to Members and click Add Member to invite someone to your account." },
    { n: "4", title: "Generate your first report", desc: "Go to Reports, select a month and click Export PDF." },
]

export default function Help() {
    return (
        <main className="h-full flex flex-col w-full gap-4">

            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-8 py-4">
                <h1 className="text-xl font-bold text-[#33450E]">Help Center</h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                    Answers to common questions and getting started guide
                </p>
            </div>

            <div className="grid grid-cols-3 gap-4 flex-1">

                {/* FAQ */}
                <div className="col-span-2 flex flex-col gap-3">
                    <div className="bg-[#DEDDCB] border border-white/60 rounded-2xl p-5">
                        <h2 className="text-sm font-bold text-[#33450E] mb-4">
                            Frequently Asked Questions
                        </h2>
                        <div className="flex flex-col gap-3">
                            {faqs.map((faq, i) => (
                                <div key={i} className="bg-white/40 rounded-xl p-4">
                                    <p className="text-sm font-semibold text-[#33450E] mb-1">
                                        {faq.q}
                                    </p>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {faq.a}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right column */}
                <div className="flex flex-col gap-4">

                    {/* Getting started */}
                    <div className="bg-[#DEDDCB] border border-white/60 rounded-2xl p-5">
                        <h2 className="text-sm font-bold text-[#33450E] mb-4">
                            Getting Started
                        </h2>
                        <div className="flex flex-col gap-3">
                            {steps.map(s => (
                                <div key={s.n} className="flex gap-3 items-start">
                                    <div className="w-7 h-7 rounded-full bg-[#33450E] flex items-center justify-center text-xs font-bold text-[#DEDDCB] shrink-0">
                                        {s.n}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-[#33450E]">{s.title}</p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                                            {s.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="bg-[#33450E] rounded-2xl p-5 flex flex-col gap-3">
                        <h2 className="text-sm font-bold text-[#DEDDCB]">Contact Support</h2>
                        <p className="text-xs text-[#a8ba82] leading-relaxed">
                            Can't find what you're looking for? Reach out to our support team.
                        </p>
                        <a href="mailto:support@haltrack.com"
                           className="text-xs font-semibold text-[#DEDDCB] underline">
                            support@haltrack.com
                        </a>
                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] text-[#a8ba82]">Send a message</label>
                            <textarea
                                rows={3}
                                placeholder="Describe your issue..."
                                className="w-full bg-white/10 text-[#DEDDCB] placeholder:text-[#a8ba82] text-xs rounded-lg px-3 py-2 border border-white/20 focus:outline-none resize-none"
                            />
                            <button className="w-full py-2 bg-[#DEDDCB] text-[#33450E] text-xs font-bold rounded-lg hover:opacity-90 mt-1">
                                Send Message
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}