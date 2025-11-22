import React from "react";
import { ChevronRight, Search, Home, RefreshCw } from "lucide-react";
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
        "px-4.5 md:px-5 py-1.5 md:py-2 lg:px-6 lg:py-3 text-[13px] md:text-[15px] lg:text-base 2xl:text-lg font-medium rounded-full flex items-center justify-center gap-[6px] md:gap-2 lg:gap-3 text-white bg-white/10 cursor-pointer hover:bg-[var(--brand-primary)] transition",
        className
      )}
    >
      {children}
      <ChevronRight
        className="w-[17px] md:w-[20px] lg:w-[22px] 2xl:w-[25px]"
        strokeWidth={1.5}
        color="#fff"
      />
    </button>
  );
}

export function SearchIconBtn({ onClick, className }: BaseBtnProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-3.5 sm:px-4 lg:px-5 py-2 md:py-3 h-full rounded-full bg-[var(--brand-primary)] flex items-center justify-center cursor-pointer absolute right-0",
        className
      )}
    >
      <Search
        strokeWidth={2}
        color="#fff"
        className="w-[22px] h-[22px] lg:w-[24px] lg:h-[24px]"
      />
    </button>
  );
}

export function ToggleBtn({ children, isActive, onClick }: ToggleBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`relative z-10 px-3.5 lg:px-4 py-1.5 lg:py-2 text-[13px] lg:text-[14px] 2xl:text-base font-base transition cursor-pointer ${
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

export function HomeBtn({ children, onClick, className }: BaseBtnProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-4.5 md:px-5 py-2 md:py-3 lg:px-7 lg:py-3.5 text-[13px] md:text-[14px] lg:text-[15px] 2xl:text-base font-medium rounded-full flex items-center justify-center gap-[3px] md:gap-[4px] lg:gap-1.5 text-zinc-900 hover:text-white bg-white cursor-pointer hover:bg-[var(--brand-primary)] transition",
        className
      )}
    >
      <Home
        size={18}
        className="w-[14px] md:w-[15px] lg:w-[16px] 2xl:w-[18px]"
        strokeWidth={2}
      />
      {children}
    </button>
  );
}

export function ResetBtn({ children, onClick, className }: BaseBtnProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-4.5 md:px-5 py-2 md:py-2.5 lg:px-7 lg:py-3 text-[13px] md:text-[14px] lg:text-[15px] 2xl:text-base font-medium rounded-full flex items-center justify-center gap-[4px] md:gap-[6px] lg:gap-2 text-zinc-900 hover:text-white bg-white cursor-pointer hover:bg-[var(--brand-primary)] transition",
        className
      )}
    >
      <RefreshCw
        size={18}
        className="w-[14px] md:w-[15px] lg:w-[16px] 2xl:w-[18px]"
        strokeWidth={2}
      />
      {children}
    </button>
  );
}
