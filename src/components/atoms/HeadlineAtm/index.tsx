import React from "react";
import clsx from "clsx";

interface HeadlineProps {
  children: React.ReactNode;
  className?: string;
}

export function HeadlineH1Atm({ children, className }: HeadlineProps) {
  return (
    <h1
      className={clsx(
        "text-[25px] md:text-3xl/tight lg:text-4xl/tight 2xl:text-5xl/tight font-bold break-keep",
        className
      )}
    >
      {children}
    </h1>
  );
}

export function HeadlineH2Atm({ children, className }: HeadlineProps) {
  return (
    <h2
      className={clsx(
        "text-[18px] md:text-[22px] lg:text-[26px]/tight 2xl:text-3xl/tight font-bold break-keep",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function HeadlineH3Atm({ children, className }: HeadlineProps) {
  return (
    <h3
      className={clsx(
        "lg:text-lg 2xl:text-xl font-semibold break-keep",
        className
      )}
    >
      {children}
    </h3>
  );
}
