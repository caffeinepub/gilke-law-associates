import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  Briefcase,
  Building2,
  Calculator,
  Car,
  ChevronRight,
  FileText,
  Gavel,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Scale,
  Shield,
  ShoppingCart,
  TrendingDown,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "People", href: "#people" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
  { label: "Insights", href: "#vision" },
  { label: "Contact Us", href: "#contact" },
];

const PRACTICE_AREAS = [
  {
    icon: Scale,
    title: "Civil Law",
    desc: "Comprehensive civil litigation and dispute resolution across all court levels in Madhya Pradesh and beyond.",
  },
  {
    icon: Shield,
    title: "Criminal Law",
    desc: "Robust criminal defense and prosecution representation at all jurisdictions including High Courts.",
  },
  {
    icon: Users,
    title: "Family Law",
    desc: "Matrimonial disputes, custody, maintenance, inheritance, succession, and domestic matters handled with sensitivity.",
  },
  {
    icon: Building2,
    title: "Real Estate",
    desc: "Property transactions, title disputes, RERA matters, land acquisition, and registration cases.",
  },
  {
    icon: UserCheck,
    title: "Service Matter",
    desc: "Government service disputes, departmental proceedings, service termination, and employment contract advisory.",
  },
  {
    icon: Landmark,
    title: "Constitutional Law",
    desc: "Fundamental rights, writs, and constitutional challenges before the Madhya Pradesh High Court & Supreme Court.",
  },
  {
    icon: Briefcase,
    title: "Corporate Law",
    desc: "Company formation, mergers, acquisitions, governance, and compliance advisory for businesses.",
  },
  {
    icon: Gavel,
    title: "Motor Accident",
    desc: "Motor accident claims, MACT proceedings, compensation recovery, and insurance dispute representation.",
  },
  {
    icon: TrendingDown,
    title: "Insolvency & Bankruptcy",
    desc: "IBC proceedings, NCLT matters, creditor rights, and corporate restructuring.",
  },
  {
    icon: Calculator,
    title: "Labour Law",
    desc: "Employment disputes, industrial relations, labour tribunals, wrongful termination, and workforce compliance.",
  },
  {
    icon: Monitor,
    title: "IT & Cyber Law",
    desc: "Cyber crimes, data protection, IT Act compliance, and digital dispute resolution.",
  },
  {
    icon: ShoppingCart,
    title: "Consumer Law",
    desc: "Consumer forum representation, deficiency of service, and product liability cases.",
  },
];

const SERVICES = [
  {
    title: "Litigation",
    desc: "Expert courtroom advocacy across civil, criminal, and constitutional matters at all court levels.",
  },
  {
    title: "Arbitration",
    desc: "Skilled arbitrators providing efficient resolution of commercial and civil disputes outside courts.",
  },
  {
    title: "Consultancy",
    desc: "Strategic legal advice to individuals, businesses, and government bodies on complex legal matters.",
  },
  {
    title: "Contracts & Agreements",
    desc: "Drafting, review, and negotiation of all types of commercial and personal contracts.",
  },
  {
    title: "Pre-Litigation Services",
    desc: "Legal notices, demand letters, and pre-court advisory to resolve disputes early.",
  },
  {
    title: "Online Consultancy",
    desc: "Remote legal consultation via video and digital platforms for clients across India.",
  },
  {
    title: "Negotiations",
    desc: "Facilitated negotiations to achieve favorable settlements without costly litigation.",
  },
];

const MACT_SERVICES = [
  {
    icon: Gavel,
    title: "MACT Proceedings",
    desc: "Filing and representing claims before the Motor Accident Claims Tribunal under the Motor Vehicles Act, 1988.",
  },
  {
    icon: Scale,
    title: "Compensation Recovery",
    desc: "Securing fair compensation for death, permanent disability, grievous injuries, and property damage.",
  },
  {
    icon: Shield,
    title: "Insurance Disputes",
    desc: "Contesting claim rejections and under-settlements by insurance companies; handling third-party liability cases.",
  },
  {
    icon: AlertTriangle,
    title: "Hit-and-Run Cases",
    desc: "Pursuing compensation through the Solatium Fund for victims of unidentified vehicle accidents.",
  },
  {
    icon: FileText,
    title: "Appeal & Revision",
    desc: "Challenging inadequate MACT awards before the High Court; defending favorable awards against insurer appeals.",
  },
  {
    icon: Car,
    title: "Interim Relief",
    desc: "Seeking urgent interim compensation under Section 140 (no-fault liability) for immediate financial relief.",
  },
];

const WHY_CHOOSE_MACT = [
  "40+ years of combined litigation experience",
  "Deep knowledge of MACT procedure and Motor Vehicles Act",
  "Proven track record of securing higher compensation",
  "Compassionate, client-first approach for families in distress",
  "Complete end-to-end handling from FIR to final award",
];

// ─── Shared UI ───────────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <div className="h-px w-16 bg-gold" />
      <div className="w-2 h-2 rotate-45 bg-gold" />
      <div className="h-px w-16 bg-gold" />
    </div>
  );
}

function SectionHeading({
  title,
  light = false,
}: { title: string; light?: boolean }) {
  return (
    <div className="text-center mb-12">
      <h2
        className={`font-heading text-3xl md:text-4xl font-bold uppercase tracking-[0.15em] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      <GoldDivider />
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{ backgroundColor: "oklch(0.22 0.055 250)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            type="button"
            className="font-heading text-xl font-bold text-gold tracking-wider uppercase cursor-pointer"
            onClick={() => scrollTo("#hero")}
            data-ocid="nav.link"
          >
            Gilke Law Associates
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-gold text-sm uppercase tracking-wider transition-colors duration-200 font-body"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <button
              type="button"
              className="bg-gold text-navy font-body font-semibold text-sm uppercase tracking-wider px-5 py-2.5 hover:opacity-90 transition-opacity"
              onClick={() => scrollTo("#contact")}
              data-ocid="nav.primary_button"
            >
              Schedule Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/10"
            style={{ backgroundColor: "oklch(0.18 0.055 250)" }}
          >
            <nav className="px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-gold py-2 text-sm uppercase tracking-wider transition-colors font-body"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                className="mt-2 bg-gold text-navy font-semibold text-sm uppercase tracking-wider px-5 py-2.5"
                onClick={() => scrollTo("#contact")}
                data-ocid="nav.primary_button"
              >
                Schedule Consultation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x900.jpg')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(11,42,69,0.82)" }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-gold" />
            <Scale className="text-gold" size={20} />
            <div className="h-px w-12 bg-gold" />
          </div>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white uppercase tracking-[0.12em] mb-4">
            Gilke Law Associates
          </h1>
          <p className="font-body text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-2 font-medium">
            Justice with Precision.
          </p>
          <p className="font-body text-white/60 uppercase tracking-[0.2em] text-xs md:text-sm mb-6">
            Trusted Law Firm Since 1985
          </p>
          <div className="h-px w-24 bg-gold mx-auto mb-6" />
          <p className="font-body text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Specialized legal services in Civil Law, Criminal Law, Family Law,
            Real Estate, and Service Matters &mdash; serving individuals,
            businesses, and government institutions with proven excellence since
            1985.
          </p>
          <button
            type="button"
            className="bg-gold text-navy font-body font-semibold uppercase tracking-[0.15em] px-8 py-4 text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            onClick={() =>
              document
                .querySelector("#expertise")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero.primary_button"
          >
            Explore Our Services
            <ChevronRight size={16} />
          </button>
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-24"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.22 0.055 250))",
        }}
      />
    </section>
  );
}

// ─── Leadership ───────────────────────────────────────────────────────────────

function PartnerCard({
  name,
  position,
  title,
  bio1,
  bio2,
  image,
  imageAlt,
  visible,
  delay = 0,
}: {
  name: string;
  position: string;
  title: string;
  bio1: string;
  bio2: string;
  image: string;
  imageAlt: string;
  visible: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-6">
        <div
          className="absolute inset-0 translate-x-3 translate-y-3"
          style={{ border: "2px solid oklch(0.70 0.085 72)" }}
        />
        <img
          src={image}
          alt={imageAlt}
          className="relative w-56 md:w-64 h-72 md:h-80 object-cover object-top"
          style={{ border: "2px solid oklch(0.70 0.085 72)" }}
          loading="lazy"
        />
      </div>
      <p className="text-gold uppercase tracking-[0.25em] text-xs font-body font-medium mb-2">
        {position}
      </p>
      <h3 className="font-heading text-white text-2xl md:text-3xl font-bold mb-1">
        {name}
      </h3>
      <p className="text-gold font-body text-sm mb-4">{title}</p>
      <div className="h-px w-12 bg-gold mb-4 mx-auto" />
      <p className="text-white/75 font-body text-sm leading-relaxed mb-3">
        {bio1}
      </p>
      <p className="text-white/65 font-body text-sm leading-relaxed">{bio2}</p>
    </motion.div>
  );
}

function Leadership() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="people" className="bg-navy py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeading title="Our Leadership" light />
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          <PartnerCard
            name="Harish Gilke"
            position="Founder & Senior Partner"
            title="Senior Advocate"
            bio1="Mr. Harish Gilke is a distinguished Senior Advocate with over 45 years of experience, practicing before the Madhya Pradesh High Court and the Supreme Court of India. He is renowned for his expertise in Civil Law, Criminal Law, Real Estate, and Service Matters."
            bio2="Under his founding leadership, Gilke Law Associates has become one of Indore&rsquo;s most respected law firms, delivering landmark outcomes for individuals, businesses, and government bodies with integrity and precision."
            image="/assets/uploads/gemini_generated_image_gzn30zgzn30zgzn3-019d3310-59a6-7792-96f2-3688ee88f662-1.png"
            imageAlt="Harish Gilke, Founder & Senior Partner"
            visible={visible}
            delay={0}
          />
          <PartnerCard
            name="Abhishek Gilke"
            position="Partner"
            title="Advocate"
            bio1="Mr. Abhishek Gilke is a skilled Advocate with over 15 years of legal practice. He specializes in Family Law, Civil Law, and Criminal matters, bringing a meticulous and client-focused approach to every case."
            bio2="Carrying forward the firm&rsquo;s legacy of excellence, Abhishek Gilke combines contemporary legal strategies with the firm&rsquo;s proven tradition of precision, ensuring favorable outcomes and thoughtful representation for clients."
            image="/assets/uploads/abhishek_gilke_profile_pic-019d3310-6104-704e-9d40-5c9b8b8119b7-2.jpg"
            imageAlt="Abhishek Gilke, Partner"
            visible={visible}
            delay={0.15}
          />
        </div>

        {/* Stats Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gold/20 pt-12"
        >
          {[
            { number: "45+", label: "Years Experience" },
            { number: "1985", label: "Established" },
            { number: "15+", label: "Practice Areas" },
            { number: "Indore", label: "Based In" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-gold/30 p-5 text-center"
            >
              <p className="font-heading text-gold text-2xl font-bold">
                {stat.number}
              </p>
              <p className="font-body text-white/60 text-xs uppercase tracking-wider mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Vision ───────────────────────────────────────────────────────────────────

function Vision() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="vision" className="bg-offwhite py-24 px-4">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-gold uppercase tracking-[0.3em] text-xs font-body font-medium mb-4">
          Est. 1985
        </p>
        <SectionHeading title="Our Vision" />
        <p className="font-body text-foreground/80 text-base md:text-lg leading-relaxed">
          Gilke Law Associates has been providing trusted legal services since
          1985. Founded by Harish Gilke, a Senior Advocate with over 45 years of
          experience, the firm has grown to become one of Indore&rsquo;s most
          respected law firms. Today, Harish Gilke and Abhishek Gilke continue
          to uphold the firm&rsquo;s legacy of precision, integrity, and
          client-focused legal representation.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-gold/30 pt-8">
          {[
            { label: "Multi-specialty Practice", sub: "15+ Areas of Law" },
            { label: "Proven Track Record", sub: "Four Decades of Excellence" },
            { label: "MP & Supreme Court", sub: "All Major Courts" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-heading text-navy text-sm font-bold uppercase tracking-wide">
                {item.label}
              </p>
              <p className="font-body text-foreground/50 text-xs mt-1">
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ─── Practice Areas ───────────────────────────────────────────────────────────

function PracticeAreas() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="expertise" className="bg-navy py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Practice Areas" light />
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {PRACTICE_AREAS.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border border-gold/30 p-5 hover:border-gold hover:bg-white/5 transition-all duration-300"
              data-ocid={`expertise.item.${i + 1}`}
            >
              <area.icon className="text-gold mb-3" size={24} />
              <h3 className="font-heading text-white text-sm font-semibold uppercase tracking-wider mb-2">
                {area.title}
              </h3>
              <p className="font-body text-white/60 text-xs leading-relaxed">
                {area.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Motor Accident Claims ────────────────────────────────────────────────────

function MotorAccidentClaims() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="motor-accident-claims" className="bg-offwhite py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <Car className="text-gold" size={22} />
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-[0.15em] text-navy mb-4">
            Motor Accident Claims
          </h2>
          <GoldDivider />
          <p className="font-body text-foreground/75 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            Gilke Law Associates has extensive experience representing victims
            of road accidents and their families before the Motor Accident
            Claims Tribunal (MACT). We handle everything from filing claims to
            securing maximum compensation through skilled advocacy and thorough
            documentation.
          </p>
        </motion.div>

        {/* What We Handle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h3 className="font-heading text-navy text-xl font-bold uppercase tracking-wider text-center mb-8">
            What We Handle
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {MACT_SERVICES.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="bg-white border-l-4 border-gold p-6 shadow-xs hover:shadow-md transition-shadow"
                data-ocid={`motor-accident-claims.item.${i + 1}`}
              >
                <item.icon className="text-gold mb-3" size={22} />
                <h4 className="font-heading text-navy text-sm font-bold uppercase tracking-wide mb-2">
                  {item.title}
                </h4>
                <div className="h-px w-8 bg-gold mb-3" />
                <p className="font-body text-foreground/65 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-10 items-start"
        >
          <div className="border border-gold/40 p-8">
            <h3 className="font-heading text-navy text-lg font-bold uppercase tracking-widest mb-6">
              Why Choose Us
            </h3>
            {WHY_CHOOSE_MACT.map((point) => (
              <div key={point} className="flex items-start gap-3 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                <p className="font-body text-foreground/75 text-sm leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>

          <div
            className="p-8 flex flex-col justify-between h-full"
            style={{
              backgroundColor: "oklch(0.22 0.055 250)",
              border: "1px solid oklch(0.70 0.085 72 / 0.35)",
            }}
          >
            <div>
              <AlertTriangle className="text-gold mb-4" size={28} />
              <h3 className="font-heading text-white text-lg font-bold uppercase tracking-widest mb-4">
                Act Now — Time Limits Apply
              </h3>
              <p className="font-body text-white/75 text-sm leading-relaxed mb-6">
                If you or a loved one has been affected by a motor accident,
                contact us immediately. Time limits apply &mdash; don&rsquo;t
                delay your claim.
              </p>
            </div>
            <button
              type="button"
              className="bg-gold text-navy font-body font-semibold uppercase tracking-[0.15em] px-6 py-3 text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2 self-start"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="motor-accident-claims.primary_button"
            >
              Consult Us Today
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-navy py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Our Services" light />
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-white/5 border border-gold/30 p-6 hover:border-gold hover:bg-white/10 transition-all duration-300"
              data-ocid={`services.item.${i + 1}`}
            >
              <h3 className="font-heading text-white text-base font-bold uppercase tracking-wide mb-2">
                {service.title}
              </h3>
              <div className="h-px w-8 bg-gold mb-3" />
              <p className="font-body text-white/60 text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="bg-navy py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Gilke Law Associates" light />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-body text-white/80 text-base leading-relaxed mb-4">
              Founded in 1985 by Senior Advocate Harish Gilke, Gilke Law
              Associates is one of Indore&rsquo;s most respected and enduring
              law firms. With over four decades of practice, the firm has built
              an unparalleled reputation for legal excellence, integrity, and
              client-first service.
            </p>
            <p className="font-body text-white/80 text-base leading-relaxed">
              Headquartered at 260, Phadnis Complex, 88 M.G. Road, Indore,
              Madhya Pradesh, our advocates regularly appear before the Supreme
              Court of India, Madhya Pradesh High Court, District Courts,
              Tribunals, and quasi-judicial authorities. We serve a diverse
              clientele &mdash; from individual litigants to businesses and
              government bodies.
            </p>
          </div>
          <div className="border border-gold/30 p-6">
            <h4 className="font-heading text-gold text-lg uppercase tracking-widest mb-4">
              Why Choose Us
            </h4>
            {[
              "45+ years of trusted legal practice in Indore",
              "Founded by Senior Advocate Harish Gilke in 1985",
              "Expert representation before MP High Court & Supreme Court",
              "Specialized in Civil, Criminal, Family Law & Real Estate",
              "Transparent, client-focused approach with personal attention",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 mb-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                <p className="font-body text-white/70 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.email || !form.message) {
      toast.error("Please fill in required fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (!actor) throw new Error("Not ready");
      await actor.submitContactForm(
        form.firstName,
        form.lastName,
        form.email,
        form.phone,
        form.message,
      );
      setSubmitted(true);
      toast.success("Your message has been sent. We will be in touch shortly.");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-navy py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Contact Us" light />
        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div
            className="bg-white/5 border border-gold/30 p-8"
            data-ocid="contact.panel"
          >
            <h3 className="font-heading text-gold text-xl uppercase tracking-widest mb-6">
              Send a Message
            </h3>
            {submitted ? (
              <div
                className="text-center py-8"
                data-ocid="contact.success_state"
              >
                <Scale className="text-gold mx-auto mb-4" size={40} />
                <p className="font-heading text-white text-xl mb-2">
                  Thank You
                </p>
                <p className="font-body text-white/70 text-sm">
                  Your inquiry has been received. We will respond within
                  24&ndash;48 hours.
                </p>
                <button
                  type="button"
                  className="mt-6 text-gold text-sm font-body uppercase tracking-wider hover:opacity-80"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="firstName"
                      className="text-white/80 font-body text-xs uppercase tracking-wider"
                    >
                      First Name <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="mt-1 bg-white/10 border-gold/30 text-white placeholder:text-white/30 focus:border-gold font-body"
                      placeholder="Rahul"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="lastName"
                      className="text-white/80 font-body text-xs uppercase tracking-wider"
                    >
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      className="mt-1 bg-white/10 border-gold/30 text-white placeholder:text-white/30 focus:border-gold font-body"
                      placeholder="Sharma"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-white/80 font-body text-xs uppercase tracking-wider"
                  >
                    Email <span className="text-gold">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="mt-1 bg-white/10 border-gold/30 text-white placeholder:text-white/30 focus:border-gold font-body"
                    placeholder="rahul@example.com"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-white/80 font-body text-xs uppercase tracking-wider"
                  >
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="mt-1 bg-white/10 border-gold/30 text-white placeholder:text-white/30 focus:border-gold font-body"
                    placeholder="+91 89894 62389"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-white/80 font-body text-xs uppercase tracking-wider"
                  >
                    Message <span className="text-gold">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="mt-1 bg-white/10 border-gold/30 text-white placeholder:text-white/30 focus:border-gold font-body resize-none"
                    placeholder="Describe your legal matter..."
                    data-ocid="contact.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-navy font-body font-semibold uppercase tracking-[0.15em] py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-gold text-xl uppercase tracking-widest mb-6">
                Get In Touch
              </h3>
              <p className="font-body text-white/70 text-base leading-relaxed">
                Our offices are open Monday&ndash;Saturday, 10:00 AM to 6:00 PM.
                We welcome walk-in consultations and scheduled appointments.
                Contact us via phone, email, or the form.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-gold" size={18} />
                </div>
                <div>
                  <p className="font-body text-white/50 text-xs uppercase tracking-wider mb-1">
                    Address
                  </p>
                  <p className="font-body text-white text-sm leading-relaxed">
                    260, Phadnis Complex,
                    <br />
                    88 M.G. Road,
                    <br />
                    Indore, Madhya Pradesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/50 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-gold" size={18} />
                </div>
                <div>
                  <p className="font-body text-white/50 text-xs uppercase tracking-wider mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:harishgilkeadvocate@gmail.com"
                    className="font-body text-white text-sm hover:text-gold transition-colors"
                  >
                    harishgilkeadvocate@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/50 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-gold" size={18} />
                </div>
                <div>
                  <p className="font-body text-white/50 text-xs uppercase tracking-wider mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+918989462389"
                    className="font-body text-white text-sm hover:text-gold transition-colors block"
                  >
                    +91 89894 62389
                  </a>
                </div>
              </div>
            </div>

            <div
              className="border border-gold/30 h-40 flex items-center justify-center"
              style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
            >
              <p className="font-body text-white/30 text-xs uppercase tracking-wider">
                Indore, Madhya Pradesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer
      style={{
        backgroundColor: "oklch(0.92 0.020 80)",
        borderTop: "1px solid oklch(0.70 0.085 72 / 0.4)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-heading text-navy text-sm uppercase tracking-widest font-bold">
          Gilke Law Associates
        </p>
        <p className="font-body text-foreground/60 text-xs text-center">
          &copy; {year} Gilke Law Associates. All rights reserved.
        </p>
        <p className="font-body text-foreground/40 text-xs">
          Built with &hearts; using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Leadership />
        <Vision />
        <PracticeAreas />
        <MotorAccidentClaims />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
