import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface NavPillProps {
  id: string;
  label: string;
  icon: LucideIcon;
  activeTab: string;
  onClick: (id: string) => void;
}

const NavPill: React.FC<NavPillProps> = ({
  id,
  label,
  icon: Icon,
  activeTab,
  onClick,
}) => {
  const isActive = activeTab === id;
  return (
    <motion.button
      key={id}
      onClick={() => onClick(id)}
      className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
        isActive
          ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20"
          : "text-text-muted hover:text-text-light hover:bg-white/5"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Icon size={18} />
      <span className="font-medium text-sm lg:text-base">{label}</span>
      {isActive && (
        <motion.div
          layoutId="activeNavPill"
          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-secondary"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
    </motion.button>
  );
};

export default NavPill;
