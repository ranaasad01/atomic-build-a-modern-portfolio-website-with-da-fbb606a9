"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks, BRAND_NAME, BRAND_TAGLINE, BRAND_EMAIL } from "@/lib/data";
import { Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, ArrowUp } from 'lucide-react';
import { fadeInUp, staggerContainer } from "@/lib/motion";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: `mailto:${BRAND_EMAIL}` },
];

export default function Footer() {
  const pathname = usePathname();

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function resolveHref(href: string): string {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link
              href="/"
              className="font-syne font-bold text-xl tracking-tight text-white hover:text-purple-400 transition-colors duration-300 inline-block mb-3"
            >
              <span className="text-purple-400">A</span>
              {BRAND_NAME.slice(1)}
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              {BRAND_TAGLINE}. Building digital experiences that matter.
            </p>
            <a
              href={`mailto:${BRAND_EMAIL}`}
              className="text-purple-400 text-sm hover:text-purple-300 transition-colors duration-200"
            >
              {BRAND_EMAIL}
            </a>
          </motion.div>

          {/* Nav column */}
          <motion.div variants={fadeInUp}>
            <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-4">
              Navigate
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={resolveHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-white/50 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social column */}
          <motion.div variants={fadeInUp}>
            <p className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-4">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2.5 text-white/50 text-sm hover:text-white transition-colors duration-200 group"
                >
                  <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center group-hover:bg-purple-500/20 group-hover:border-purple-500/30 transition-all duration-200">
                    <Icon size={13} />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-white/25 text-xs">
            &copy; 2024 {BRAND_NAME}. Crafted with care.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-white/30 text-xs hover:text-white transition-colors duration-200"
          >
            Back to top
            <span className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all duration-200">
              <ArrowUp size={11} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}