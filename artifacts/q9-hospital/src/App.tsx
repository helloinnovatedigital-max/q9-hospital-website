import { useState, useEffect, useRef } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Heart,
  Bone,
  Baby,
  Brain,
  Activity,
  Droplet,
  Stethoscope,
  Scissors,
  Microscope,
  Cross,
  Syringe,
  Pill,
  Ambulance,
  Building,
  UserCheck,
  Building2,
  PhoneCall,
  MapPin,
  Clock,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logoImg from "@assets/WhatsApp_Image_2026-06-28_at_9.41.51_AM_1782627205461.jpeg";
import managerImg from "@assets/ChatGPT_Image_Jul_5,_2026,_04_24_11_PM_1783248890716.png";
import mdImg from "@assets/WhatsApp_Image_2026-07-05_at_4.34.34_PM_1783249738191.jpeg";
import hospitalBuildingImg from "@assets/Gemini_Generated_Image_ayu0nqayu0nqayu0_1782627205462.png";
import doctorsBannerImg from "@assets/WhatsApp_Image_2026-06-11_at_10.07.41_PM_(1)_1782627205462.jpeg";
import ambulanceImg from "@assets/WhatsApp_Image_2026-06-12_at_10.10.10_AM_1782627205462.jpeg";
import xrayImg from "@assets/WhatsApp_Image_2026-06-28_at_1.25.50_PM_1782633888645.jpeg";
import otImg from "@assets/WhatsApp_Image_2026-06-28_at_1.26.05_PM_1782634175239.jpeg";
import icuImg from "@assets/WhatsApp_Image_2026-06-28_at_1.25.57_PM_1782634106653.jpeg";
import medicalShopImg from "@assets/WhatsApp_Image_2026-06-28_at_1.25.49_PM_1782633888646.jpeg";
import liftImg from "@assets/WhatsApp_Image_2026-06-28_at_1.26.04_PM_1782633888645.jpeg";
import labImg from "@assets/WhatsApp_Image_2026-06-28_at_1.33.36_PM_1782633888643.jpeg";

const queryClient = new QueryClient();

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Doctors", href: "#doctors" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

const doctors = [
  {
    name: "Dr. B. Sonam Varma",
    specialty: "MD Gen & Endocrinologist",
    timing: "9 AM–12 PM",
    days: "Mon, Wed, Fri, Sat",
  },
  {
    name: "Dr. B. Pradeep Kalyan",
    specialty: "General Surgeon & Diabetic Foot Care",
    timing: "12 PM–1 PM",
    days: "Tue, Thu",
  },
  {
    name: "Dr. L. Sri Chandan",
    specialty: "General & ENT",
    timing: "5 PM–8:30 PM",
    days: "Everyday",
  },
  {
    name: "Dr. Rohith",
    specialty: "M.S Orthopedic Surgeon",
    timing: "4 PM–7 PM",
    days: "Everyday",
  },
  {
    name: "Dr. D. Vasu Babu",
    specialty: "Interventional Cardiologist",
    timing: "5 PM–6 PM",
    days: "Monday",
  },
  {
    name: "Dr. L. Pavan Kumar",
    specialty: "M.S Orthopedic Surgeon",
    timing: "3 PM–4 PM",
    days: "Everyday",
  },
  {
    name: "Dr. Saranya Guru",
    specialty: "Gynecologist Obstetrics",
    timing: "6 PM–7 PM",
    days: "Fri, Sat",
  },
  {
    name: "Dr. R.L. Praveen",
    specialty: "Gastroenterologist",
    timing: "2 PM–3 PM & 5 PM–6:30 PM",
    days: "Everyday",
  },
  {
    name: "Dr. T. Suresh Naik",
    specialty: "Dermatologist (Skin)",
    timing: "9:30 AM–10:30 AM",
    days: "Wednesday",
  },
  {
    name: "Dr. Leela",
    specialty: "Gynecologist Obstetrics",
    timing: "10 AM–12 PM",
    days: "Wednesday",
  },
  { name: "Dr. L. Avinash", specialty: "Pediatrician", timing: "4 PM–6 PM", days: "Everyday" },
  { name: "Dr. Manasa", specialty: "Neurologist", timing: "By Appointment", days: "" },
  {
    name: "Dr. K. Sandeep Reddy",
    specialty: "Urologist & Andrologist",
    timing: "By Appointment",
    days: "",
  },
  {
    name: "Dr. Ch. Anusha",
    specialty: "General Physician",
    timing: "9 AM–3 PM",
    days: "Everyday",
  },
  {
    name: "Dr. V. Kanaka Apparao",
    specialty: "MD Pulmonary Medicine",
    timing: "5 PM–9 PM",
    days: "Sat, Sun",
  },
  { name: "Dr. A. Sudhir", specialty: "Dental (MDS)", timing: "6 PM–8 PM", days: "Wed, Sat" },
  { name: "Dr. M. Balaji", specialty: "Psychologist", timing: "5 PM–8 PM", days: "Everyday" },
  { name: "Dr. Hindu Priya", specialty: "Physiotherapy", timing: "1 PM–2 PM", days: "Everyday" },
  { name: "Dr. Y. Suresh", specialty: "Physiotherapy", timing: "4 PM–10 PM", days: "Everyday" },
  {
    name: "Dr. L.S. Naidu",
    specialty: "Managing Director",
    timing: "Full Time",
    days: "Everyday",
  },
  {
    name: "Dr. M. Jagadeesh Kumar",
    specialty: "General Surgery & Neurosurgery",
    timing: "Mon 4 PM · Sat 2 PM",
    days: "Mon, Sat",
  },
];

const specialties = [
  { name: "General Medicine", icon: Stethoscope },
  { name: "Diabetology", icon: Droplet },
  { name: "Orthopedic", icon: Bone },
  { name: "Nephrology", icon: Activity },
  { name: "Physiotherapy", icon: Activity },
  { name: "Cardiology", icon: Heart },
  { name: "ENT", icon: Activity },
  { name: "Dermatology (Skin)", icon: Syringe },
  { name: "Gastroenterology", icon: Activity },
  { name: "General Surgery", icon: Scissors },
  { name: "Gynecology", icon: Activity },
  { name: "Pediatrics", icon: Baby },
  { name: "Psychology", icon: Brain },
];

const facilities = [
  { name: "OPD Services", icon: Stethoscope },
  { name: "ICU", icon: Heart },
  { name: "Operation Theatre", icon: Scissors },
  { name: "X-Ray", icon: Activity },
  { name: "ECG", icon: Activity },
  { name: "Laboratory", icon: Microscope },
  { name: "Oxygen Supply to All Beds", icon: Droplet },
  { name: "Medical Shop", icon: Pill },
  { name: "Ambulance", icon: Ambulance },
  { name: "Lift Available", icon: Building },
  { name: "Home Services", icon: Building2 },
];

const facilityPhotos: Record<string, { src: string; label: string }> = {
  ICU: { src: icuImg, label: "ICU" },
  "X-Ray": { src: xrayImg, label: "X-Ray" },
  "Operation Theatre": { src: otImg, label: "Operation Theatre" },
  Laboratory: { src: labImg, label: "Laboratory" },
  "Medical Shop": { src: medicalShopImg, label: "Medical Shop" },
  Ambulance: { src: ambulanceImg, label: "24/7 Service" },
  "Lift Available": { src: liftImg, label: "Lift Available" },
};

function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return { count, ref };
}

function StatCard({ value, suffix = "+", label, icon: Icon }: { value: number; suffix?: string; label: string; icon: React.ElementType }) {
  const { count, ref } = useCountUp(value);
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex items-baseline gap-0.5">
        <span ref={ref} className="text-3xl lg:text-4xl font-extrabold text-white tabular-nums">{count}</span>
        <span className="text-2xl font-extrabold text-white/80">{suffix}</span>
      </div>
      <div className="flex items-center gap-1 mt-1 text-white/70 text-xs font-medium">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
    </div>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function getInitials(name: string) {
  const parts = name.replace("Dr. ", "").split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
}

function AppContent() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Sticky Nav */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md py-3"
            : "bg-white/95 backdrop-blur-sm py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            className="flex items-center gap-2 z-50"
          >
            <img
              src={logoImg}
              alt="Q9 Hospital Logo"
              className="h-12 w-auto object-contain"
              data-testid="img-nav-logo"
            />
            <span className="text-sm font-semibold leading-tight text-foreground hidden sm:block border-l-2 border-primary/20 pl-2">
              Multi Specialty
              <br />
              Hospital
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                data-testid={`link-nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:7672021224"
              className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow flex items-center gap-2"
              data-testid="button-nav-call"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 px-4"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-2xl font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:7672021224"
                className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2 mt-4"
              >
                <Phone className="w-5 h-5" />
                Call 76720 21224
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden min-h-screen flex flex-col"
          style={{ background: "linear-gradient(135deg, hsl(214,70%,20%) 0%, hsl(214,70%,32%) 50%, hsl(214,60%,42%) 100%)" }}
        >
          {/* Background grid pattern */}
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
          {/* Radial glow */}
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, hsl(214,80%,65%), transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: "radial-gradient(circle, hsl(0,65%,55%), transparent 70%)" }} />

          {/* Emergency badge - top right corner */}
          <motion.a
            href="tel:7672021224"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute top-24 right-4 md:right-8 z-20 hidden lg:flex flex-col items-center gap-1 bg-accent text-white rounded-2xl px-4 py-3 shadow-2xl hover:bg-red-700 transition-colors cursor-pointer"
            data-testid="badge-emergency"
          >
            <span className="text-xs font-bold tracking-widest uppercase opacity-80">Emergency</span>
            <span className="text-xl font-extrabold leading-none">24/7</span>
            <span className="flex items-center gap-1 text-sm font-bold mt-0.5">
              <Phone className="w-3.5 h-3.5" />
              76720 21224
            </span>
            <span className="text-xs opacity-70">Tap to Call</span>
          </motion.a>

          <div className="container mx-auto px-4 md:px-6 flex-1 flex items-center pt-28 pb-12 lg:pt-32 lg:pb-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

              {/* Left: Text content */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Now Accepting Patients · Anakapalli District, AP
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900, fontSize: "2rem", lineHeight: 1, letterSpacing: "-0.02em" }}>
                    <span style={{ color: "#0B5ED7" }}>Q</span><span style={{ color: "#E53935" }}>9</span>{" "}
                    <span style={{ color: "#444444", fontWeight: 800 }} className="text-[#edc0c0]">HOSPITAL</span>
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-4"
                >
                  Q9 Multi<br />
                  <span className="text-blue-200">Specialty Hospital</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="text-xl md:text-2xl font-medium text-white/80 italic font-serif mb-5"
                >
                  "Your Health, Our Priority"
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="text-base md:text-lg text-white/70 leading-relaxed mb-8 max-w-lg"
                >
                  World-class multi-specialty healthcare with 20+ expert doctors, advanced ICU, OT, and diagnostic facilities — all under one roof in Lankelapalem, Anakapalli.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="flex flex-col sm:flex-row gap-4 mb-10"
                >
                  <a
                    href="tel:7672021224"
                    className="flex items-center justify-center gap-3 bg-white text-primary font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
                    data-testid="button-hero-call"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/917702021224"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
                    data-testid="button-hero-whatsapp"
                  >
                    <FaWhatsapp className="w-6 h-6" />
                    Book on WhatsApp
                  </a>
                </motion.div>

                {/* Trust pills */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-2"
                >
                  {["ICU Available", "24/7 Ambulance", "Operation Theatre", "Laboratory", "Lift Available"].map((tag) => (
                    <span key={tag} className="bg-white/10 border border-white/20 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Right: Hospital image + stat cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10">
                  <img
                    src={hospitalBuildingImg}
                    alt="Q9 Multi Specialty Hospital"
                    className="w-full object-cover"
                    style={{ maxHeight: "480px", objectPosition: "center top" }}
                    data-testid="img-hero-building"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-white text-sm font-medium flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-300 shrink-0" />
                      Sriram Nagar, Opp. GVMC Park, Lankelapalem, Anakapalli
                    </div>
                  </div>
                </div>

                {/* Floating stat badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="absolute -left-6 top-8 bg-white rounded-2xl shadow-2xl px-5 py-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-foreground leading-none">20+</p>
                    <p className="text-xs text-muted-foreground font-medium">Expert Doctors</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="absolute -right-6 top-1/3 bg-white rounded-2xl shadow-2xl px-5 py-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-foreground leading-none">15+</p>
                    <p className="text-xs text-muted-foreground font-medium">Specialties</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute -left-6 bottom-20 bg-white rounded-2xl shadow-2xl px-5 py-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-foreground leading-none">ICU</p>
                    <p className="text-xs text-muted-foreground font-medium">Always Ready</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Animated counter strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className="container mx-auto px-4 md:px-6 py-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-white/10">
                <StatCard value={20} label="Expert Doctors" icon={UserCheck} />
                <StatCard value={15} label="Specialties" icon={Stethoscope} />
                <StatCard value={24} suffix="/7" label="Ambulance" icon={Ambulance} />
                <StatCard value={11} label="Facilities" icon={Building2} />
              </div>
            </div>
          </motion.div>

          {/* Bottom curved divider */}
          <div className="relative z-10 w-full overflow-hidden leading-none">
            <svg className="block w-full h-[50px] md:h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,123.8,188.4,107.5C236.4,93.9,279.79,73.5,321.39,56.44Z" fill="#ffffff" />
            </svg>
          </div>
        </section>

        {/* Specialties marquee strip */}
        <div className="bg-white border-b border-gray-100 overflow-hidden py-4">
          <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap gap-8">
            {[...specialties, ...specialties].map((s, i) => (
              <span key={i} className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground shrink-0 px-4">
                <s.icon className="w-4 h-4 text-primary" />
                {s.name}
                <span className="text-gray-200 ml-4">|</span>
              </span>
            ))}
          </div>
        </div>

        {/* About Section */}
        <section id="about" className="py-20 md:py-32 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <FadeIn>
                  <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                    About <span className="text-primary">Q9</span> Multi
                    Specialty Hospital
                  </h2>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Q9 Multi Specialty Hospital is a premier multi-specialty
                    healthcare facility located in Sriram Nagar, Anakapalli
                    District, Andhra Pradesh. We are committed to delivering
                    exceptional medical care with a focus on patient well-being,
                    utilizing state-of-the-art infrastructure and a team of
                    highly experienced specialists.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="bg-blue-50 border-l-4 border-primary p-6 rounded-r-2xl mb-8">
                    <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-accent" /> Our Mission
                    </h3>
                    <p className="text-muted-foreground italic">
                      "Our mission is to provide world-class healthcare
                      accessible to every patient, combining advanced technology
                      with compassionate care."
                    </p>
                  </div>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <div className="grid sm:grid-cols-3 gap-6">
                    {[
                      { title: "Expert Doctors", icon: UserCheck },
                      { title: "Modern Facilities", icon: Building },
                      { title: "Patient-Centered Care", icon: Heart },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl border border-gray-100"
                      >
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary mb-3">
                          <item.icon className="w-6 h-6" />
                        </div>
                        <h4 className="font-semibold text-sm">{item.title}</h4>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
              <FadeIn delay={0.2} className="relative">
                <div className="rounded-3xl shadow-xl overflow-hidden border border-blue-100">
                  <img
                    src={hospitalBuildingImg}
                    alt="Q9 Multi Specialty Hospital Building"
                    className="w-full h-full object-cover"
                    data-testid="img-about-hospital"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>
              </FadeIn>
            </div>

            {/* Leadership Cards */}
            <div className="mt-16 flex flex-col gap-6">

            {/* Managing Director Card */}
            <FadeIn delay={0.15}>
              <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-8 bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-3xl shadow-lg overflow-hidden">
                {/* Photo */}
                <div className="sm:w-56 shrink-0 flex items-center justify-center bg-gradient-to-b from-primary/10 to-blue-50 p-6 sm:p-0">
                  <div className="w-40 h-40 sm:w-full sm:h-full rounded-2xl sm:rounded-none overflow-hidden shadow-md">
                    <img
                      src={mdImg}
                      alt="Dr. L. S. Naidu – Managing Director"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                {/* Text */}
                <div className="flex-1 flex flex-col justify-center px-6 py-8 text-center sm:text-left">
                  <span className="inline-block text-xs font-bold tracking-widest uppercase text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 self-center sm:self-start">
                    Hospital Leadership
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-foreground mb-1 tracking-tight">
                    Dr. L. S. Naidu
                  </h3>
                  <p className="text-base font-semibold text-primary mb-2">
                    Managing Director
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                    <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="text-sm text-muted-foreground">Q9 Multi Speciality Hospital</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Hospital Manager Card */}
            <FadeIn delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-8 bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-3xl shadow-lg overflow-hidden">
                {/* Photo */}
                <div className="sm:w-56 shrink-0 flex items-center justify-center bg-gradient-to-b from-primary/10 to-blue-50 p-6 sm:p-0">
                  <div className="w-40 h-40 sm:w-full sm:h-full rounded-2xl sm:rounded-none overflow-hidden shadow-md">
                    <img
                      src={managerImg}
                      alt="Mr. S. Mahesh – Hospital Manager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 flex flex-col justify-center px-6 py-8 text-center sm:text-left">
                  <span className="inline-block text-xs font-bold tracking-widest uppercase text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 self-center sm:self-start">
                    Hospital Management
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-foreground mb-1 tracking-tight">
                    Mr. Suggu Mahesh Reddy
                  </h3>
                  <p className="text-base font-semibold text-primary mb-2">
                    Hospital Manager
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                    <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="text-sm text-muted-foreground">Q9 Multi Speciality Hospital</span>
                  </div>
                </div>
              </div>
            </FadeIn>
            </div>{/* end Leadership Cards */}
          </div>
        </section>

        {/* Doctors Section */}
        <section
          id="doctors"
          className="py-20 md:py-32 bg-gray-50 border-t border-gray-100"
        >
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
                Medical Experts
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Our Specialist Doctors
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Meet our dedicated team of experienced medical professionals
                committed to your health.
              </p>
            </FadeIn>

            <FadeIn className="mb-12">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <img
                  src={doctorsBannerImg}
                  alt="Q9 Hospital Specialist Doctors Team"
                  className="w-full object-cover"
                  data-testid="img-doctors-banner"
                />
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {doctors.map((doctor, index) => (
                <FadeIn key={index} delay={index * 0.05}>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex items-start gap-4 h-full">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-primary font-bold text-lg shrink-0 border border-primary/10 group-hover:scale-105 transition-transform">
                      {getInitials(doctor.name)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {doctor.name}
                      </h3>
                      <p className="text-sm font-medium text-accent mb-3">
                        {doctor.specialty}
                      </p>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-50 text-xs font-medium text-muted-foreground border border-gray-100">
                        <Clock className="w-3.5 h-3.5" />
                        {doctor.timing}
                      </div>
                      {doctor.days && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-xs font-medium text-primary border border-blue-100 mt-2">
                          <CalendarDays className="w-3.5 h-3.5" />
                          <span className="text-muted-foreground font-normal">Consultation Days:</span>&nbsp;{doctor.days}
                        </div>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
                Comprehensive Care
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Our Specialties & Services
              </h2>
            </FadeIn>

            <div className="mb-20">
              <FadeIn>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 border-b pb-4">
                  <Activity className="text-primary" /> Medical Specialties
                </h3>
              </FadeIn>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {specialties.map((spec, index) => (
                  <FadeIn key={index} delay={index * 0.05}>
                    <div className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-blue-50/50 hover:border-primary/20 transition-colors group">
                      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <spec.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-sm md:text-base text-foreground">
                        {spec.name}
                      </span>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            <div>
              <FadeIn>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 border-b pb-4">
                  <Building2 className="text-primary" /> Facilities & Services
                </h3>
              </FadeIn>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {facilities.map((fac, index) => {
                  const photo = facilityPhotos[fac.name];
                  return (
                    <FadeIn key={index} delay={index * 0.05}>
                      {photo ? (
                        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                          <div className="h-32 overflow-hidden">
                            <img
                              src={photo.src}
                              alt={`Q9 Hospital ${fac.name}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              data-testid={`img-facility-${fac.name.toLowerCase().replace(/\s+/g, "-")}`}
                            />
                          </div>
                          <div className="p-3 text-center">
                            <h4 className="font-semibold text-sm text-foreground">
                              {fac.name}
                            </h4>
                            {photo.label !== fac.name && (
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {photo.label}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white border border-gray-100 p-5 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow group">
                          <div className="mx-auto w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                            <fac.icon className="w-6 h-6" />
                          </div>
                          <h4 className="font-semibold text-sm text-foreground">
                            {fac.name}
                          </h4>
                        </div>
                      )}
                    </FadeIn>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 md:py-32 bg-gray-50 border-t border-gray-100"
        >
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Contact Us
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                We're here for you 24/7. Reach out to us for emergencies,
                appointments, or inquiries.
              </p>
            </FadeIn>

            <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
              <div className="lg:col-span-2 flex flex-col gap-8">
                <FadeIn>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">
                        Hospital Location
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Q9 Multi Specialty Hospital,
                        <br />
                        Sriram Nagar, Opp. GVMC Park,
                        <br />
                        Lankelapalem, Anakapalli District,
                        <br />
                        Andhra Pradesh, India
                      </p>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.1}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <PhoneCall className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">
                        Contact Numbers
                      </h4>
                      <div className="flex flex-col gap-2">
                        <a
                          href="tel:7672021224"
                          className="text-xl font-bold text-primary hover:text-accent transition-colors flex items-center gap-2 group"
                        >
                          76720 21224
                          <ArrowUpRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        </a>
                        <a
                          href="tel:7702021224"
                          className="text-xl font-bold text-primary hover:text-accent transition-colors flex items-center gap-2 group"
                        >
                          77020 21224
                          <ArrowUpRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                        </a>
                      </div>
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Working Hours</h4>
                      <p className="text-muted-foreground">
                        Emergency & Ambulance:{" "}
                        <strong className="text-foreground">24/7</strong>
                      </p>
                      <p className="text-muted-foreground mt-1">
                        OPD: As per doctor timings
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>

              <div className="lg:col-span-3 h-full min-h-[400px]">
                <FadeIn delay={0.3} className="h-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30464.54!2d83.0!3d17.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b0b5e4f5b5d%3A0x1!2sLankelapalem%2C+Andhra+Pradesh!5e0!3m2!1sen!2sin!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: "400px" }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-2xl bg-gray-100"
                    title="Q9 Hospital Location Map"
                  ></iframe>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t-4 border-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={logoImg}
                  alt="Q9 Hospital Logo"
                  className="h-14 w-auto object-contain brightness-0 invert"
                  data-testid="img-footer-logo"
                />
                <span className="text-sm font-semibold leading-tight text-white/90 border-l-2 border-white/20 pl-2">
                  Multi Specialty
                  <br />
                  Hospital
                </span>
              </div>
              <p className="text-white/60 mb-6 max-w-sm italic font-serif">
                "Your Health, Our Priority"
              </p>
              <p className="text-white/70 max-w-md leading-relaxed text-sm">
                Providing comprehensive healthcare with advanced facilities and
                compassionate experts in Anakapalli District.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm text-white/70">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className="hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 shrink-0 text-white/50" />
                  <span>
                    Sriram Nagar, Opp. GVMC Park, Lankelapalem, Anakapalli Dist,
                    AP
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 shrink-0 text-white/50" />
                  <div className="flex flex-col gap-1">
                    <a
                      href="tel:7672021224"
                      className="hover:text-white transition-colors"
                    >
                      76720 21224
                    </a>
                    <a
                      href="tel:7702021224"
                      className="hover:text-white transition-colors"
                    >
                      77020 21224
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center text-white/50 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>
              © {new Date().getFullYear()} Q9 Multi Specialty Hospital. All
              rights reserved.
            </p>
            <p>Designed with care for patient care.</p>
          </div>
        </div>
      </footer>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a
          href="tel:7672021224"
          className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group"
          aria-label="Call Hospital"
          data-testid="fab-call"
        >
          <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call Emergency
          </span>
          <Phone className="w-6 h-6" />1
        </a>
        <a
          href="https://wa.me/917702021224"
          target="_blank"
          rel="norenoopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group"
          aria-label="WhatsApp Hospital"
          data-testid="fab-whatsapp"
        >
          <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            WhatsApp Us
          </span>
          <FaWhatsapp className="w-7 h-7" />
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={AppContent} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
