import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Briefcase, Code2 } from "lucide-react";

const TimelineItem = ({ title, date, company, description }: any) => (
  <div className="relative pl-8 pb-12 last:pb-0 group">
    {/* The Vertical Line */}
    <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-white/5 group-last:bottom-8" />

    {/* The Glowing Dot */}
    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#1e1e22] border-2 border-white/10 flex items-center justify-center z-10">
      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
    </div>

    <div>
      <h3 className="text-lg font-bold text-white leading-snug">{title}</h3>
      <span className="text-primary text-xs font-mono font-bold uppercase tracking-wider block mt-1">
        {company} — {date}
      </span>
      <p className="mt-3 text-text-muted text-sm leading-relaxed max-w-2xl">
        {description}
      </p>
    </div>
  </div>
);

const SkillBar = ({
  skill,
  percentage,
}: {
  skill: string;
  percentage: number;
}) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-text-light">{skill}</span>
      <span className="text-sm text-text-muted">{percentage}%</span>
    </div>
    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-primary to-secondary"
      />
    </div>
  </div>
);

const ResumeSection = () => {
  return (
    <div className="space-y-16">
      {/* Experience & Education Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-white/5 rounded-2xl text-primary border border-white/10">
              <BookOpen size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">Education</h2>
          </div>
          <div className="ml-2">
            <TimelineItem
              title="Software Engineering"
              company="University of Lagos"
              date="2018 — 2023"
              description="Focused on distributed systems and advanced algorithmic complexity."
            />
            <TimelineItem
              title="High School Diploma"
              company="Tech Academy"
              date="2012 — 2018"
              description="Developed foundational programming skills and a passion for technology."
            />
          </div>
        </div>

        {/* Experience Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-white/5 rounded-2xl text-primary border border-white/10">
              <Briefcase size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white">Experience</h2>
          </div>
          <div className="ml-2">
            <TimelineItem
              title="Frontend Developer"
              company="InnovateTech Solutions"
              date="2024 — Present"
              description="Developing and maintaining responsive web applications, focusing on performance and user experience."
            />
            <TimelineItem
              title="Junior Frontend Developer"
              company="Global Dynamics Inc."
              date="2021 — 2023"
              description="Built interactive components and improved frontend architecture, boosting page load times by 35%."
            />
          </div>
        </div>
      </div>

      {/* --- My Skills Section (FIXED: No empty bar) --- */}
      <div>
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-white/5 rounded-2xl text-primary border border-white/10">
            <Code2 size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white">My Skills</h2>
        </div>

        {/* The Skill Grid - Replacing the empty box from your screenshot */}
        <div className="bg-white/5 p-8 lg:p-10 rounded-[2.5rem] border border-white/10 shadow-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            <SkillBar skill="React / Next.js" percentage={95} />
            <SkillBar skill="TypeScript" percentage={90} />
            <SkillBar skill="Tailwind CSS" percentage={95} />
            <SkillBar skill="JavaScript" percentage={92} />
            <SkillBar skill="HTML & CSS" percentage={98} />
            <SkillBar skill="Framer Motion" percentage={85} />
          </div>

          {/* Tech Tags */}
          <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-2">
            {[
              "Git",
              "Responsive Design",
              "Web APIs",
              "Redux",
              "Figma",
              "Chrome DevTools",
            ].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 bg-white/5 rounded-lg text-[11px] text-text-muted border border-white/5"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeSection;
