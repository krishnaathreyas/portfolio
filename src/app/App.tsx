import { useState, useEffect, useRef, ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import profilePhoto from "../imports/assets/photo.png";
import resumePdf from "../imports/assets/SriKrishna Athreyas K R.pdf";

// ── Reveal on scroll ──────────────────────────────────────────────────────────

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
  from = "bottom",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "bottom" | "left" | "right";
}) {
  const { ref, visible } = useReveal();
  const transforms: Record<string, string> = {
    bottom: "translateY(24px)",
    left: "translateX(-24px)",
    right: "translateX(24px)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[from],
        transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 group"
        >
          <img
            src={profilePhoto}
            alt="Krishna Athreyas"
            className="w-8 h-8 rounded-lg object-cover object-top transition-all duration-200 group-hover:scale-105"
          />
          <span
            className="text-[#0A0A0A] font-medium text-sm hidden sm:block"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Krishna Athreyas
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-sm text-[#6B7280] hover:text-[#0A0A0A] transition-colors duration-200"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go("#contact")}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: "#5B4CF0" }}
          >
            {"Let's Talk"}
          </button>
          <button
            className="md:hidden p-2 text-[#0A0A0A]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-black/[0.06] px-6 py-5 flex flex-col gap-3">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="text-left text-base text-[#0A0A0A] py-2 border-b border-black/[0.04] last:border-none"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("#contact")}
            className="mt-2 w-full py-3 rounded-full text-sm font-medium text-white"
            style={{ background: "#5B4CF0" }}
          >
            {"Let's Talk"}
          </button>
        </div>
      )}
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  const metrics = [
    { value: "9.16", label: "CGPA" },
    { value: "Top 35", label: "Incubate 2025" },
    { value: "SDE", label: "Intern" },
    { value: "CPO", label: "Co-Founder" },
  ];

  return (
    <section
      className="min-h-screen flex items-center relative overflow-hidden pt-16"
      style={{ background: "#ffffff" }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #0A0A0A 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Accent glow */}
      <div
        className="absolute top-1/3 right-1/4 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(91,76,240,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <div className="space-y-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium"
                style={{
                  borderColor: "rgba(91,76,240,0.25)",
                  background: "rgba(91,76,240,0.06)",
                  color: "#5B4CF0",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B4CF0] animate-pulse" />
                Available for opportunities
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl lg:text-[62px] font-bold text-[#0A0A0A] leading-[1.04] tracking-tight"
            >
              Building AI products{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #5B4CF0 0%, #8B7CF8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                that solve
              </span>{" "}
              real-world problems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="text-[17px] text-[#6B7280] leading-relaxed max-w-lg"
            >
              AIML Engineer, Software Developer, and Co-Founder building scalable AI
              systems, intelligent products, and production-ready software.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() =>
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: "#5B4CF0" }}
              >
                View Projects <ArrowRight size={15} />
              </button>
              <a
                href={resumePdf}
                download="Krishna_Athreyas_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-black/10 text-[#0A0A0A] transition-all duration-200 hover:border-black/20 hover:bg-black/[0.025]"
              >
                <Download size={15} />
                Download Resume
              </a>
            </motion.div>

            {/* Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-4 gap-4 pt-4 border-t border-black/[0.06]"
            >
              {metrics.map((m) => (
                <div key={m.label} className="space-y-0.5">
                  <div
                    className="text-xl font-bold text-[#0A0A0A]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {m.value}
                  </div>
                  <div className="text-xs text-[#6B7280]">{m.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end order-1 lg:order-2"
          >
            {/* Decorative ring */}
            <div
              className="absolute -top-8 -right-8 w-64 h-64 rounded-full border-2 opacity-10 pointer-events-none"
              style={{ borderColor: "#5B4CF0" }}
            />
            <div
              className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full opacity-20 pointer-events-none"
              style={{ background: "#5B4CF0", filter: "blur(16px)" }}
            />

            {/* Portrait container */}
            <div className="relative">
              <div className="w-72 h-[380px] sm:w-80 sm:h-[420px] lg:w-[340px] lg:h-[440px] rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={profilePhoto}
                  alt="Krishna Athreyas — AIML Engineer & Co-Founder"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>



              {/* Accent corner accent */}
              <div
                className="absolute -top-3 -right-3 w-10 h-10 rounded-lg"
                style={{ background: "#5B4CF0", opacity: 0.9 }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────

function About() {
  const timeline = [
    { year: "2023", label: "'23", event: "Started B.E AIML at Ramaiah Institute of Technology", note: "CGPA 9.16 — Top of cohort", active: false },
    { year: "2025", label: "'25", event: "Hackathon Recognition — Incubate 2025 MedTech", note: "Top 35 / 900 competing teams", active: false },
    { year: "2026", label: "'26", event: "Software Developer Intern · MyStartupWave Pvt Ltd", note: "Full-stack · REST APIs · Agile workflows", active: false },
    { year: "2026", label: "'26", event: "Co-Founder & CPO · AcadionAI", note: "AI-powered School ERP — 2 schools onboarded", active: true },
  ];

  return (
    <section id="about" className="py-28" style={{ background: "#F8F9FC" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <Reveal>
            <div className="space-y-7">
              <div>
                <p
                  className="text-xs font-medium tracking-[0.2em] uppercase mb-4"
                  style={{ color: "#5B4CF0" }}
                >
                  About
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#0A0A0A] leading-[1.1] tracking-tight mb-6">
                  Engineered to build.{" "}
                  <span className="text-[#6B7280]">Founded to ship.</span>
                </h2>
              </div>
              <div className="space-y-5 text-[#6B7280] leading-relaxed text-[15px]">
                <p>
                  {"I'm an AIML undergraduate at Ramaiah Institute of Technology, passionate about AI systems and software engineering. I don't just study the field — I build in it."}
                </p>
                <p>
                  {"With hands-on experience in production environments and a startup I co-founded, I bring a rare combination of technical depth and product thinking. My focus is on backend systems, machine learning, cloud infrastructure, and scalable products that solve meaningful real-world problems."}
                </p>
                <p>
                  {"My goal is to join a world-class engineering team where I can contribute from day one and grow into a senior engineering leader."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {["Backend Systems", "Machine Learning", "Cloud Architecture", "Product Strategy"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full border border-black/[0.07] text-xs text-[#6B7280]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#6B7280] uppercase mb-8">
                Timeline
              </p>
              <div className="space-y-0">
                {timeline.map((item, i) => (
                  <div key={i} className="relative flex gap-5 pb-8 last:pb-0 group">
                    {i < timeline.length - 1 && (
                      <div className="absolute left-[21px] top-11 bottom-0 w-px bg-black/[0.07]" />
                    )}
                    <div
                      className="flex-shrink-0 w-[42px] h-[42px] rounded-xl flex items-center justify-center text-xs font-bold z-10 transition-all duration-200 group-hover:scale-105"
                      style={{
                        background: item.active ? "#5B4CF0" : "#0A0A0A",
                        color: "#ffffff",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {item.label}
                    </div>
                    <div className="pt-2.5 space-y-1">
                      <p className="font-medium text-[#0A0A0A] text-sm leading-snug">
                        {item.event}
                      </p>
                      <p className="text-xs text-[#6B7280]">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── Experience ────────────────────────────────────────────────────────────────

function Experience() {
  return (
    <section id="experience" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#5B4CF0" }}>
              Experience
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A0A0A] tracking-tight">
              {"Where I've worked."}
            </h2>
          </div>
        </Reveal>

        <div className="space-y-5">
          {/* Internship */}
          <Reveal delay={80}>
            <div className="p-8 rounded-2xl border border-black/[0.06] bg-white hover:border-black/10 hover:shadow-sm transition-all duration-200">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7">
                <div>
                  <h3 className="text-xl font-semibold text-[#0A0A0A] mb-1">
                    Software Developer Intern
                  </h3>
                  <p className="text-sm font-medium" style={{ color: "#5B4CF0" }}>
                    MyStartupWave Pvt Ltd
                  </p>
                </div>
                <span
                  className="self-start inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border"
                  style={{ borderColor: "rgba(0,0,0,0.08)", color: "#6B7280", background: "#F8F9FC" }}
                >
                  Feb 2026 – Mar 2026
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {[
                  "Developed production-ready full-stack applications",
                  "Integrated frontend and backend systems seamlessly",
                  "Worked with REST APIs across multiple services",
                  "Participated in agile development workflows",
                  "Contributed to deployment and QA processes",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <div className="flex-shrink-0 mt-2 w-1 h-1 rounded-full bg-[#5B4CF0]" />
                    <span className="text-sm text-[#6B7280]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Co-Founder */}
          <Reveal delay={180}>
            <div
              className="p-8 rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg"
              style={{ background: "#0A0A0A" }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h3
                    className="text-xl font-semibold text-white mb-1"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Co-Founder & Chief Product Officer
                  </h3>
                  <p className="text-sm font-medium" style={{ color: "#8B7CF8" }}>
                    AcadionAI
                  </p>
                </div>
                <span
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{ background: "rgba(91,76,240,0.2)", color: "#8B7CF8" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B7CF8] animate-pulse" />
                  Current
                </span>
              </div>

              <p className="text-white/55 text-sm mb-7 leading-relaxed max-w-2xl">
                AI-powered School ERP platform — leading product strategy, roadmapping, UX design,
                AI feature planning, customer validation, and all product architecture decisions.
              </p>

              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                {[
                  { value: "2", label: "Schools Onboarded" },
                  { value: "1000+", label: "Students Impacted" },
                  { value: "20+", label: "Active Leads" },
                  { value: "5", label: "Founding Team" },
                ].map((s) => (
                  <div key={s.label} className="text-center space-y-1">
                    <div
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {s.value}
                    </div>
                    <div className="text-xs text-white/35">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────

function TechChip({ label }: { label: string }) {
  return (
    <span
      className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium"
      style={{ background: "rgba(0,0,0,0.045)", color: "#6B7280" }}
    >
      {label}
    </span>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-28" style={{ background: "#F8F9FC" }}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#5B4CF0" }}>
              Projects
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A0A0A] tracking-tight">
              {"What I've built."}
            </h2>
          </div>
        </Reveal>

        <div className="space-y-6">
          {/* Project 1 — GenAI Video Platform */}
          <Reveal delay={80}>
            <div className="group rounded-2xl overflow-hidden border border-black/[0.06] bg-white hover:border-black/10 hover:shadow-md transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Visual side */}
                <div
                  className="lg:col-span-2 p-10 flex items-center justify-center min-h-48 relative overflow-hidden"
                  style={{ background: "#0A0A0A" }}
                >
                  <div className="relative z-10 text-center space-y-3">
                    <div
                      className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
                      style={{ background: "rgba(91,76,240,0.25)" }}
                    >
                      <div className="w-6 h-6 rounded-full" style={{ background: "#5B4CF0" }} />
                    </div>
                    <p className="text-white/35 text-xs tracking-wider uppercase">
                      Generative AI Platform
                    </p>
                  </div>
                  <div
                    className="absolute -top-8 -right-8 w-40 h-40 rounded-full"
                    style={{ background: "rgba(91,76,240,0.15)", filter: "blur(28px)" }}
                  />
                  <div
                    className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full"
                    style={{ background: "rgba(139,124,248,0.12)", filter: "blur(20px)" }}
                  />
                </div>

                {/* Content side */}
                <div className="lg:col-span-3 p-8 space-y-5">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p
                          className="text-xs font-medium mb-1.5"
                          style={{ color: "#5B4CF0" }}
                        >
                          Featured Project
                        </p>
                        <h3
                          className="text-xl font-bold text-[#0A0A0A]"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          End-to-End Generative AI Video Creation Platform
                        </h3>
                      </div>
                      <button className="flex-shrink-0 p-2 rounded-lg hover:bg-black/[0.04] transition-colors">
                        <ExternalLink size={15} className="text-[#6B7280]" />
                      </button>
                    </div>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      Serverless AI video generation pipeline with LLM orchestration,
                      text-to-video synthesis, and text-to-speech — production-grade with
                      automated CI/CD on AWS.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      "Serverless architecture",
                      "LLM orchestration",
                      "Text-to-video generation",
                      "Text-to-speech synthesis",
                      "Automated CI/CD pipeline",
                      "Production-grade deployment",
                    ].map((h) => (
                      <div key={h} className="flex items-start gap-2">
                        <div className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[#5B4CF0]" />
                        <span className="text-xs text-[#6B7280]">{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {["AWS Lambda", "API Gateway", "DynamoDB", "S3", "Flutter", "Generative AI"].map(
                      (t) => <TechChip key={t} label={t} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Project 2 — PediaSense */}
          <Reveal delay={120}>
            <div className="group rounded-2xl overflow-hidden border border-black/[0.06] bg-white hover:border-black/10 hover:shadow-md transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                {/* Visual side */}
                <div
                  className="lg:col-span-2 p-10 flex items-center justify-center min-h-48 relative overflow-hidden"
                  style={{ background: "linear-gradient(145deg, #064E3B 0%, #065F46 50%, #047857 100%)" }}
                >
                  <div className="relative z-10 text-center space-y-3">
                    <div
                      className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
                      style={{ background: "rgba(16,185,129,0.3)" }}
                    >
                      <div className="w-7 h-7 rounded-full relative flex items-center justify-center" style={{ background: "rgba(52,211,153,0.5)" }}>
                        <div className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                      </div>
                    </div>
                    <p className="text-emerald-200/60 text-xs tracking-wider uppercase">
                      IoT · AI · Healthcare
                    </p>
                  </div>
                  <div
                    className="absolute -top-10 -right-10 w-44 h-44 rounded-full"
                    style={{ background: "rgba(16,185,129,0.2)", filter: "blur(32px)" }}
                  />
                  <div
                    className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full"
                    style={{ background: "rgba(52,211,153,0.15)", filter: "blur(24px)" }}
                  />
                </div>

                {/* Content side */}
                <div className="lg:col-span-3 p-8 space-y-5">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p
                          className="text-xs font-medium mb-1.5"
                          style={{ color: "#059669" }}
                        >
                          Featured Project · Incubate 2025 — Top 35
                        </p>
                        <h3
                          className="text-xl font-bold text-[#0A0A0A]"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          PediaSense: AI-Powered Toddler Health Monitoring
                        </h3>
                      </div>
                      <button className="flex-shrink-0 p-2 rounded-lg hover:bg-black/[0.04] transition-colors">
                        <ExternalLink size={15} className="text-[#6B7280]" />
                      </button>
                    </div>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      Smart healthcare platform combining IoT wearables, AI, and mobile tech for
                      real-time toddler health monitoring — with on-device ML for cry classification
                      and RAG-powered caregiver recommendations using WHO/IAP guidelines.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      "ESP32 wearable · Heart rate, SpO₂, temperature",
                      "BLE real-time data streaming",
                      "TensorFlow Lite cry classification",
                      "RAG pipeline · Supabase + medical guidelines",
                      "Flutter mobile app with live alerts",
                      "Embedded systems + Cloud integration",
                    ].map((h) => (
                      <div key={h} className="flex items-start gap-2">
                        <div className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-emerald-500" />
                        <span className="text-xs text-[#6B7280]">{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {["ESP32", "Flutter", "TensorFlow Lite", "Supabase", "BLE", "RAG", "IoT"].map(
                      (t) => <TechChip key={t} label={t} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Projects 3 & 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* SpamGuard */}
            <Reveal delay={140}>
              <div className="h-full rounded-2xl overflow-hidden border border-black/[0.06] bg-white hover:border-black/10 hover:shadow-md transition-all duration-300 flex flex-col">
                <div
                  className="h-44 p-6 flex items-end relative overflow-hidden"
                  style={{ background: "#0A0A0A" }}
                >
                  <div className="relative z-10 space-y-1">
                    <p className="text-white/40 text-xs uppercase tracking-wider">
                      Privacy-First ML
                    </p>
                    <h3
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      SpamGuard
                    </h3>
                  </div>
                  <div
                    className="absolute top-0 right-0 w-36 h-36 rounded-full"
                    style={{ background: "rgba(91,76,240,0.18)", filter: "blur(32px)" }}
                  />
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    On-device spam detection with no cloud dependency. Real-time classification
                    using TinyBERT — privacy-first mobile architecture that never phones home.
                  </p>
                  <div className="space-y-2 flex-1">
                    {[
                      "On-device inference · No cloud needed",
                      "Real-time classification at the edge",
                      "Privacy-focused architecture",
                    ].map((h) => (
                      <div key={h} className="flex items-start gap-2">
                        <div className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[#5B4CF0]" />
                        <span className="text-xs text-[#6B7280]">{h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["TinyBERT", "TensorFlow Lite", "Android"].map((t) => (
                      <TechChip key={t} label={t} />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* AcadionAI flagship */}
            <Reveal delay={200}>
              <div
                className="h-full rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer flex flex-col"
                style={{
                  background: "linear-gradient(135deg, #3B2DB5 0%, #5B4CF0 55%, #7B6CF8 100%)",
                  minHeight: "380px",
                }}
              >
                <div className="p-7 flex-1 flex flex-col space-y-5">
                  <div>
                    <p className="text-white/55 text-xs uppercase tracking-wider mb-1">
                      Flagship Founder Project
                    </p>
                    <h3
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      AcadionAI
                    </h3>
                  </div>

                  <div
                    className="rounded-xl p-4 space-y-3"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    <div>
                      <p className="text-white/45 text-xs mb-0.5 uppercase tracking-wide">Problem</p>
                      <p className="text-white text-sm">Schools use fragmented systems.</p>
                    </div>
                    <div className="h-px w-full bg-white/10" />
                    <div>
                      <p className="text-white/45 text-xs mb-0.5 uppercase tracking-wide">Solution</p>
                      <p className="text-white text-sm">Unified AI-powered School ERP.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 flex-1">
                    {["Admissions", "Academics", "Finance", "HR", "Comms", "AI Assist"].map((f) => (
                      <div
                        key={f}
                        className="flex items-center justify-center px-2 py-2.5 rounded-lg text-xs text-center text-white/80 font-medium"
                        style={{ background: "rgba(255,255,255,0.12)" }}
                      >
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-4">
                      {[
                        { v: "2", l: "Schools" },
                        { v: "1k+", l: "Students" },
                        { v: "20+", l: "Leads" },
                      ].map((s) => (
                        <div key={s.l}>
                          <div
                            className="text-base font-bold text-white"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {s.v}
                          </div>
                          <div className="text-xs text-white/45">{s.l}</div>
                        </div>
                      ))}
                    </div>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      <ExternalLink size={14} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Tech Stack ────────────────────────────────────────────────────────────────

function TechStack() {
  const categories = [
    { name: "Programming", items: ["Python", "C", "C++", "SQL", "Java"] },
    { name: "AI & ML", items: ["TensorFlow", "Scikit-Learn", "NumPy", "Pandas", "TensorFlow Lite"] },
    { name: "Cloud", items: ["AWS Lambda", "API Gateway", "DynamoDB", "S3"] },
    { name: "Development", items: ["Flutter", "Git", "REST APIs"] },
    { name: "Databases", items: ["MySQL", "MongoDB"] },
  ];

  return (
    <section id="stack" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#5B4CF0" }}>
              Tech Stack
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A0A0A] tracking-tight">
              Tools of the trade.
            </h2>
          </div>
        </Reveal>

        <div className="space-y-9">
          {categories.map((cat, ci) => (
            <Reveal key={cat.name} delay={ci * 70}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                <p
                  className="sm:w-28 flex-shrink-0 text-xs font-semibold text-[#6B7280] uppercase tracking-[0.18em]"
                >
                  {cat.name}
                </p>
                <div className="flex-1 h-px bg-black/[0.04] hidden sm:block" />
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-full text-sm font-medium border border-black/[0.07] text-[#0A0A0A] cursor-default transition-all duration-200 hover:border-[#5B4CF0]/30 hover:text-[#5B4CF0] hover:bg-[#5B4CF0]/[0.04]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Achievements ──────────────────────────────────────────────────────────────

function Achievements() {
  const items = [
    { title: "Incubate 2025 MedTech Hackathon", desc: "Top 35 out of 900 competing teams", tag: "Hackathon" },
    { title: "Google Certification", desc: "Introduction to Large Language Models", tag: "Certification" },
    { title: "Tata Forage Job Simulation", desc: "Completed industry simulation program", tag: "Industry" },
    { title: "NSS Member", desc: "National Service Scheme — community impact", tag: "Leadership" },
    { title: "Chiraranga Member", desc: "Cultural & extracurricular engagement", tag: "Campus" },
  ];

  return (
    <section className="py-28" style={{ background: "#F8F9FC" }}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#5B4CF0" }}>
              Achievements
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A0A0A] tracking-tight">
              Recognition & milestones.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((a, i) => (
            <Reveal key={a.title} delay={i * 70}>
              <div className="p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-black/10 hover:shadow-sm transition-all duration-200 space-y-3 h-full">
                <span
                  className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium"
                  style={{
                    background: "rgba(91,76,240,0.08)",
                    color: "#5B4CF0",
                  }}
                >
                  {a.tag}
                </span>
                <h3 className="font-semibold text-[#0A0A0A] leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {a.title}
                </h3>
                <p className="text-sm text-[#6B7280]">{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Why Hire Me ───────────────────────────────────────────────────────────────

function WhyHireMe() {
  const cards = [
    {
      number: "01",
      title: "Engineer",
      desc: "Strong foundations in software engineering, backend systems, and AI. I write clean, production-ready code and think in systems — not just features.",
    },
    {
      number: "02",
      title: "Builder",
      desc: "Experience shipping real products in live environments. I move fast, iterate, and deliver — not just in class projects but in production systems used by real people.",
    },
    {
      number: "03",
      title: "Founder",
      desc: "Co-founded an AI startup. I understand users, business requirements, and product strategy — the rarest quality in a software engineer.",
    },
  ];

  return (
    <section className="py-28" style={{ background: "#0A0A0A" }}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#8B7CF8" }}>
              Why Hire Me
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Three reasons to call.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 110}>
              <div
                className="p-8 rounded-2xl border border-white/[0.07] hover:border-white/[0.15] transition-all duration-300 space-y-5 group h-full"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div
                  className="text-xs font-mono text-white/20 tracking-widest"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {card.number}
                </div>
                <h3
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-white/45 leading-relaxed text-sm">{card.desc}</p>
                <div
                  className="w-8 h-0.5 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ background: "#5B4CF0" }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Reveal>
          <div className="space-y-8">
            <p className="text-xs font-medium tracking-[0.2em] uppercase" style={{ color: "#5B4CF0" }}>
              Contact
            </p>
            <h2
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0A0A0A] tracking-tight max-w-3xl mx-auto leading-[1.04]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {"Let's Build Something Meaningful."}
            </h2>
            <p className="text-lg text-[#6B7280] max-w-lg mx-auto">
              Open to SDE internships, full-time roles, and interesting collaborations.
              Reach out and let's talk.
            </p>

            <div className="flex flex-wrap gap-3 justify-center pt-4">
              <a
                href="mailto:krishnaathreyas4@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                style={{ background: "#5B4CF0" }}
              >
                <Mail size={15} />
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/krishna-athreyas/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-black/10 text-[#0A0A0A] transition-all duration-200 hover:border-black/20 hover:bg-black/[0.025]"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a
                href="https://github.com/krishnaathreyas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-black/10 text-[#0A0A0A] transition-all duration-200 hover:border-black/20 hover:bg-black/[0.025]"
              >
                <Github size={15} />
                GitHub
              </a>
              <a
                href={resumePdf}
                download="Krishna_Athreyas_Resume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-black/10 text-[#0A0A0A] transition-all duration-200 hover:border-black/20 hover:bg-black/[0.025]"
              >
                <Download size={15} />
                Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 border-t border-black/[0.05]" style={{ background: "#F8F9FC" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-[#6B7280]">
          Designed & Developed by{" "}
          <span className="font-medium text-[#0A0A0A]">SriKrishna Athreyas K R</span>
        </p>
        <div className="flex items-center gap-2 text-xs text-[#6B7280]">
          <span>B.E AIML · Ramaiah Institute of Technology</span>
          <span>·</span>
          <span style={{ color: "#5B4CF0" }}>2026</span>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <TechStack />
      <Achievements />
      <WhyHireMe />
      <Contact />
      <Footer />
    </div>
  );
}
