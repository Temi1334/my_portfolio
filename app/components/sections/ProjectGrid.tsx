"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Eye, X } from "lucide-react";

const projects = [
  {
    title: "Xixapay",
    category: "Fintech Landing Page",
    image: "/xixapay.png",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    link: "https://xixapay.com",
    type: "website",
  },
  {
    title: "TM Subs",
    category: "Utility & VTU Platform",
    image: "/tmsubs.png",
    tags: ["React", "Laravel", "PostgreSQL"],
    link: "https://tmsubs.com.ng",
    type: "website",
  },
  {
    title: "Avrilwise",
    category: "Utility & VTU Platform",
    image: "/avrilwise.png",
    tags: ["Next Js", "mySQL", "Laravel"],
    link: "https://avrilwise.com",
    type: "website",
  },
  {
    title: "mySubWallet",
    category: "Digital Wallet App",
    image: "/mysubwallet.png",
    tags: ["Flutter", "Firebase", "Node.js"],
    link: "https://mysubwallet.ng",
    type: "website",
  },
  {
    title: "TM Subs Dashboard",
    category: "Digital Wallet App",
    image: "/dashboard.png",
    tags: ["React Js", "MUI", "Tailwind CSS"],
    link: "https://app.tmsubs.com.ng",
    type: "website",
  },

  {
    title: "Telipress",
    category: "Utility & VTU Platform",
    image: "/telipress.png",
    tags: ["Flutter", "Firebase"],
    link: "",
    type: "app",
  },
  {
    title: "Avrilwise",
    category: "Utility & VTU Platform",
    image: "/avrilwiseapp.jpg",
    tags: ["Flutter", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.avrilwise_adex&pcampaignid=web_share",
    type: "app",
  },
  {
    title: "Dantopp",
    category: "Utility & VTU Platform",
    image: "/dantopup.jpg",
    tags: ["Flutter", "Firebase"],
    link: "",
    type: "app",
  },
  {
    title: "Apex5gTech",
    category: "Utility & VTU Platform",
    image: "/apex.jpg",
    tags: ["Flutter", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.apex5gtech&pcampaignid=web_share",
    type: "app",
  },
];

const ProjectCard = ({
  project,
  index,
  onImageClick,
}: {
  project: any;
  index: number;
  onImageClick: (image: string, title: string, type: string) => void;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group relative"
  >
    {/* project-card-container triggers the animated border in your globals.css */}
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card-container bg-[#1e1e22] rounded-[2rem] overflow-hidden border border-white/10 transition-all duration-500 block cursor-pointer hover:border-primary/50"
    >
      {/* Dynamic aspect ratio based on project type */}
      <div
        className={`relative overflow-hidden border-b border-white/5 ${
          project.type === "app"
            ? "aspect-[9/16] max-w-xs mx-auto"
            : "aspect-video"
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full transition-transform duration-700 group-hover:scale-110 ${
            project.type === "app"
              ? "object-contain"
              : "object-cover object-top"
          }`}
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onImageClick(project.image, project.title, project.type);
            }}
            className="p-4 bg-primary rounded-full text-dark scale-50 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_20px_rgba(0,234,255,0.4)] hover:scale-110 cursor-pointer"
          >
            <Eye size={24} />
          </button>
        </div>
      </div>

      {/* Project Info Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors truncate">
              {project.title}
            </h3>
            <p className="text-text-muted text-xs mt-1 font-medium tracking-wide">
              {project.category}
            </p>
          </div>

          {/* View Project Action */}
          <div className="shrink-0 flex items-center gap-2 text-primary text-sm font-bold group-hover:text-white transition-colors group/btn ml-4">
            View Project
            <ExternalLink
              size={14}
              className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
            />
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {project.tags?.map((tag: string, tagIndex: number) => (
            <span
              key={tagIndex}
              className="px-3 py-1 text-xs font-medium bg-white/5 text-white/70 rounded-full border border-white/10 hover:border-primary/50 hover:text-primary transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  </motion.div>
);

const ProjectGrid = () => {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    title: string;
    type: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<"website" | "app">("website");

  const handleImageClick = (image: string, title: string, type: string) => {
    setSelectedImage({ src: image, title, type });
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const filteredProjects = projects.filter(
    (project) => project.type === activeTab
  );

  return (
    <>
      <div className="space-y-10 pb-12">
        {/* Header Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            My Creative <span className="text-primary">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </div>

        {/* Fancy Tab Navigation */}
        <div className="flex items-center gap-2 p-1.5 bg-[#1e1e22] rounded-full border border-white/10 w-fit">
          <button
            onClick={() => setActiveTab("website")}
            className="relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 z-10"
          >
            <span
              className={`relative z-10 transition-colors duration-300 ${
                activeTab === "website"
                  ? "text-dark"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Website
            </span>
            {activeTab === "website" && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary rounded-full shadow-[0_0_20px_rgba(0,234,255,0.4)]"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab("app")}
            className="relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 z-10"
          >
            <span
              className={`relative z-10 transition-colors duration-300 ${
                activeTab === "app"
                  ? "text-dark"
                  : "text-white/60 hover:text-white"
              }`}
            >
              App
            </span>
            {activeTab === "app" && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary rounded-full shadow-[0_0_20px_rgba(0,234,255,0.4)]"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        </div>

        {/* The Responsive Grid with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onImageClick={handleImageClick}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={closeModal}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors backdrop-blur-sm z-10"
            >
              <X size={24} />
            </button>

            {/* Animated Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative flex items-center justify-center ${
                selectedImage.type === "app"
                  ? "max-w-sm w-full"
                  : "max-w-7xl max-h-[90vh] w-full"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className={`rounded-lg shadow-2xl ${
                  selectedImage.type === "app"
                    ? "h-[90vh] w-auto object-contain"
                    : "w-full h-full object-contain"
                }`}
              />
              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-white text-center">
                <p className="text-lg font-semibold">{selectedImage.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectGrid;
