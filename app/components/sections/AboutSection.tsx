import React from "react";
import { motion } from "framer-motion";
import { Code, Smartphone, Database, Zap } from "lucide-react";

const ServiceCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
}> = ({ title, desc, icon }) => (
  <motion.div
    className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-all duration-300 flex gap-4 items-start shadow-inner shadow-white/5"
    whileHover={{
      translateY: -5,
      boxShadow: "0 10px 30px rgba(0, 234, 255, 0.15)",
    }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <div className="mt-1 p-2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg text-primary shadow-lg">
      {icon}
    </div>
    <div>
      <h4 className="text-white font-bold text-lg mb-1">{title}</h4>
      <p className="text-text-muted text-sm leading-snug">{desc}</p>
    </div>
  </motion.div>
);

const AboutSection: React.FC = () => (
  <div className="space-y-8">
    <h2 className="text-3xl font-bold text-white relative inline-block mb-8">
      About Me
      <div className="absolute -bottom-2 left-0 w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
    </h2>
    <motion.p
      className="text-text-light leading-relaxed text-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
    >
      Hey! I'm{" "}
      <span className="text-primary font-semibold">Oluwadamilola Malomo</span>,
      a frontend developer who loves crafting beautiful, responsive, and
      user-friendly web applications. I'm passionate about turning designs into
      engaging experiences and writing clean code that matters.
    </motion.p>
    <motion.p
      className="text-text-muted leading-relaxed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      Over the past few years, I've focused on building high-quality frontend
      experiences with React, Next.js, and modern web technologies. I care
      deeply about performance, accessibility, and creating interfaces that
      users actually enjoy using. My goal is to bridge the gap between design
      and functionality.
    </motion.p>

    <h3 className="text-2xl font-bold text-white mt-12 mb-6">What I Do Best</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ServiceCard
        title="React & Next.js"
        desc="Building fast, modern web applications with a focus on user experience and clean code."
        icon={<Code size={28} />}
      />
      <ServiceCard
        title="Responsive Design"
        desc="Creating beautiful interfaces that look great on every device and screen size."
        icon={<Smartphone size={28} />}
      />
      <ServiceCard
        title="UI/UX Implementation"
        desc="Translating designs into pixel-perfect, interactive experiences that feel natural."
        icon={<Database size={28} />}
      />
      <ServiceCard
        title="Web Performance"
        desc="Optimizing applications for speed, efficiency, and the best possible user experience."
        icon={<Zap size={28} />}
      />
    </div>
  </div>
);

export default AboutSection;
