"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Globe,
  Zap,
  Shield,
  Server,
  Code,
  Palette,
  Rocket,
  Users,
  HeadphonesIcon,
  ExternalLink,
  Sparkles,
  Database,
  Lock,
  BarChart3,
  FileCode,
  ShoppingCart,
  Search,
  Image as ImageIcon,
  Settings,
  Layers,
  MessageSquare,
  Calendar,
  Mail,
  Building2,
  Award,
} from "lucide-react";
import { useRef } from "react";
import Link from "next/link";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// Premium plugins data
const premiumPlugins = [
  {
    name: "Elementor Pro",
    value: "$199/yr",
    description: "Advanced page builder with 100+ widgets",
    icon: Palette,
    category: "Design",
  },
  {
    name: "WPForms Pro",
    value: "$299/yr",
    description: "Drag & drop form builder with smart logic",
    icon: FileCode,
    category: "Forms",
  },
  {
    name: "WooCommerce Premium Extensions",
    value: "$500+",
    description: "Subscriptions, bookings, memberships & more",
    icon: ShoppingCart,
    category: "E-Commerce",
  },
  {
    name: "Yoast SEO Premium",
    value: "$99/yr",
    description: "Advanced SEO tools & content optimization",
    icon: Search,
    category: "SEO",
  },
  {
    name: "Imagify Pro",
    value: "$120/yr",
    description: "Automatic image optimization & WebP",
    icon: ImageIcon,
    category: "Performance",
  },
  {
    name: "WP Rocket",
    value: "$59/yr",
    description: "Premium caching & performance optimization",
    icon: Rocket,
    category: "Performance",
  },
  {
    name: "ACF Pro",
    value: "$49/yr",
    description: "Advanced Custom Fields for developers",
    icon: Code,
    category: "Development",
  },
  {
    name: "Gravity Forms",
    value: "$259/yr",
    description: "Enterprise-grade form automation",
    icon: Layers,
    category: "Forms",
  },
  {
    name: "MonsterInsights Pro",
    value: "$199/yr",
    description: "Advanced Google Analytics dashboard",
    icon: BarChart3,
    category: "Analytics",
  },
  {
    name: "Wordfence Premium",
    value: "$119/yr",
    description: "Real-time firewall & malware scanner",
    icon: Shield,
    category: "Security",
  },
  {
    name: "UpdraftPlus Premium",
    value: "$70/yr",
    description: "Automated backups & migration tools",
    icon: Database,
    category: "Backup",
  },
  {
    name: "WP Mail SMTP Pro",
    value: "$99/yr",
    description: "Reliable email delivery & logging",
    icon: Mail,
    category: "Email",
  },
  {
    name: "The Events Calendar Pro",
    value: "$99/yr",
    description: "Professional event management system",
    icon: Calendar,
    category: "Events",
  },
  {
    name: "WPML",
    value: "$79/yr",
    description: "Multilingual content management",
    icon: Globe,
    category: "Translation",
  },
  {
    name: "MemberPress",
    value: "$179/yr",
    description: "Membership sites & content restriction",
    icon: Users,
    category: "Membership",
  },
  {
    name: "Rank Math Pro",
    value: "$59/yr",
    description: "AI-powered SEO with schema markup",
    icon: Sparkles,
    category: "SEO",
  },
  {
    name: "Smush Pro",
    value: "$60/yr",
    description: "Bulk image compression & CDN",
    icon: Zap,
    category: "Performance",
  },
  {
    name: "LiveChat Premium",
    value: "$200/yr",
    description: "Real-time customer support widget",
    icon: MessageSquare,
    category: "Support",
  },
];

// Portfolio projects
const portfolioProjects = [
  {
    name: "William & Wesley",
    services: [
      "Logo Design Refresh",
      "Legacy Systems Migration",
      "Online Showroom",
      "ACH/Wire Processing",
    ],
    industry: "Business Solutions",
  },
  {
    name: "Exotic Drive Club",
    services: [
      "Payment Processing",
      "E-Commerce Platform",
      "Member Dashboard",
      "Ambassador Program",
    ],
    industry: "Automotive & Lifestyle",
  },
  {
    name: "NTF WISP Fiber",
    services: [
      "WISP Fiber Backhaul",
      "UBNT Tower Installation",
      "Network Planning",
      "Testing & Deployment",
    ],
    industry: "Telecommunications",
  },
];

// Features data
const features = [
  {
    icon: Server,
    title: "Clustered Infrastructure",
    description:
      "Enterprise-grade servers with automatic failover and load balancing",
  },
  {
    icon: Shield,
    title: "Security First",
    description:
      "WAF, DDoS protection, malware scanning, and SSL certificates included",
  },
  {
    icon: Zap,
    title: "Blazing Performance",
    description:
      "LiteSpeed servers, Redis caching, and global CDN for instant loading",
  },
  {
    icon: Database,
    title: "Daily Backups",
    description:
      "Automated daily backups with 30-day retention and one-click restore",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "WordPress specialists available 24/7 via ticket and chat",
  },
  {
    icon: Code,
    title: "Developer Tools",
    description: "WP-CLI, Git integration, staging environments, and SSH access",
  },
];

// Animated section wrapper
function AnimatedSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// Plugin card component
function PluginCard({
  plugin,
  index,
}: {
  plugin: (typeof premiumPlugins)[0];
  index: number;
}) {
  const Icon = plugin.icon;
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative overflow-hidden rounded-xl border border-[#2d3748] bg-[#1a1f26] p-6 transition-all duration-300 hover:border-[#00d4ff]/50 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]"
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-[#00d4ff]/10 to-[#7b61ff]/10 blur-2xl transition-all duration-500 group-hover:scale-150" />
      <div className="relative">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#00d4ff]/20 to-[#7b61ff]/20">
            <Icon className="h-6 w-6 text-[#00d4ff]" />
          </div>
          <span className="rounded-full bg-[#00d4ff]/10 px-3 py-1 text-xs font-medium text-[#00d4ff]">
            {plugin.category}
          </span>
        </div>
        <h3 className="mb-1 text-lg font-semibold text-white">{plugin.name}</h3>
        <p className="mb-3 text-sm text-[#a0aec0]">{plugin.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#10b981]">
            Included Free
          </span>
          <span className="text-sm text-[#718096] line-through">
            {plugin.value}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Navigation component
function Navigation() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-[#2d3748]/50 bg-[#0f1419]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#7b61ff]">
            <span className="text-lg font-bold text-white">W</span>
          </div>
          <span className="text-xl font-bold text-white">
            WRLD<span className="text-[#00d4ff]">.Press</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm text-[#a0aec0] transition-colors hover:text-[#00d4ff]"
          >
            Features
          </a>
          <a
            href="#plugins"
            className="text-sm text-[#a0aec0] transition-colors hover:text-[#00d4ff]"
          >
            Premium Plugins
          </a>
          <a
            href="#portfolio"
            className="text-sm text-[#a0aec0] transition-colors hover:text-[#00d4ff]"
          >
            Portfolio
          </a>
          <a
            href="https://wrld.domains"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#a0aec0] transition-colors hover:text-[#00d4ff]"
          >
            Domains
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://wrld.host/clientarea.php"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium text-[#a0aec0] transition-colors hover:text-white sm:block"
          >
            Login
          </a>
          <a
            href="https://wrld.host/cart.php?a=add&pid=wordpress"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] px-4 py-2 text-sm font-semibold text-[#0f1419] transition-all hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

// Hero section
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-16"
    >
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 grid-pattern" />

      {/* Floating orbs */}
      <motion.div
        style={{ y }}
        className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#00d4ff]/10 blur-[120px]"
      />
      <motion.div
        style={{ y }}
        className="absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-[#7b61ff]/10 blur-[120px]"
      />

      <motion.div
        style={{ opacity }}
        className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
      >
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <a
              href="https://status.wrld.host"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#10b981]/30 bg-[#10b981]/10 px-4 py-2 text-sm text-[#10b981] transition-all hover:border-[#10b981]/50"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]"></span>
              </span>
              All Systems Operational
              <ExternalLink className="h-3 w-3" />
            </a>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Premium WordPress Hosting with{" "}
            <span className="gradient-text">$5,000+</span> in Free Plugins
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-8 max-w-2xl text-lg text-[#a0aec0] sm:text-xl"
          >
            Enterprise-grade WordPress hosting backed by WRLD&apos;s clustered
            infrastructure. Get instant access to premium plugins, blazing
            performance, and expert support.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="https://wrld.host/cart.php?a=add&pid=wordpress"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] px-8 py-4 text-lg font-semibold text-[#0f1419] transition-all hover:shadow-[0_0_40px_rgba(0,212,255,0.4)]"
            >
              Start Your Site
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://wrld.domains"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2d3748] bg-[#1a1f26]/50 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:border-[#00d4ff]/50 hover:bg-[#1a1f26]"
            >
              <Globe className="h-5 w-5" />
              Find Your Domain
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[#718096]"
          >
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#10b981]" />
              <span>30-Day Money Back</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#10b981]" />
              <span>Free SSL Certificates</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#10b981]" />
              <span>24/7 Expert Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#10b981]" />
              <span>Free Migration</span>
            </div>
          </motion.div>

          {/* Better Stack Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-8"
          >
            <a
              href="https://status.wrld.host"
              target="_blank"
              rel="noopener noreferrer"
              className="betterstack-badge inline-block"
            >
              <img
                src="https://uptime.betterstack.com/status-badges/v3/monitor/1jhmp.svg"
                alt="WRLD.host Uptime Status"
                className="h-8"
              />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-2 text-[#718096]"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronRight className="h-5 w-5 rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Features section
function FeaturesSection() {
  return (
    <AnimatedSection className="relative py-24 lg:py-32" id="features">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-[#00d4ff]/10 px-4 py-2 text-sm font-medium text-[#00d4ff]">
            Why WRLD.Press
          </span>
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Enterprise-Grade WordPress Hosting
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#a0aec0]">
            Part of the WRLD suite of services, delivering professional hosting
            infrastructure trusted by businesses worldwide.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-[#2d3748] bg-[#1a1f26]/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#00d4ff]/30 hover:bg-[#1a1f26]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7b61ff]/20 transition-all duration-300 group-hover:from-[#00d4ff]/30 group-hover:to-[#7b61ff]/30">
                  <Icon className="h-7 w-7 text-[#00d4ff]" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-[#a0aec0]">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

// Premium plugins section
function PluginsSection() {
  const totalValue = premiumPlugins.reduce((acc, plugin) => {
    const value = parseInt(plugin.value.replace(/[^0-9]/g, "")) || 0;
    return acc + value;
  }, 0);

  return (
    <AnimatedSection
      className="relative overflow-hidden py-24 lg:py-32"
      id="plugins"
    >
      {/* Background effects */}
      <div className="absolute left-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#00d4ff]/5 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[#7b61ff]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-[#7b61ff]/10 px-4 py-2 text-sm font-medium text-[#7b61ff]">
            $5,000+ Value Included
          </span>
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Premium Plugins, <span className="gradient-text">Zero Cost</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#a0aec0]">
            Every WRLD.host member gets instant access to these premium
            WordPress plugins and licenses at no additional cost.
          </p>
        </motion.div>

        {/* Value counter */}
        <motion.div
          variants={scaleIn}
          className="mb-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-4 rounded-2xl border border-[#10b981]/30 bg-[#10b981]/10 px-8 py-4">
            <Sparkles className="h-8 w-8 text-[#10b981]" />
            <div className="text-left">
              <p className="text-sm text-[#10b981]">Total Included Value</p>
              <p className="text-3xl font-bold text-white">
                ${totalValue.toLocaleString()}+
                <span className="ml-2 text-lg font-normal text-[#10b981]">
                  /year
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Plugin grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {premiumPlugins.map((plugin, index) => (
            <PluginCard key={plugin.name} plugin={plugin} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={fadeInUp} className="mt-12 text-center">
          <a
            href="https://docs.wrld.tech/wrldpress-premium-plugins"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#00d4ff] transition-colors hover:text-[#33ddff]"
          >
            View Full Plugin Documentation
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// Portfolio section
function PortfolioSection() {
  return (
    <AnimatedSection className="relative py-24 lg:py-32" id="portfolio">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-[#00d4ff]/10 px-4 py-2 text-sm font-medium text-[#00d4ff]">
            Our Work
          </span>
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            WordPress Expertise You Can Trust
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#a0aec0]">
            From startups to enterprise clients, we&apos;ve delivered hundreds
            of successful WordPress projects.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <motion.div
              key={project.name}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-[#2d3748] bg-gradient-to-b from-[#1a1f26] to-[#0f1419] p-8 transition-all duration-500 hover:border-[#00d4ff]/50"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-[#00d4ff]/10 to-[#7b61ff]/10 blur-3xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7b61ff]/20">
                  <Building2 className="h-6 w-6 text-[#00d4ff]" />
                </div>
                <span className="mb-2 inline-block text-xs font-medium uppercase tracking-wider text-[#7b61ff]">
                  {project.industry}
                </span>
                <h3 className="mb-4 text-2xl font-bold text-white">
                  {project.name}
                </h3>
                <ul className="space-y-2">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2 text-sm text-[#a0aec0]"
                    >
                      <Check className="h-4 w-4 text-[#10b981]" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeInUp} className="mt-12 text-center">
          <a
            href="https://wrld.tech/projects-portfolio-work/#featured-projects"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2d3748] bg-[#1a1f26]/50 px-6 py-3 font-medium text-white transition-all hover:border-[#00d4ff]/50 hover:bg-[#1a1f26]"
          >
            View Full Portfolio
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// CTA section
function CTASection() {
  return (
    <AnimatedSection className="relative py-24 lg:py-32">
      <div className="absolute inset-0 animated-gradient opacity-50" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          variants={scaleIn}
          className="rounded-3xl border border-[#2d3748] bg-[#1a1f26]/80 p-12 backdrop-blur-xl lg:p-16"
        >
          <div className="mb-6 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7b61ff]/20 p-4">
            <Rocket className="h-10 w-10 text-[#00d4ff]" />
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to Launch Your WordPress Site?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-[#a0aec0]">
            Join thousands of businesses powered by WRLD.Press. Get started in
            minutes with our one-click WordPress installer.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wrld.host/cart.php?a=add&pid=wordpress"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] px-8 py-4 text-lg font-semibold text-[#0f1419] transition-all hover:shadow-[0_0_40px_rgba(0,212,255,0.4)]"
            >
              Get Started Now
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://wrld.host/contact.php"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2d3748] px-8 py-4 text-lg font-semibold text-white transition-all hover:border-[#00d4ff]/50"
            >
              <HeadphonesIcon className="h-5 w-5" />
              Contact Sales
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-[#2d3748] bg-[#0f1419]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#7b61ff]">
                <span className="text-lg font-bold text-white">W</span>
              </div>
              <span className="text-xl font-bold text-white">
                WRLD<span className="text-[#00d4ff]">.Press</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#718096]">
              Premium WordPress hosting by WRLD Inc. Part of the WRLD suite of
              professional web services.
            </p>
            <div className="mt-4">
              <a
                href="https://status.wrld.host"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://uptime.betterstack.com/status-badges/v3/monitor/1jhmp.svg"
                  alt="WRLD.host Uptime Status"
                  className="h-6 betterstack-badge"
                />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wrld.host"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  WRLD.host
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.domains"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  WRLD.domains
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  WRLD.tech
                </a>
              </li>
              <li>
                <a
                  href="https://docs.wrld.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Account</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wrld.host/clientarea.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Client Login
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.host/register.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Register
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.host/submitticket.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Support Tickets
                </a>
              </li>
              <li>
                <a
                  href="https://status.wrld.host"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  System Status
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://docs.wrld.tech/wrldpress-premium-plugins"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Premium Plugins
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.tech/projects-portfolio-work"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="https://wrld.host/contact.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#718096] transition-colors hover:text-[#00d4ff]"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#2d3748] pt-8 md:flex-row">
          <p className="text-sm text-[#718096]">
            &copy; {new Date().getFullYear()} WRLD Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#718096]">
            <a
              href="https://wrld.host/tos.php"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00d4ff]"
            >
              Terms of Service
            </a>
            <a
              href="https://wrld.host/privacy.php"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00d4ff]"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main page component
export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0f1419]">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <PluginsSection />
      <PortfolioSection />
      <CTASection />
      <Footer />
    </main>
  );
}
