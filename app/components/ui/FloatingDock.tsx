"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
  activeTab,
}: {
  items: { title: string; icon: React.ReactNode; href?: string; onClick?: () => void; id?: string }[];
  desktopClassName?: string;
  mobileClassName?: string;
  activeTab?: string;
}) => {
  return (
    <>
      <div className={cn("pointer-events-none fixed inset-x-0 z-50 mx-auto hidden md:flex", desktopClassName)}>
        <Dock items={items} activeTab={activeTab} />
      </div>
      <div className={cn("pointer-events-none flex md:hidden", mobileClassName)}>
        <Dock items={items} activeTab={activeTab} />
      </div>
    </>
  );
};

function Dock({ items, activeTab }: { items: { title: string; icon: React.ReactNode; href?: string; onClick?: () => void; id?: string }[]; activeTab?: string }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
      }}
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="mx-auto pointer-events-auto flex h-20 items-center gap-4 rounded-2xl bg-glass backdrop-blur-xl border border-white/10 px-4 py-3 shadow-2xl"
    >
      {items.map((item, idx) => (
        <IconContainer key={item.title} mouseX={mouseX} {...item} isActive={activeTab === item.id} />
      ))}
    </motion.div>
  );
}

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  onClick,
  isActive,
}: {
  mouseX: any;
  title: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
  isActive?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };

    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const [hovered, setHovered] = React.useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div ref={ref} className="relative flex flex-col items-center justify-center gap-1">
      <motion.div
        style={{
          width,
          height,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleClick}
        className={cn(
          "relative flex cursor-pointer items-center justify-center rounded-full border transition-colors",
          isActive
            ? "bg-primary/20 border-primary/50 text-primary"
            : "bg-white/5 border-white/10 hover:bg-primary/20 hover:border-primary/50"
        )}
      >
        <div className={cn(
          "flex items-center justify-center transition-colors",
          isActive ? "text-primary" : "text-white/70 hover:text-primary"
        )}>
          {icon}
        </div>
      </motion.div>
      {(hovered || isActive) && (
        <motion.span
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className="text-[10px] text-white/70 whitespace-nowrap"
        >
          {title}
        </motion.span>
      )}
    </div>
  );
}

