import React from "react";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean; // If true, applies a more pronounced gradient border
  hoverEffect?: boolean; // If true, applies animated border on hover
}

const MagicCard: React.FC<MagicCardProps> = ({
  children,
  className,
  gradient = false,
  hoverEffect = false,
}) => {
  const baseClasses =
    "bg-glass backdrop-blur-xl rounded-3xl p-8 lg:p-10 shadow-2xl transition-all duration-300 relative overflow-hidden";

  const conditionalClasses = twMerge(
    baseClasses,
    gradient ? "card-border-gradient" : "border border-white/10", // Default subtle border
    hoverEffect && "group" // Add group class for hover effects
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={twMerge(conditionalClasses, className)}
    >
      {hoverEffect && (
        <span className="absolute inset-0 z-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none blur-lg"></span>
      )}
      <div className="relative z-10">
        {" "}
        {/* Ensure content is above hover glow */}
        {children}
      </div>
    </motion.div>
  );
};

export default MagicCard;
