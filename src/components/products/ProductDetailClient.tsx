"use client";

import { useRef } from "react";
import { motion, type Variants, useScroll, useTransform, useSpring } from "motion/react";
import {
  ArrowLeft,
  CheckCircle2,
  UserCircle,
  Library,
  BookOpen,
  Bus,
  CreditCard,
  FileSpreadsheet,
  Zap,
  Shield,
  Layers,
  Sparkles,
  Users,
  Wallet,
  ClipboardList,
  CalendarCheck,
  ExternalLink,
  Check,
  ChevronDown,
  HelpCircle,
  MessageSquare,
  Smartphone,
  Map,
  Navigation,
  Search,
  MapPin,
  Truck,
  Languages
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import data from "@/data.json";
import { Navbar2 } from "@/components/landing/navbar2";
import { BackgroundEffects } from "@/components/landing/BackgroundEffects";
import Footer2 from "@/components/landing/footer2";
import { notFound } from "next/navigation";

const iconMap: Record<string, any> = {
  UserCircle,
  Library,
  BookOpen,
  Bus,
  CreditCard,
  FileSpreadsheet,
  Users,
  Wallet,
  ClipboardList,
  CalendarCheck,
  Zap,
  Shield,
  Layers,
  Sparkles,
  Check,
  MessageSquare,
  Smartphone,
  Map,
  Navigation,
  Search,
  MapPin,
  Truck,
  Languages
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export function ProductDetailClient({ id }: { id: string }) {
  const solution = data.solutions.items.find((item) => item.id === id);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 30%", "start start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 50,
    restDelta: 0.001
  });

  const rotateX = useTransform(smoothProgress, [0, 0.05], [25, 0]);
  const scale = useTransform(smoothProgress, [0, 0.2], [1.05, 1]);
  const translateZ = useTransform(smoothProgress, [0, 0.2], [-100, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.2], [0.95, 1]);

  if (!solution) {
    notFound();
  }

  const sol = solution as any;
  const hasCompanionApps = Boolean(
    sol.partnerPlayStoreUrl ||
      sol.partnerAppStoreUrl ||
      sol.masterPlayStoreUrl ||
      sol.masterAppStoreUrl ||
      sol.riderPlayStoreUrl ||
      sol.riderAppStoreUrl
  );
  const secondaryRoleLabel =
    sol.masterPlayStoreUrl || sol.masterAppStoreUrl ? "Master" : "Rider";
  const secondaryPlayStoreUrl = sol.masterPlayStoreUrl || sol.riderPlayStoreUrl;
  const secondaryAppStoreUrl = sol.masterAppStoreUrl || sol.riderAppStoreUrl;

  const playStoreIcon = (
    <svg className="w-4 h-4" viewBox="0 0 512 512" fill="currentColor">
      <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
    </svg>
  );

  const appStoreIcon = (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.07 1.72-.94 2.74 1.01.08 2.03-.49 2.65-1.24z" />
    </svg>
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f5f5] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 overflow-hidden transition-colors duration-200">
      <Navbar2 />


      <main className="relative z-10 flex-1">
        {/* Navigation & Header */}
        <div className="px-6 pt-24 md:pt-32 max-w-7xl mx-auto">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Products</span>
          </Link>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white"
            >
              {solution.title}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed text-justify"
            >
              {solution.shortDescription}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-2">
              {solution.projectUrl && solution.projectUrl !== "#" && (
                <Link
                  href={solution.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-zinc-800 text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  <span>Visit {solution.projectUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {sol.playStoreUrl && (
                <Link
                  href={sol.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {playStoreIcon}
                  <span>{hasCompanionApps ? solution.title : "Google Play"}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {sol.appStoreUrl && (
                <Link
                  href={sol.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {appStoreIcon}
                  <span>{hasCompanionApps ? solution.title : "App Store"}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {sol.partnerPlayStoreUrl && (
                <Link
                  href={sol.partnerPlayStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {playStoreIcon}
                  <span>{solution.title} Partner</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {sol.partnerAppStoreUrl && (
                <Link
                  href={sol.partnerAppStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {appStoreIcon}
                  <span>{solution.title} Partner</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {secondaryPlayStoreUrl && (
                <Link
                  href={secondaryPlayStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {playStoreIcon}
                  <span>{solution.title} {secondaryRoleLabel}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}

              {secondaryAppStoreUrl && (
                <Link
                  href={secondaryAppStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black dark:bg-zinc-800 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-zinc-800 dark:hover:bg-zinc-700 border border-transparent dark:border-white/10 transition-colors group shadow-md"
                >
                  {appStoreIcon}
                  <span>{solution.title} {secondaryRoleLabel}</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>



        {/* Hero Banner */}
        <section ref={containerRef} className="px-6 py-16 max-w-7xl mx-auto [perspective:1500px]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              rotateX,
              scale,
              translateZ,
              opacity,
              transformStyle: "preserve-3d",
              transformOrigin: "center center"
            }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[600px] rounded-[3rem] md:rounded-[3rem] overflow-hidden border border-zinc-200/80 dark:border-white/10 shadow-2xl shadow-black/5"
          >
            <div className="relative w-full h-full bg-white dark:bg-zinc-900">
              <Image
                src={solution.image}
                alt={solution.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-contain md:object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </section>

        {/* Detailed Explanation */}
        <section className="px-6 py-24 bg-white/[0.02] border-y border-zinc-200/80 dark:border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
                Transforming the Future with <span className="text-zinc-600 dark:text-zinc-400 font-serif italic">Next-Gen Technology</span>
              </h2>
              <div className="space-y-6 text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed text-justify">
                {(solution.fullDescription || solution.description).split('\n').filter(Boolean).map((para: string, i: number) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  { label: "Cloud-Based", icon: Zap },
                  { label: "Secure Data", icon: Shield },
                  { label: "User Friendly", icon: Layers },
                  { label: "24/7 Support", icon: Sparkles },
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white">
                      <Check className="w-4 h-4 text-zinc-900 dark:text-white" />
                    </div>
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">{feature.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[500px] rounded-[2.5rem] bg-zinc-100 dark:bg-zinc-900/60 overflow-hidden border border-zinc-200 dark:border-white/10"
            >
              {/* Decorative elements or secondary image */}
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="w-full h-full rounded-3xl bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-white/10 shadow-2xl flex items-center justify-center relative group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50" />
                  <Image
                    src={solution.logo || solution.image}
                    alt={solution.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-contain p-4 rounded-3xl opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Modules Grid */}
        {solution.modules && solution.modules.length > 0 && (
          <section className="px-6 py-32 max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center gap-6 mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
              Comprehensive <span className="font-serif italic text-zinc-600 dark:text-zinc-400">Modules</span>
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Everything you need to manage your institution efficiently in one unified platform.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {solution.modules.map((module, idx) => {
              const Icon = iconMap[module.icon] || CheckCircle2;
              return (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="p-8 rounded-[2rem] bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/10 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 shadow-xs transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-all">
                    <Icon className="w-7 h-7 text-zinc-900 dark:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">{module.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {module.description}
                  </p>
                </motion.div>
              );
            })}
            </motion.div>
          </section>
        )}

        {/* FAQ Section */}
        {solution.faq && (
          <section className="px-6 py-32 max-w-3xl mx-auto">
            <div className="flex flex-col items-center text-center gap-6 mb-16">
              <span className="px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-bold tracking-widest text-zinc-900 dark:text-zinc-200 uppercase shadow-xs">
                {solution.faq.pill}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">
                {solution.faq.heading} <span className="font-serif italic text-zinc-600 dark:text-zinc-400">{solution.faq.headingItalic}</span>
              </h2>
            </div>

            <div className="space-y-4">
              {solution.faq.questions.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-zinc-900/90 shadow-xs overflow-hidden"
                >
                  <details className="w-full">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <div className="flex items-center gap-4">
                        <HelpCircle className="w-5 h-5 text-zinc-500" />
                        <h3 className="font-bold text-zinc-900 dark:text-white text-lg">{item.question}</h3>
                      </div>
                      <ChevronDown className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-6 pb-6 pt-0 text-zinc-600 dark:text-zinc-400 leading-relaxed pl-[3.25rem]">
                      {item.answer}
                    </div>
                  </details>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer2 />
    </div>
  );
}
