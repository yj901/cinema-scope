import React from "react";
import { ChevronRight, Search } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface BaseBtnProps {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

interface ToggleBtnProps extends BaseBtnProps {
  isActive?: boolean;
}

export function ViewMoreBtn({ children, onClick, className }: BaseBtnProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-6 py-3 text-lg font-medium rounded-full flex items-center justify-center gap-3 text-white bg-white/10 cursor-pointer hover:bg-[var(--brand-primary)] transition",
        className
      )}
    >
      {children}
      <ChevronRight size={18} strokeWidth={1.5} color="#fff" />
    </button>
  );
}

export function SearchIconBtn({ onClick, className }: BaseBtnProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-5 py-3 h-full rounded-full bg-[var(--brand-primary)] flex items-center justify-center  cursor-pointer absolute right-0",
        className
      )}
    >
      <Search size={24} strokeWidth={2} color="#fff" />
    </button>
  );
}

export function ToggleBtn({ children, isActive, onClick }: ToggleBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`relative z-10 px-4 py-2 text-base font-base transition cursor-pointer ${
        isActive ? "text-white font-bold" : "text-[#aaa]"
      }`}
    >
      {children}
      {isActive && (
        <motion.span
          layoutId="toggleBackground"
          className="absolute inset-0 rounded-full w-full h-full bg-[var(--brand-primary)] -z-10"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </button>
  );
}
