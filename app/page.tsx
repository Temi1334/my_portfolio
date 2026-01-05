"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Briefcase,
  FileText,
  Mail,
  Github,
  Linkedin,
  Twitter,
  MapPin,
  Smartphone,
  Send,
  ExternalLink,
  X,
} from "lucide-react";

// Component Imports - Ensure these paths match your folder structure
import AboutSection from "./components/sections/AboutSection";
import ResumeSection from "./components/sections/ResumeSection";
import ProjectGrid from "./components/sections/ProjectGrid";
import NavPill from "./components/ui/NavPill";
import { FloatingDock } from "./components/ui/FloatingDock";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("about");
  const [showContent, setShowContent] = useState(false); // For mobile: show profile card or content
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    if (isMobile) {
      setShowContent(true); // Show content card on mobile when nav is clicked
    }
  };

  return (
    <main className="min-h-screen min-h-[100dvh] bg-dark flex items-center justify-center p-4 lg:p-8 relative overflow-hidden pb-24 lg:pb-8">
      {/* --- BACKGROUND DECORATION --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"></div>
      </div>

      {/* --- MAIN LAYOUT CONTAINER --- */}
      <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-col lg:flex-row gap-6 lg:h-[85vh]">
        {/* --- LEFT SIDEBAR (vCard Style) - Show first on mobile, hide when content is shown --- */}
        <AnimatePresence mode="wait">
          {(!showContent || !isMobile) && (
            <motion.aside
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full lg:w-72 shrink-0 bg-glass backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center shadow-2xl"
            >
              <div className="relative mb-6">
                <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl relative z-10">
                  <img
                    src="/profile.jpg" // Ensure this image is in your /public folder
                    alt="Oluwadamilola Malomo"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Animated Status Bubble */}
                <div className="absolute bottom-2 right-4 z-20 flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-4 border-[#121216]"></span>
                </div>
              </div>

              <h1 className="text-xl font-bold text-white text-center tracking-tight leading-tight">
                Oluwadamilola Malomo
              </h1>
              <div className="mt-4 px-3 py-1 bg-white/5 rounded-lg text-[10px] font-bold text-primary border border-primary/20 uppercase tracking-widest">
                Frontend Engineer
              </div>

              <div className="w-full h-px bg-white/10 my-8"></div>

              {/* Contact Details */}
              <div className="w-full space-y-4 flex-1">
                <ContactItem
                  icon={<Mail size={16} />}
                  label="Email"
                  value="malomodamilola4@gmail.com"
                />
                <ContactItem
                  icon={<Smartphone size={16} />}
                  label="Phone"
                  value="09014262084"
                />
                <ContactItem
                  icon={<MapPin size={16} />}
                  label="Timezone"
                  value="GMT+1 (WAT)"
                />
              </div>

              {/* Social Icons */}
              <div className="mt-8 flex gap-3">
                <SocialBtn
                  icon={<Github size={18} />}
                  href="https://github.com/oluwadammy"
                />
                <SocialBtn
                  icon={<Linkedin size={18} />}
                  href="https://www.linkedin.com/in/damilola-malomo-3877722bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                />
                <SocialBtn
                  icon={<Twitter size={18} />}
                  href="https://github.com/Temi1334"
                />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* --- RIGHT CONTENT AREA - Show on mobile when nav is clicked --- */}
        <AnimatePresence mode="wait">
          {(showContent || !isMobile) && (
            <motion.div
              key="content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 min-w-0 relative"
            >
              <div className="h-full bg-glass backdrop-blur-xl border border-white/10 rounded-[2.5rem] flex flex-col overflow-hidden relative shadow-2xl">
                {/* NOTCHED NAVBAR (Desktop Only) */}
                <nav className="absolute top-0 right-0 z-50 bg-[#1e1e22] border-l border-b border-white/10 rounded-bl-[1.5rem] px-8 py-4 hidden lg:flex items-center gap-8">
                  <NavBtn
                    id="about"
                    label="About"
                    active={activeTab}
                    setter={setActiveTab}
                  />
                  <NavBtn
                    id="resume"
                    label="Resume"
                    active={activeTab}
                    setter={setActiveTab}
                  />
                  <NavBtn
                    id="projects"
                    label="Portfolio"
                    active={activeTab}
                    setter={setActiveTab}
                  />
                  <NavBtn
                    id="contact"
                    label="Contact"
                    active={activeTab}
                    setter={setActiveTab}
                  />
                </nav>

                {/* SCROLLABLE CONTENT AREA */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 lg:p-12 lg:pt-20">
                  {/* Back button for mobile */}
                  <button
                    onClick={() => setShowContent(false)}
                    className="lg:hidden mb-4 flex items-center gap-2 text-text-muted hover:text-primary transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 12L6 8L10 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Back to Profile
                  </button>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      {activeTab === "about" && <AboutSection />}
                      {activeTab === "resume" && <ResumeSection />}
                      {activeTab === "projects" && <ProjectGrid />}
                      {activeTab === "contact" && <ContactForm />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FLOATING DOCK - Always visible on mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 lg:hidden w-full max-w-fit"
      >
        <FloatingDock
          items={[
            {
              id: "about",
              title: "About",
              icon: <User size={20} />,
              onClick: () => handleNavClick("about"),
            },
            {
              id: "resume",
              title: "Resume",
              icon: <FileText size={20} />,
              onClick: () => handleNavClick("resume"),
            },
            {
              id: "projects",
              title: "Work",
              icon: <Briefcase size={20} />,
              onClick: () => handleNavClick("projects"),
            },
            {
              id: "contact",
              title: "Contact",
              icon: <Mail size={20} />,
              onClick: () => handleNavClick("contact"),
            },
          ]}
          mobileClassName=""
          activeTab={activeTab}
        />
      </motion.div>
    </main>
  );
}

// --- SUB-COMPONENTS ---

/**
 * Notched Navigation Button for Desktop
 */
function NavBtn({ id, label, active, setter }: any) {
  const isActive = active === id;
  return (
    <button
      onClick={() => setter(id)}
      className={`text-sm font-semibold transition-all duration-300 relative py-1 ${
        isActive ? "text-primary" : "text-text-muted hover:text-white"
      }`}
    >
      {label}
      {isActive && (
        <motion.div
          layoutId="navUnderline"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
        />
      )}
    </button>
  );
}

/**
 * Contact Detail Item with Label and Icon
 */
function ContactItem({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className="p-3 bg-white/5 rounded-2xl text-text-muted group-hover:text-primary group-hover:bg-primary/10 transition-all duration-300 border border-white/5 shadow-inner">
        {icon}
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] uppercase text-text-muted tracking-widest">
          {label}
        </span>
        <span className="text-sm text-text-light font-medium truncate max-w-[160px]">
          {value}
        </span>
      </div>
    </div>
  );
}

/**
 * Social Media Icon Button
 */
function SocialBtn({ icon, href }: { icon: any; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <button className="p-3 bg-white/5 rounded-2xl text-text-muted hover:text-white hover:bg-primary/20 hover:-translate-y-1 transition-all duration-300 border border-white/5">
        {icon}
      </button>
    </a>
  );
}

/**
 * Modern Contact Form Section
 */
/**
 * Modern Contact Form Section with EmailJS
 */
function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear status when user starts typing
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    // Get current date and time for the email template
    const now = new Date();
    const formattedTime = now.toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    try {
      // Import emailjs dynamically
      const emailjs = (await import("@emailjs/browser")).default;

      const result = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: formattedTime,
          reply_to: formData.email, // Allows you to reply directly
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      if (result.text === "OK") {
        setSubmitStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        // Reset form
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus({
        type: "error",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-3xl font-bold text-white mb-8">
        Got a Project in Mind? <span className="text-primary">Let's Talk</span>
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            disabled={isSubmitting}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            disabled={isSubmitting}
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project..."
          rows={5}
          required
          disabled={isSubmitting}
          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed resize-none"
        ></textarea>

        {/* Status Message */}
        {submitStatus.type && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-2xl border ${
              submitStatus.type === "success"
                ? "bg-green-500/10 border-green-500/50 text-green-400"
                : "bg-red-500/10 border-red-500/50 text-red-400"
            }`}
          >
            <p className="text-sm font-medium">{submitStatus.message}</p>
          </motion.div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="group relative w-full overflow-hidden bg-white text-dark font-bold py-4 rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-dark border-t-transparent rounded-full"
                />
                Sending...
              </>
            ) : (
              <>
                Send Message <Send size={18} />
              </>
            )}
          </span>
        </button>
      </form>
    </div>
  );
}
