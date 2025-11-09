export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200/60 bg-white/80 backdrop-blur dark:border-zinc-800/60 dark:bg-black/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight">Agentic Marketing Plan</div>
          <nav className="hidden gap-6 text-sm sm:flex">
            <a href="#concept" className="hover:underline">Concept</a>
            <a href="#research" className="hover:underline">Research</a>
            <a href="#model" className="hover:underline">Business Model</a>
            <a href="#legal" className="hover:underline">Legal</a>
            <a href="#costs" className="hover:underline">Costs</a>
            <a href="#services" className="hover:underline">Services</a>
            <a href="#tools" className="hover:underline">Tools</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <section className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Future-Ready Marketing Agency in India
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-zinc-600 dark:text-zinc-400">
            A complete, step-by-step setup plan to build a unique, AI-native
            marketing firm tailored to India?s diverse, digital-first, and
            regional markets. Designed to stand out from traditional agencies
            with productized services, performance alignment, and automation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a href="#concept" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Concept & Vision</a>
            <a href="#research" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Market Research</a>
            <a href="#model" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Business Model</a>
            <a href="#legal" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Legal Setup</a>
            <a href="#costs" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Costs</a>
            <a href="#services" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Service Portfolio</a>
            <a href="#tools" className="rounded-full border border-zinc-300 px-4 py-2 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">Tools & Tech</a>
          </div>
        </section>

        <section id="concept" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Business Concept & Vision</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Position the agency as an <span className="font-medium">AI-native, regional-first, performance-aligned</span> partner that fuses
            <span className="font-medium">storytelling, influencers, vernacular creativity, and automation</span>. Focus on Tier-2/3 brands,
            D2C, SMBs, and modern enterprises expanding across India?s linguistic markets.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
            <li><span className="font-medium">Niche:</span> Regional-language brand building + AI-powered content engine + influencer-market fit.</li>
            <li><span className="font-medium">Point of View:</span> Creative that sells ? every asset mapped to measurable outcomes.</li>
            <li><span className="font-medium">Differentiators:</span> Productized offers, transparent pricing, performance SLAs, automation-first ops.</li>
            <li><span className="font-medium">Vision (3 years):</span> Top-10 AI-led regional marketing partner with 35% EBITDA margins.</li>
          </ul>
        </section>

        <section id="research" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Market Research & Gap Analysis</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            The Indian marketing scene is crowded in metros, yet <span className="font-medium">under-served in vernacular, creator-commerce, and SMB automation</span>.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
            <li><span className="font-medium">Underserved:</span> Regional-language content at scale (Hindi, Tamil, Telugu, Bengali, Marathi, Kannada).</li>
            <li><span className="font-medium">Gaps:</span> Tier-2/3 creator collaborations, WhatsApp Commerce, UPI-native funnels, AI-driven ad ops.</li>
            <li><span className="font-medium">Opportunities:</span> Performance PR, micro-influencers by pin-code, retailer enablement, low-cost automation.</li>
            <li><span className="font-medium">Threats:</span> Agency commoditization, platform CAC inflation, in-house brand teams.</li>
          </ul>
          <div className="mt-4 rounded-lg border border-zinc-200 p-4 text-sm dark:border-zinc-800">
            <p className="font-medium">Validation sources:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Meta/Google vernacular ad growth, Jio-scale internet, ONDC pilots.</li>
              <li>Uptick in D2C/SMB spends; influencer ROI for regional brands.</li>
              <li>Bharat commerce (UPI, WhatsApp, COD) and creator-led discovery.</li>
            </ul>
          </div>
        </section>

        <section id="model" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Business Model & Revenue Streams</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
            <li><span className="font-medium">Subscriptions (Productized):</span> AI content packs, vernacular reels, blog-to-reel, UGC bundles.</li>
            <li><span className="font-medium">Retainers:</span> Full-funnel growth (paid + organic + creator + CRM) with monthly SLA.</li>
            <li><span className="font-medium">Performance-based:</span> Revenue share, lead-based pricing, CPA/CPL with guardrails.</li>
            <li><span className="font-medium">Hybrid:</span> Base fee + performance incentives; transparent rate cards.</li>
            <li><span className="font-medium">Add-ons:</span> Branding sprints, PR drops, landing pages, WhatsApp automations, AI enablement.</li>
          </ul>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="text-sm font-semibold">Starter</p>
              <p className="text-2xl font-bold">?49,000/mo</p>
              <p className="mt-1 text-sm text-zinc-500">Productized content + light ads</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="text-sm font-semibold">Growth</p>
              <p className="text-2xl font-bold">?1,25,000/mo</p>
              <p className="mt-1 text-sm text-zinc-500">Full-funnel + influencer pack</p>
            </div>
            <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="text-sm font-semibold">Performance</p>
              <p className="text-2xl font-bold">Base + Rev Share</p>
              <p className="mt-1 text-sm text-zinc-500">CPA/CPL alignment, dashboards</p>
            </div>
          </div>
        </section>

        <section id="legal" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Legal Setup & Registrations (India)</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
            <li><span className="font-medium">Entity:</span> LLP or Pvt Ltd (scales better than proprietorship).</li>
            <li><span className="font-medium">PAN/TAN:</span> For taxation and TDS compliance.</li>
            <li><span className="font-medium">GST Registration:</span> Mandatory if turnover ? ?20L (service threshold) or inter-state supply.</li>
            <li><span className="font-medium">MSME (Udyam):</span> Access to benefits, tenders, easier credit.</li>
            <li><span className="font-medium">Trademark:</span> Brand name and logo (Class 35/42).</li>
            <li><span className="font-medium">Contracts:</span> MSA, SOW, NDA, influencer agreements, subcontractor SLAs.</li>
            <li><span className="font-medium">Data & Advertising:</span> IT Act, DPDP compliance, platform ad policies.</li>
            <li><span className="font-medium">Finance Stack:</span> Current account, accounting (Zoho/QuickBooks), GST filings, TDS, PF/ESI if applicable.</li>
          </ul>
        </section>

        <section id="costs" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Initial Investment & Cost Breakdown (INR)</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">Lean 6-month runway for a 6?8 person core team.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-900">
                  <th className="border border-zinc-200 px-3 py-2 text-left dark:border-zinc-800">Category</th>
                  <th className="border border-zinc-200 px-3 py-2 text-left dark:border-zinc-800">Monthly</th>
                  <th className="border border-zinc-200 px-3 py-2 text-left dark:border-zinc-800">6-Month</th>
                  <th className="border border-zinc-200 px-3 py-2 text-left dark:border-zinc-800">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-3 py-2 dark:border-zinc-800">Salaries (6?8 ppl)</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?8,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?48,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">Creative, growth, ops, sales</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2 dark:border-zinc-800">Tools & SaaS</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?1,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?6,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">AI, analytics, design, PM</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2 dark:border-zinc-800">Marketing & Sales</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?1,50,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?9,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">Founder brand, events, ads</td>
                </tr>
                <tr>
                  <td className="border px-3 py-2 dark:border-zinc-800">Ops (legal, infra)</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?50,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?3,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">Incorporation, filings, cowork</td>
                </tr>
                <tr className="font-semibold">
                  <td className="border px-3 py-2 dark:border-zinc-800">Total</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?11,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">?66,00,000</td>
                  <td className="border px-3 py-2 dark:border-zinc-800">~?66L runway (6 months)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Bootstrap using retainers + upfront sprint fees. Keep variable pool for creators/production.
          </p>
        </section>

        <section id="services" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Service Portfolio</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">Branding & Strategy</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Positioning sprints, messaging, visual identity, brand kits (vernacular-ready).</li>
                <li>Story architecture: founder-led narrative, category POV, community hooks.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">AI-Driven Content Engine</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Blog ? Reel ? Shorts repurposing; multilingual generation + QA.</li>
                <li>Template libraries for reels, carousels, WhatsApp catalogs.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Performance & Growth</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Meta/Google ads, SEO, CRO, landing pages, UPI-native flows.</li>
                <li>WhatsApp automation, CRM, email/SMS drips, ONDC/marketplace enablement.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Influencer + Local Brand Fusion</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Creator-market fit, pin-code targeting, micro-creator pods, performance PR.</li>
                <li>Usage rights, UGC funnels, affiliate tracking, storefront drops.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Analytics & Attribution</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Source-of-truth dashboards, MMM-lite, cohort reports, SLA tracking.</li>
                <li>Lead quality scoring, revenue-linked campaigns.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">PR & Community</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Performance PR, regional media, founder community, micro-events.</li>
                <li>Playbooks: product launches, festive drops, city-takeovers.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="tools" className="mb-12 rounded-2xl border border-zinc-200/60 bg-white p-8 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Tools & Tech Stack</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">AI & Automation</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>OpenAI/Anthropic for copy/ideation; ElevenLabs for VO; Descript/CapCut/Premiere.</li>
                <li>Zapier/Make, WhatsApp Cloud API, Typebot/WATI for flows.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Design & Content</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Figma, Canva Pro (brand kits), Midjourney/Firefly for concepts.</li>
                <li>Notion/Confluence for wikis, Frame.io for reviews.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Growth & Analytics</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>GA4, Looker Studio, Mixpanel/Amplitude (as needed), Triple Whale for D2C.</li>
                <li>Superlinks/Unique couponing for influencer attribution.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Ops & Finance</h3>
              <ul className="mt-2 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                <li>Zoho Books/QuickBooks, Razorpay/Stripe, Asana/Jira, Slack.</li>
                <li>DocuSign/Leegality, Google Workspace, password vault (1Password).</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-16 rounded-2xl border border-zinc-200/60 bg-gradient-to-br from-zinc-50 to-white p-8 shadow-sm dark:border-zinc-800/60 dark:from-zinc-950 dark:to-zinc-950">
          <h2 className="text-2xl font-semibold tracking-tight">Execution Roadmap (90/180/365 days)</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
            <li><span className="font-medium">0?90 days:</span> Incorporation, brand site, 3 productized offers, 5 lighthouse clients, dashboards.</li>
            <li><span className="font-medium">90?180 days:</span> Creator pods in 5 cities, vernacular content engine, 20 retainer clients.</li>
            <li><span className="font-medium">180?365 days:</span> Add PR, community, MMM-lite; hit 30%+ EBITDA on retainers.</li>
          </ol>
          <p className="mt-4 text-sm text-zinc-500">KPIs: MRR, client NPS, CAC:LTV, SLA adherence, attribution quality.</p>
        </section>

        <footer className="my-10 text-center text-sm text-zinc-500">
          ? {new Date().getFullYear()} Agentic Marketing Plan ? Built with Next.js
        </footer>
      </main>
    </div>
  );
}
