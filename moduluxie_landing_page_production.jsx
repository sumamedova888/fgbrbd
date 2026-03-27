export default function ModuluxieLandingPage() {
  const services = [
    {
      title: "Social Media Management",
      price: "From $1,000/mo",
      description:
        "Consistent content, brand positioning, and platform management designed to keep your business visible and credible.",
      features: [
        "Content strategy and monthly planning",
        "Post design and scheduling",
        "Caption writing and brand messaging",
        "Platform management and consistency",
      ],
      cta: "Book a Strategy Call",
      href: "#book",
      highlight: false,
    },
    {
      title: "Full Marketing Management",
      price: "From $2,000–$3,000/mo",
      description:
        "A complete growth system with Meta Ads, Google Ads, conversion tracking, and continuous optimization focused on ROI.",
      features: [
        "Meta Ads management",
        "Google Ads management",
        "Creative direction and testing",
        "Tracking, reporting, and optimization",
      ],
      cta: "Book a Strategy Call",
      href: "#book",
      highlight: true,
      badge: "Most Popular",
    },
    {
      title: "Custom AI Automation",
      price: "Custom Pricing",
      description:
        "Tailored AI systems built around your workflow to reduce manual work, improve follow-up speed, and support scale.",
      features: [
        "Lead qualification automation",
        "WhatsApp and CRM workflows",
        "Follow-up and pipeline automation",
        "Custom business process automation",
      ],
      cta: "WhatsApp Consultation",
      href: "http://wa.me/995591088216",
      highlight: false,
    },
  ];

  const proofCards = [
    {
      title: "Google Ads Performance",
      text: "Show live campaign screenshots focused on qualified leads, conversions, and cost efficiency.",
    },
    {
      title: "Meta Ads Results",
      text: "Add visuals from active campaigns that demonstrate funnel performance and optimization work.",
    },
    {
      title: "Conversion Tracking",
      text: "Include dashboards that show measurable reporting, attribution, and campaign visibility.",
    },
  ];

  const automationCards = [
    {
      title: "Lead Qualification",
      text: "Display flows where AI filters or routes leads before human follow-up.",
    },
    {
      title: "WhatsApp Automations",
      text: "Show automated conversations, reminders, and fast response systems.",
    },
    {
      title: "CRM Workflows",
      text: "Add automations that connect forms, ads, pipelines, and follow-up sequences.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Strategy",
      text: "We audit your current marketing, identify gaps, and define the right growth system for your business.",
    },
    {
      number: "02",
      title: "Build",
      text: "We create the right mix of content, campaigns, automation, and tracking based on your goals.",
    },
    {
      number: "03",
      title: "Launch",
      text: "Your campaigns and workflows go live with proper structure, measurement, and optimization in place.",
    },
    {
      number: "04",
      title: "Scale",
      text: "We improve performance, refine what works, and build momentum through consistent execution.",
    },
  ];

  const audiences = [
    "Service Businesses",
    "Real Estate Brands",
    "Clinics and Wellness",
    "Coaches and Consultants",
    "Growth-Focused Companies",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-red-600/30 selection:text-white">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes floaty {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.05); }
        }
        .floaty { animation: floaty 6s ease-in-out infinite; }
        .glowPulse { animation: pulseGlow 5s ease-in-out infinite; }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="text-lg font-semibold tracking-[0.18em] text-white uppercase">
            Moduluxie
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#automation" className="transition hover:text-white">Automations</a>
            <a href="#process" className="transition hover:text-white">Process</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <a
            id="book"
            href="https://calendly.com/"
            className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-500"
          >
            Book a Call
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.16),transparent_30%),radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_25%)]" />
          <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-red-600/20 blur-3xl glowPulse" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-red-500/10 blur-3xl glowPulse" />

          <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-white/70">
                Paid Ads • AI Automation • Social Growth
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Build a <span className="text-red-500">Marketing System</span> That Drives Real Revenue
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                We help businesses generate qualified leads, automate operations, and scale with paid ads, AI systems, and performance-driven execution.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="https://calendly.com/"
                  className="rounded-full bg-red-600 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-red-500"
                >
                  Book a Strategy Call
                </a>
                <a
                  href="http://wa.me/995591088216"
                  className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                  WhatsApp Consultation
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/55">
                <span>Trusted by international clients</span>
                <span>Performance focused</span>
                <span>Built for growth, not noise</span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-red-600/20 blur-2xl lg:block" />
              <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur">
                <div className="grid gap-4">
                  <div className="floaty rounded-[1.6rem] border border-white/10 bg-neutral-900/80 p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-white/45">Live performance</p>
                        <h3 className="mt-2 text-lg font-medium">Campaign dashboard</h3>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">Active</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <p className="text-xs text-white/45">Leads</p>
                        <p className="mt-3 text-2xl font-semibold">128</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <p className="text-xs text-white/45">CTR</p>
                        <p className="mt-3 text-2xl font-semibold">4.8%</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <p className="text-xs text-white/45">CPL</p>
                        <p className="mt-3 text-2xl font-semibold">$12</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.6rem] border border-white/10 bg-neutral-900/80 p-5">
                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">Meta Ads</p>
                      <div className="mt-6 h-32 rounded-2xl border border-dashed border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.02] flex items-center justify-center text-sm text-white/35">
                        Add campaign screenshot
                      </div>
                    </div>

                    <div className="rounded-[1.6rem] border border-white/10 bg-neutral-900/80 p-5">
                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">AI workflow</p>
                      <div className="mt-6 h-32 rounded-2xl border border-dashed border-white/10 bg-gradient-to-br from-red-600/10 to-white/[0.02] flex items-center justify-center text-sm text-white/35">
                        Add automation screenshot
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-7xl gap-4 px-6 py-5 text-sm text-white/60 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
            <div>Paid Ads Strategy</div>
            <div>AI Automations</div>
            <div>Lead Generation Systems</div>
            <div>Conversion-Focused Execution</div>
            <div>International Client Delivery</div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Positioning</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Most Marketing Fails Because It Is Not a System
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              Running ads alone is not enough. Posting content alone is not enough. Real growth happens when lead generation, follow-up, conversion, and automation work together.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Qualified Lead Generation",
                text: "Campaigns designed to attract the right audience, not just traffic.",
              },
              {
                title: "Conversion-Focused Systems",
                text: "Every step is built to turn interest into inquiries, calls, and revenue.",
              },
              {
                title: "Automation That Saves Time",
                text: "Reduce manual work and respond faster with smarter workflows.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:bg-white/[0.05]"
              >
                <div className="mb-5 h-12 w-12 rounded-2xl bg-red-600/10 ring-1 ring-red-500/20" />
                <h3 className="text-xl font-medium">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Services</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Services Designed for Growth
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              Choose the level of support your business needs, from brand consistency to full-scale growth systems and custom automation.
            </p>
          </div>

          <div className="mt-14 grid gap-6 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className={[
                  "relative rounded-[2rem] border p-8 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1",
                  service.highlight
                    ? "border-red-500/40 bg-gradient-to-b from-red-600/10 to-white/[0.03]"
                    : "border-white/10 bg-white/[0.03]",
                ].join(" ")}
              >
                {service.badge ? (
                  <div className="absolute right-6 top-6 rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white">
                    {service.badge}
                  </div>
                ) : null}

                <h3 className="text-2xl font-medium">{service.title}</h3>
                <p className="mt-3 text-lg font-medium text-red-400">{service.price}</p>
                <p className="mt-5 leading-7 text-white/65">{service.description}</p>

                <ul className="mt-8 space-y-4 text-sm text-white/75">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={service.href}
                  className={[
                    "mt-10 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium transition",
                    service.highlight
                      ? "bg-red-600 text-white hover:bg-red-500"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white hover:text-black",
                  ].join(" ")}
                >
                  {service.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Ads proof</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Real Campaigns. Real Performance.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              No fake case studies. No vague claims. Use this section to show real campaign screenshots from Google Ads and Meta Ads accounts you manage.
            </p>
            <p className="mt-4 leading-7 text-white/55">
              Add visuals that highlight qualified leads, conversion flow, optimization, and measurable outcomes.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://calendly.com/"
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-red-500"
              >
                Book a Strategy Call
              </a>
              <a
                href="http://wa.me/995591088216"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-black"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2 rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
              <div className="h-72 rounded-[1.4rem] border border-dashed border-white/10 bg-neutral-900/80 flex items-center justify-center text-white/35">
                Featured campaign screenshot
              </div>
              <p className="mt-4 text-sm text-white/55">Use your strongest dashboard or campaign performance image here.</p>
            </div>

            {proofCards.map((card) => (
              <div key={card.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 md:col-span-1">
                <div className="h-40 rounded-[1.2rem] border border-dashed border-white/10 bg-neutral-900/80 flex items-center justify-center text-white/35">
                  Screenshot
                </div>
                <h3 className="mt-4 text-lg font-medium">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="automation" className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2 rounded-[2rem] border border-white/10 bg-gradient-to-br from-red-600/10 to-white/[0.03] p-5">
              <div className="h-72 rounded-[1.4rem] border border-dashed border-white/10 bg-neutral-900/80 flex items-center justify-center text-white/35">
                Featured automation screenshot
              </div>
              <p className="mt-4 text-sm text-white/55">Place your strongest automation image here. Prefer flows that clearly show logic, steps, or system movement.</p>
            </div>

            {automationCards.map((card) => (
              <div key={card.title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 md:col-span-1">
                <div className="h-40 rounded-[1.2rem] border border-dashed border-white/10 bg-neutral-900/80 flex items-center justify-center text-white/35">
                  Automation visual
                </div>
                <h3 className="mt-4 text-lg font-medium">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{card.text}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">AI automations</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              AI Systems That Work for Your Business
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              We create custom automation systems that reduce manual work, improve response time, and support faster, smarter operations.
            </p>

            <div className="mt-8 space-y-4 text-white/75">
              {[
                "Faster lead response",
                "Smarter follow-up workflows",
                "Reduced manual workload",
                "Scalable systems tailored to your business",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="http://wa.me/995591088216"
              className="mt-10 inline-flex rounded-full bg-red-600 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-red-500"
            >
              WhatsApp Consultation
            </a>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Process</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">How It Works</h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              A simple, structured process designed to move from strategy to execution and then to scale.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
                <p className="text-sm font-medium tracking-[0.26em] text-red-400">{step.number}</p>
                <h3 className="mt-4 text-2xl font-medium">{step.title}</h3>
                <p className="mt-4 leading-7 text-white/60">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Best fit</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Built for Businesses Ready to Scale
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/65">
                We work best with businesses that want real systems, better lead quality, stronger follow-up, and long-term growth.
              </p>
              <p className="mt-4 leading-7 text-white/50">
                If you are looking for cheap marketing or random posting, this is not the right fit.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {audiences.map((audience) => (
                <div
                  key={audience}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm text-white/75"
                >
                  {audience}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Why clients choose us</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Sharp Strategy. Clean Execution. Systems That Scale.
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/65">
                We combine performance marketing, AI implementation, and structured execution to help businesses grow with clarity.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                "Performance-driven strategy",
                "AI integration that saves time",
                "Clear communication and fast execution",
                "Built for scalable growth",
              ].map((item) => (
                <div key={item} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
                  <div className="mb-5 h-12 w-12 rounded-2xl bg-red-600/10 ring-1 ring-red-500/20" />
                  <h3 className="text-lg font-medium">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 pb-24 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-r from-white/[0.04] to-red-600/10 px-8 py-16 text-center sm:px-12">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-red-400">Ready to move</p>
            <h2 className="mx-auto mt-4 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ready to Build a Scalable Growth System?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
              If you want more qualified leads, stronger follow-up, and smarter operations, let’s build the right system for your business.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://calendly.com/"
                className="rounded-full bg-red-600 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-red-500"
              >
                Book a Strategy Call
              </a>
              <a
                href="http://wa.me/995591088216"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-black"
              >
                WhatsApp Consultation
              </a>
            </div>

            <p className="mt-6 text-sm text-white/45">Limited client capacity to maintain execution quality.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 text-sm text-white/55 md:grid-cols-4 lg:px-8">
          <div>
            <p className="text-lg font-semibold uppercase tracking-[0.18em] text-white">Moduluxie</p>
            <p className="mt-4 leading-7 text-white/50">
              Performance marketing and AI automation for modern businesses.
            </p>
          </div>

          <div>
            <p className="font-medium text-white">Navigation</p>
            <div className="mt-4 space-y-3">
              <a href="#services" className="block transition hover:text-white">Services</a>
              <a href="#work" className="block transition hover:text-white">Work</a>
              <a href="#automation" className="block transition hover:text-white">Automations</a>
              <a href="#process" className="block transition hover:text-white">Process</a>
            </div>
          </div>

          <div>
            <p className="font-medium text-white">Contact</p>
            <div className="mt-4 space-y-3">
              <a href="mailto:info@moduluxie.com" className="block transition hover:text-white">info@moduluxie.com</a>
              <a href="https://calendly.com/" className="block transition hover:text-white">Calendly</a>
              <a href="http://wa.me/995591088216" className="block transition hover:text-white">WhatsApp</a>
            </div>
          </div>

          <div>
            <p className="font-medium text-white">Social</p>
            <div className="mt-4 space-y-3">
              <a href="https://www.instagram.com/aisunmamedovaa" className="block transition hover:text-white">Instagram</a>
              <a href="https://www.linkedin.com/in/aysun-mamedova-162a51208" className="block transition hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
