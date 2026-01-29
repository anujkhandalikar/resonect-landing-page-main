import { ArrowRight, Hammer, Network, Puzzle, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// --- Components ---

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-2xl tracking-tighter flex items-center gap-2 text-primary"
        >
          RESONECT AI
        </Link>
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex text-xs font-mono uppercase tracking-widest text-muted-foreground border-r border-border pr-8 h-full items-center">
            Est. 2026
          </div>
          <Button asChild variant="default" size="sm" className="h-10 group">
            <a
              href="https://cal.com/seenuk/resonect"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              Book Briefing
              <ArrowRight className="w-0 -ml-2 opacity-0 -translate-x-2 group-hover:w-4 group-hover:ml-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-[85vh] border-b border-border grid grid-cols-1 lg:grid-cols-12">
      {/* Narrative Side (60%) */}
      <div className="lg:col-span-8 p-12 md:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border bg-background">
        <div className="inline-block border-b-2 border-primary pb-2 mb-12 w-fit">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">
            Executive Briefing
          </span>
        </div>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12 leading-[0.9] text-primary">
          AI FOR THE <br />
          REAL ECONOMY.
        </h1>
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <Button size="lg" className="w-full sm:w-auto group" asChild>
            <a
              href="https://cal.com/seenuk/resonect"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              INITIATE INTERVENTION
              <ArrowRight className="w-0 -ml-2 opacity-0 group-hover:w-5 group-hover:ml-0 group-hover:opacity-100 transition-all duration-300" />
            </a>
          </Button>
        </div>
      </div>

      {/* Data/Context Side (40%) */}
      <div className="lg:col-span-4 bg-secondary/30 p-12 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-4 border-b border-border pb-2">
              The Mission
            </h3>
            <p className="text-lg font-medium leading-relaxed text-primary">
              We are the AI first lab for all industries. We build focused,
              high-impact AI solutions that modernize operations.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-mono font-bold uppercase tracking-widest mb-4 border-b border-border pb-2">
              The metric
            </h3>
            <p className="text-4xl font-bold text-primary mb-2">
              Weeks, not Quarters.
            </p>
            <p className="text-sm text-muted-foreground">
              Average time to value for our interventions.
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-0">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-border bg-background">
              <span className="block text-2xl font-bold">0%</span>
              <span className="text-xs font-mono uppercase text-muted-foreground">
                Fluff
              </span>
            </div>
            <div className="p-4 border border-border bg-background">
              <span className="block text-2xl font-bold">100%</span>
              <span className="text-xs font-mono uppercase text-muted-foreground">
                Outcome
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EngineeringDNA() {
  return (
    <section className="border-b border-border bg-white">
      <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* IIT Madras - Academic/Serif */}
        <div className="p-8 md:p-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
          <span className="text-xl font-serif font-bold tracking-tight">
            IIT MADRAS
          </span>
        </div>

        {/* Flipkart - Tech/Sans */}
        <div className="p-8 md:p-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
          <span className="text-xl font-bold italic tracking-tighter text-[#2874F0]/80 md:text-black">
            Flipkart
          </span>
        </div>

        {/* J.P. Morgan - Banking/Serif */}
        <div className="p-8 md:p-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
          <span className="text-xl font-serif tracking-widest uppercase">
            J.P. Morgan
          </span>
        </div>

        {/* Goldman Sachs - Banking/Serif */}
        <div className="p-8 md:p-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
          <span className="text-xl font-serif font-medium tracking-tight">
            Goldman Sachs
          </span>
        </div>
      </div>
    </section>
  );
}

function ProblemSolving() {
  return (
    <section className="bg-secondary/20">
      {/* Section Header */}
      <div className="border-b border-border p-12 md:p-24 bg-background">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-primary max-w-4xl leading-none">
          WE SOLVE{" "}
          <span className="underline decoration-4 decoration-primary underline-offset-8">
            EXPENSIVE
          </span>{" "}
          PROBLEMS.
        </h2>
      </div>

      {/* The Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-background">
        {/* Card 1 */}
        <div className="p-12 group hover:bg-black hover:text-white transition-colors duration-300">
          <Zap className="w-8 h-8 mb-6 stroke-2" />
          <h3 className="text-xl font-bold mb-4">
            Intervention vs Implementation
          </h3>
          <p className="text-sm font-medium leading-relaxed opacity-80">
            Most agencies sell 18-month transformations. We sell surgical
            strikes on operational bottlenecks.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-12 group hover:bg-black hover:text-white transition-colors duration-300">
          <Hammer className="w-8 h-8 mb-6 stroke-2" />
          <h3 className="text-xl font-bold mb-4">Builder Speed</h3>
          <p className="text-sm font-medium leading-relaxed opacity-80">
            Direct access to engineers. No middlemen, no translation layers,
            just code that works.
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-12 group hover:bg-black hover:text-white transition-colors duration-300">
          <Puzzle className="w-8 h-8 mb-6 stroke-2" />
          <h3 className="text-xl font-bold mb-4">Context Aware</h3>
          <p className="text-sm font-medium leading-relaxed opacity-80">
            We map your messy, complex reality before we write a single line of
            code.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-background">
        {/* Feature Highlight */}
        {/* Feature Highlight */}
        <div className="p-12 md:p-24 flex flex-col justify-between bg-secondary/10">
          <div>
            <div className="inline-flex items-center gap-2 border border-black px-3 py-1 text-xs font-mono font-bold uppercase mb-8">
              <Network className="w-3 h-3" /> Sovereign Capability
            </div>
            <h3 className="text-4xl font-bold mb-6 tracking-tight">
              Embedded R&D.
            </h3>
          </div>
          <p className="text-lg leading-relaxed max-w-md">
            We don't act like a vendor. We plug in as your sovereign AI
            division, seamlessly integrated with your leadership, regardless of
            borders.
          </p>
        </div>

        {/* Product Thinking */}
        <div className="p-12 md:p-24 flex flex-col justify-between">
          <h3 className="text-4xl font-bold mb-6 tracking-tight">
            Product DNA.
          </h3>
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              We bring the rigour of scaled tech companies to your custom
              problems.
            </p>
            <ul className="space-y-2 font-mono text-sm uppercase tracking-wide opacity-70">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-black"></div> Usability First
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-black"></div> Scale Ready
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-black"></div> Outcome Driven
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  const steps = [
    {
      number: "01",
      title: "Deep Discovery.",
      desc: "We spend days shadowing your teams and interviewing business leaders to find the one friction point costing you the most revenue or time.",
    },
    {
      number: "02",
      title: "Focused Solution.",
      desc: "Pitch a focused AI-led solution tailored to the specific operational bottleneck. No generic platforms.",
    },
    {
      number: "03",
      title: "Lightweight MVP.",
      desc: "Build a lightweight MVP in weeks, not months, to validate the approach with real users.",
    },
    {
      number: "04",
      title: "Iterate & Scale.",
      desc: "Iterate based on real usage and outcomes. Scale only what works. Discard what doesn't.",
    },
  ];

  return (
    <section
      id="methodology"
      className="min-h-screen bg-background text-foreground flex flex-col md:flex-row border-b border-border"
    >
      <div className="md:w-1/2 p-12 md:p-24 border-b md:border-b-0 md:border-r border-border sticky top-0 h-fit">
        <span className="block text-xs font-mono font-bold uppercase tracking-widest mb-4">
          Process
        </span>
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
          HOW <br />
          WE WORK.
        </h2>
      </div>
      <div className="md:w-1/2">
        {steps.map((step) => (
          <div
            key={step.number}
            className="p-12 md:p-16 border-b border-border last:border-b-0 group hover:bg-black hover:text-white transition-colors duration-300"
          >
            <div className="text-4xl font-mono font-bold mb-6 opacity-30 group-hover:opacity-100 transition-opacity">
              /{step.number}
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight">
              {step.title}
            </h3>
            <p className="text-lg font-medium opacity-80 max-w-md leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeamAndProjects() {
  return (
    <section className="bg-white border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
        {/* Left Column: Who are we? */}
        <div className="p-12 md:p-24">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 text-primary">
            Who are we?
          </h2>
          <div className="space-y-8">
            {/* Srini Card */}
            <a
              href="https://www.linkedin.com/in/seenu-k/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 border border-border hover:bg-black hover:text-white hover:border-black transition-colors duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-3 tracking-tight">
                Srini | Engineering & Architecture
              </h3>
              <p className="text-sm font-medium leading-relaxed opacity-80 group-hover:opacity-100">
                Software engineer with a pedigree from JP Morgan & Chase and
                Goldman Sachs. Specializes in building mission-critical,
                high-scale systems where precision and reliability are
                non-negotiable.{" "}
                <span className="underline underline-offset-2"> Know More</span>
              </p>
            </a>

            {/* Anuj Card */}
            <a
              href="https://www.linkedin.com/in/anuj-khandalikar-88ab5a158/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 border border-border hover:bg-black hover:text-white hover:border-black transition-colors duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-3 tracking-tight">
                Anuj | Product & Strategy
              </h3>
              <p className="text-sm font-medium leading-relaxed opacity-80 group-hover:opacity-100">
                Ex-Product Manager at Flipkart, spent 3.5 years scaling products
                for millions of users. Expertise ranges from advertiser
                experiences and supply chain logistics to driving massive growth
                loops. Excels at turning complex problems into seamless user
                journeys.{" "}
                <span className="underline underline-offset-2">Know More</span>
              </p>
            </a>
          </div>
        </div>

        {/* Right Column: What are our past projects? */}
        <div className="p-12 md:p-24">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 text-primary">
            What are our past projects?
          </h2>
          <div className="space-y-6">
            <p className="text-lg font-medium leading-relaxed text-primary">
              We are a team of long-time friends and collaborators who began our
              journey at IIT Madras. Our partnership is fueled by a shared obsession with solving problems
              through rapid, high-impact iteration.
            </p>
            <p className="text-lg font-medium leading-relaxed text-primary">
              Our portfolio includes building proactive AI voice agents that
              manage outreach with human-like intuition and AI-driven
              productivity ecosystems designed to unlock 10X efficiency. We don't
              just build tools; we build the future of work.
            </p>
            <a
              href="https://www.notion.so/anujkhandalikar1/Resonect-Team-Past-Projects-2f7a9b696663803f8e85eec65cff61e5?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 px-8 py-4 bg-white border border-black text-black font-bold text-sm uppercase tracking-wider hover:bg-black hover:text-white transition-colors duration-300"
            >
              View Past Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black text-white min-h-[50vh] flex flex-col justify-between p-12 md:p-24"
    >
      <div>
        <a
          href="https://cal.com/seenuk/resonect"
          target="_blank"
          rel="noopener noreferrer"
          className="group block mb-12"
        >
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] hover:underline underline-offset-4 transition-all cursor-pointer inline-block">
            INITIATE <br /> INTERVENTION.
            <ArrowRight className="inline-block w-0 -ml-2 opacity-0 group-hover:w-8 group-hover:md:w-12 group-hover:ml-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 align-middle" />
          </h2>
        </a>
        <a
          href="mailto:hello@resonect.agency"
          className="inline-block text-2xl font-mono underline decoration-2 underline-offset-8 hover:decoration-4 transition-all mb-8"
        >
          hello@resonect.agency
        </a>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-24 pt-8 border-t border-white/20">
        <div className="font-bold tracking-tighter text-xl">RESONECT AI</div>
        <div className="text-xs font-mono uppercase tracking-widest opacity-60">
          © {new Date().getFullYear()} Resonect AI
        </div>
      </div>
    </footer>
  );
}

// --- Main Page ---

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <EngineeringDNA />
      <ProblemSolving />
      <Methodology />
      <TeamAndProjects />
      <Footer />
    </main>
  );
}
