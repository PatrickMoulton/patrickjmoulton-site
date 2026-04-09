export default function PatrickJMoultonSite() {
  const experience = [
    {
      company: "CSG",
      role: "Systems Engineer",
      detail:
        "Supported and managed more than 10,000 endpoints across a global environment with a focus on endpoint management, reliability, security, and scalable operations.",
    },
    {
      company: "Church Mutual Insurance Company",
      role: "Systems Administrator",
      detail:
        "Managed roughly 2,000 endpoints across the United States, helping maintain secure and stable systems while supporting enterprise users and operational continuity.",
    },
    {
      company: "Independent Builder",
      role: "Founder / Developer",
      detail:
        "Built SaaS and browser-extension products including ConvertMyEmail and Facebook workflow tools, combining automation, product thinking, and practical engineering execution.",
    },
  ];

  const skills = [
    "Endpoint Management",
    "Microsoft Intune",
    "SCCM",
    "Microsoft 365",
    "Azure / Entra ID",
    "PowerShell",
    "Automation",
    "Patch Management",
    "Security Hardening",
    "Technical Support",
    "Process Improvement",
    "SaaS Product Development",
  ];

  const projects = [
    {
      name: "ConvertMyEmail",
      description:
        "A SaaS platform that converts .eml email files into clean Excel and professional PDF outputs for legal, accounting, and compliance workflows.",
      stack: "Next.js, Supabase, Stripe, Vercel",
    },
    {
      name: "Facebook Inbox Nuke",
      description:
        "A Chrome extension for bulk Messenger cleanup workflows with safety controls, progress tracking, and action automation.",
      stack: "JavaScript, Chrome Extensions API",
    },
    {
      name: "Facebook Marketplace Assistant",
      description:
        "A browser extension that helps generate replies, detect conversation context, and streamline Marketplace messaging.",
      stack: "JavaScript, DOM automation, Chrome Extensions API",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <section className="border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between">
          <div className="text-lg font-semibold tracking-tight">Patrick J. Moulton</div>
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#experience"
              className="text-sm text-zinc-600 hover:text-zinc-900 transition"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="text-sm text-zinc-600 hover:text-zinc-900 transition"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-50 transition"
            >
              Contact
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr] md:items-end">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
              Systems Administration • Endpoint Engineering • Automation
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Enterprise systems professional with hands-on experience supporting infrastructure at scale.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              I help organizations keep systems secure, stable, and efficient. My background includes large-scale endpoint management, enterprise support, automation, and building real software products from the ground up.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                className="rounded-2xl border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-zinc-200 p-6 shadow-sm">
              <div className="text-sm font-medium text-zinc-500">Endpoint Scale</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight">10,000+</div>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Endpoints supported in a global enterprise environment at CSG.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200 p-6 shadow-sm">
              <div className="text-sm font-medium text-zinc-500">U.S. Enterprise Support</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight">2,000+</div>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Endpoints managed across the United States at Church Mutual.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-zinc-200">
              <div className="text-sm font-medium text-zinc-500">Core Strength</div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">Endpoint Management</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Experience supporting large device fleets with a focus on reliability, policy enforcement, patching, and user productivity.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-zinc-200">
              <div className="text-sm font-medium text-zinc-500">Technical Focus</div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">Automation & Systems</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Practical use of scripting and process improvement to reduce manual effort and strengthen operational consistency.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm border border-zinc-200">
              <div className="text-sm font-medium text-zinc-500">Differentiator</div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight">Builder Mindset</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Beyond enterprise IT, I build software products and tools, bringing product thinking and execution into technical roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <div className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Experience
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Roles that show scale, ownership, and execution.
          </h2>
        </div>

        <div className="mt-12 grid gap-6">
          {experience.map((item) => (
            <div
              key={item.company}
              className="rounded-3xl border border-zinc-200 p-7 shadow-sm"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{item.company}</h3>
                  <p className="text-sm font-medium text-zinc-500">{item.role}</p>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="max-w-2xl">
          <div className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Selected Projects
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Proof that I build, ship, and solve real problems.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.name}
              className="rounded-3xl border border-zinc-200 p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">
                {project.description}
              </p>
              <div className="mt-5 rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-700">
                <span className="font-medium">Stack:</span> {project.stack}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <div className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
              Skills
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              The tools and areas I work in most.
            </h2>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] border border-zinc-200 bg-zinc-900 p-8 text-white shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                Contact
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Open to strong opportunities in systems, endpoint management, and technical operations.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
                The easiest way to reach me is by email. I am especially interested in roles where I can contribute to secure, scalable infrastructure and bring a builder mindset to the team.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="mailto:patrick@patrickjmoulton.com"
                className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:opacity-90"
              >
                patrick@patrickjmoulton.com
              </a>
              <a
                href="/resume.pdf"
                className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
