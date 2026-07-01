"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, ExternalLink, Code, Sparkles, Star, CheckCircle, Terminal, Layout, Activity, FileCode } from 'lucide-react';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  BRAND_EMAIL,
} from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline data ───────────────────────────────────────────────────────────────

const projects = [
  {
    id: "1",
    title: "Luminary Design System",
    description:
      "A comprehensive component library built for scale. Tokens, primitives, and patterns that ship with zero compromise on accessibility or performance.",
    tags: ["React", "TypeScript", "Storybook", "Figma"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Orbit Analytics Dashboard",
    description:
      "Real-time data visualization platform processing millions of events per day. Built with a focus on clarity and speed.",
    tags: ["Next.js", "D3.js", "Postgres", "Vercel"],
    image: "https://i.ytimg.com/vi/glCQ5z3yMno/maxresdefault.jpg",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Pulse Commerce Engine",
    description:
      "Headless e-commerce infrastructure powering three mid-market brands. Custom checkout, inventory sync, and a storefront built for conversion.",
    tags: ["Next.js", "Shopify", "Tailwind", "Stripe"],
    image: "https://cdn.shopify.com/app-store/listing_images/3bd56304d40097dcc59e13a5be600b6a/desktop_screenshot/CJWYrrj0lu8CEAE=.png?height=720&width=1280",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: "4",
    title: "Beacon Mobile App",
    description:
      "Cross-platform location-sharing app with end-to-end encryption. Shipped to 40k users in the first month.",
    tags: ["React Native", "Expo", "Supabase", "Maps"],
    image: "https://drb.com/getattachment/9c6ad149-5e14-496a-9167-29f2d20e0591/Beacon-Mobile-Screen_(2).png",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const skills = [
  { name: "React & Next.js", category: "Frontend", icon: Layout },
  { name: "TypeScript", category: "Language", icon: FileCode },
  { name: "Node.js & APIs", category: "Backend", icon: Terminal },
  { name: "UI / UX Design", category: "Design", icon: Sparkles },
  { name: "Performance", category: "Optimization", icon: Activity },
  { name: "Open Source", category: "Community", icon: Code },
];

const testimonials = [
  {
    id: "t1",
    name: "Priya Nair",
    role: "CTO, Luminary Labs",
    avatar: "https://bluewhaleapps.com/wp-content/uploads/2018/09/UX_UI.jpg",
    quote:
      "Alex delivered a design system that our team of 30 engineers adopted in under a week. The attention to detail and documentation quality was exceptional.",
    stars: 5,
  },
  {
    id: "t2",
    name: "Marcus Webb",
    role: "Founder, Orbit Analytics",
    avatar: "https://static.www.nfl.com/image/private/t_headshot_desktop/league/aewahyauhdstskbbuq43",
    quote:
      "We went from a broken prototype to a production dashboard in six weeks. Alex's ability to translate complex data into clear interfaces is rare.",
    stars: 5,
  },
  {
    id: "t3",
    name: "Sofia Reyes",
    role: "Product Lead, Beacon",
    avatar: "https://c.files.bbci.co.uk/1410C/production/_106288128_e5598e41-4c82-42a9-9bc8-a7d7e0fad917.jpg",
    quote:
      "Shipping a cross-platform app with that level of polish in three months felt impossible. Alex made it feel inevitable.",
    stars: 5,
  },
];

const stats = [
  { value: "40+", label: "Projects shipped" },
  { value: "12", label: "Happy clients" },
  { value: "5yr", label: "Industry experience" },
  { value: "99%", label: "Client satisfaction" },
];

const services = [
  {
    id: "s1",
    title: "Frontend Engineering",
    description:
      "Pixel-perfect, performant interfaces built with React and Next.js. From design handoff to production deployment.",
    icon: Layout,
  },
  {
    id: "s2",
    title: "Full-Stack Development",
    description:
      "End-to-end product development. APIs, databases, auth, and everything in between — architected to scale.",
    icon: Terminal,
  },
  {
    id: "s3",
    title: "Design Systems",
    description:
      "Cohesive component libraries that give your team a shared language and ship faster with fewer bugs.",
    icon: Sparkles,
  },
  {
    id: "s4",
    title: "Performance Audits",
    description:
      "Deep-dive analysis of your existing codebase. Concrete improvements to Core Web Vitals, bundle size, and runtime speed.",
    icon: Activity,
  },
];

// ─── Reusable motion wrapper ───────────────────────────────────────────────────

function Reveal({
  children,
  variants = fadeInUp,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      variants={shouldReduce ? fadeIn : variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const shouldReduce = useReducedMotion();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/8 blur-[100px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24 grid md:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            variants={shouldReduce ? fadeIn : staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold tracking-widest uppercase mb-6"
            >
              <Sparkles size={12} />
              Available for work
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-syne text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance mb-6"
            >
              I build things{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                people love
              </span>{" "}
              to use.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg leading-relaxed mb-8 max-w-md text-pretty"
            >
              {BRAND_NAME} — {BRAND_TAGLINE}. I craft fast, accessible, and
              beautiful digital products from concept to deployment.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.4)] hover:shadow-[0_0_36px_rgba(168,85,247,0.6)] hover:scale-105 active:scale-95"
              >
                View my work
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-white/25 text-white/70 hover:text-white font-semibold text-sm transition-all duration-300 hover:bg-white/5"
              >
                Get in touch
              </a>
            </motion.div>

            {/* Social row */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-4 mt-10"
            >
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                {
                  icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                },
                {
                  icon: Linkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                { icon: Mail, href: `mailto:${BRAND_EMAIL}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: avatar / visual */}
          <motion.div
            variants={shouldReduce ? fadeIn : slideInRight}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 to-indigo-500/20 blur-2xl scale-110" />
              <div className="relative w-full h-full rounded-full overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(168,85,247,0.2)]">
                <img
                  src="https://static.vecteezy.com/system/resources/thumbnails/072/494/191/small/hacker-working-on-computer-with-multiple-screens-in-dark-room-photo.jpg"
                  alt={`${BRAND_NAME} — ${BRAND_TAGLINE}`}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={shouldReduce ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 bg-[#161616] border border-white/10 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              >
                <p className="text-xs text-white/40 mb-0.5">Current status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                  <span className="text-sm font-semibold text-white">
                    Open to projects
                  </span>
                </div>
              </motion.div>
              {/* Floating tech badge */}
              <motion.div
                animate={shouldReduce ? {} : { y: [0, 6, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -top-4 -right-4 bg-[#161616] border border-white/10 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              >
                <p className="text-xs text-white/40 mb-0.5">Stack</p>
                <p className="text-sm font-semibold text-white">
                  Next.js + TypeScript
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/20 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={shouldReduce ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────────── */}
      <section className="border-y border-white/5 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                className="text-center"
              >
                <p className="font-syne text-4xl font-bold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-white/40 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-28 md:py-36">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image side */}
            <Reveal variants={slideInLeft} className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto md:mx-0 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.6)]">
                <img
                  src="https://static.wikia.nocookie.net/prototype/images/2/25/Alexander_Mercer.png/revision/latest?cb=20120304015459"
                  alt="Alex Mercer's workspace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              {/* Accent card */}
              <div className="absolute bottom-6 right-0 md:-right-8 bg-[#161616] border border-white/10 rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-[200px]">
                <p className="text-white/40 text-xs mb-2">Specialties</p>
                <div className="flex flex-wrap gap-1.5">
                  {["React", "Next.js", "TypeScript", "Node"].map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Copy side */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                variants={fadeInUp}
                className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-4"
              >
                About me
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-syne text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance mb-6"
              >
                Crafting interfaces that feel as good as they look.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-4 text-pretty"
              >
                I'm {BRAND_NAME}, a {BRAND_TAGLINE} based in San Francisco. I
                specialize in building high-performance web applications that
                balance engineering rigor with thoughtful design.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-8 text-pretty"
              >
                With five years of experience across startups and scale-ups, I
                bring a product mindset to every line of code. I care deeply
                about accessibility, developer experience, and shipping things
                that actually move the needle.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.5)] hover:scale-105 active:scale-95"
                >
                  Work with me
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-white/25 text-white/70 hover:text-white font-semibold text-sm transition-all duration-300 hover:bg-white/5"
                >
                  Download CV
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
              What I do
            </p>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Services built around your goals.
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-2 gap-5"
          >
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`relative rounded-2xl border border-white/8 bg-[#111111] p-8 overflow-hidden group transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_0_40px_rgba(168,85,247,0.08)] ${
                    i === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-8 md:items-center" : ""
                  }`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-purple-500/5 blur-2xl group-hover:bg-purple-500/10 transition-all duration-500" />
                  <div className={i === 0 ? "" : ""}>
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-5 group-hover:bg-purple-500/20 transition-all duration-300">
                      <Icon size={22} className="text-purple-400" />
                    </div>
                    <h3 className="font-syne text-xl font-bold mb-3">
                      {service.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed text-sm text-pretty">
                      {service.description}
                    </p>
                  </div>
                  {i === 0 && (
                    <div className="hidden md:flex items-center justify-center">
                      <div className="w-full max-w-xs rounded-xl bg-[#0a0a0a] border border-white/5 p-4 font-mono text-xs text-white/40 leading-relaxed">
                        <span className="text-purple-400">const</span>{" "}
                        <span className="text-white/70">App</span>{" "}
                        <span className="text-white/40">= () =&gt;</span>{" "}
                        <span className="text-white/40">{"{"}</span>
                        <br />
                        &nbsp;&nbsp;<span className="text-purple-400">return</span>{" "}
                        <span className="text-emerald-400">&lt;Magic /&gt;</span>
                        <br />
                        <span className="text-white/40">{"}"}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────────── */}
      <section id="projects" className="py-28 md:py-36">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
                Selected work
              </p>
              <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Projects I'm proud of.
              </h2>
            </Reveal>
            <Reveal>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors duration-200 group"
              >
                All on GitHub
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </a>
            </Reveal>
          </div>

          {/* Featured projects — large */}
          <div className="space-y-6 mb-6">
            {projects
              .filter((p) => p.featured)
              .slice(0, 2)
              .map((project, i) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className={`group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/8 bg-[#111111] hover:border-purple-500/25 transition-all duration-300 hover:shadow-[0_0_48px_rgba(168,85,247,0.08)] ${
                    i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-video md:aspect-auto overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent" />
                  </div>
                  {/* Content */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-white/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-syne text-2xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed text-sm mb-6 text-pretty">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-200 group/link"
                        >
                          Live site
                          <ExternalLink
                            size={13}
                            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                          />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/40 hover:text-white transition-colors duration-200"
                        >
                          <Github size={14} />
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* Smaller project cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-2 gap-5"
          >
            {projects.slice(2).map((project) => (
              <motion.div
                key={project.id}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group rounded-2xl overflow-hidden border border-white/8 bg-[#111111] hover:border-purple-500/25 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.08)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-white/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-syne text-lg font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4 text-pretty">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-200"
                      >
                        Live site
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white/40 hover:text-white transition-colors duration-200"
                      >
                        <Github size={13} />
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="py-24 bg-[#0d0d0d] border-y border-white/5"
      >
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
              Expertise
            </p>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Tools of the trade.
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  variants={fadeInUp}
                  whileHover={{
                    y: -4,
                    borderColor: "rgba(168,85,247,0.35)",
                    transition: { duration: 0.2 },
                  }}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-white/8 bg-[#111111] transition-all duration-300 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500/20 transition-all duration-300">
                    <Icon size={18} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">
                      {skill.name}
                    </p>
                    <p className="text-white/35 text-xs mt-0.5">
                      {skill.category}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Tech tags cloud */}
          <Reveal className="mt-10">
            <div className="flex flex-wrap justify-center gap-2.5">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "PostgreSQL",
                "Prisma",
                "GraphQL",
                "Figma",
                "Framer Motion",
                "Vercel",
                "AWS",
                "Docker",
                "Git",
                "Storybook",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border border-white/8 bg-white/3 text-white/50 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-28 md:py-36">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
              Kind words
            </p>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
              What clients say.
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-3 gap-5"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative rounded-2xl border border-white/8 bg-[#111111] p-7 flex flex-col gap-5 hover:border-purple-500/25 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.07)] ${
                  i === 1 ? "md:mt-6" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star
                      key={si}
                      size={13}
                      className="text-purple-400 fill-purple-400"
                    />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1 text-pretty">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/35">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-28 md:py-36 bg-[#0d0d0d] border-t border-white/5 relative overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-purple-600/8 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.p
                variants={fadeInUp}
                className="text-purple-400 text-xs font-semibold uppercase tracking-widest mb-4"
              >
                Get in touch
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-syne text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance mb-6"
              >
                Let's build something great together.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-8 text-pretty"
              >
                Whether you have a project in mind, want to explore a
                collaboration, or just want to say hello — my inbox is always
                open.
              </motion.p>

              <motion.div variants={fadeInUp} className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: BRAND_EMAIL,
                    href: `mailto:${BRAND_EMAIL}`,
                  },
                  {
                    icon: Github,
                    label: "GitHub",
                    value: "github.com/alexmercer",
                    href: "https://github.com",
                  },
                  {
                    icon: Linkedin,
                    label: "LinkedIn",
                    value: "linkedin.com/in/alexmercer",
                    href: "https://linkedin.com",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-[#111111] hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-500/20 transition-all duration-300">
                      <Icon size={16} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-white/35 mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200">
                        {value}
                      </p>
                    </div>
                    <ArrowRight
                      size={14}
                      className="ml-auto text-white/20 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200"
                    />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: form */}
            <Reveal variants={slideInRight}>
              <div className="rounded-2xl border border-white/8 bg-[#111111] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.5)]">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-2">
                      <CheckCircle size={26} className="text-emerald-400" />
                    </div>
                    <h3 className="font-syne text-xl font-bold">
                      Message sent!
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                      Thanks for reaching out. I'll get back to you within 24
                      hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: "", email: "", message: "" });
                      }}
                      className="mt-2 text-sm text-purple-400 hover:text-purple-300 transition-colors duration-200"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-white/40 uppercase tracking-widest mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-white/40 uppercase tracking-widest mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-white/40 uppercase tracking-widest mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                        className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder:text-white/25 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-300 resize-none"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_36px_rgba(168,85,247,0.55)] flex items-center justify-center gap-2"
                    >
                      Send message
                      <ArrowRight size={15} />
                    </motion.button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}