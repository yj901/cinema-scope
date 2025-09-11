import React from "react";
import clsx from "clsx";

interface HeadlineProps {
  children: React.ReactNode;
  className?: string;
}

export function HeadlineH1Atm({ children, className }: HeadlineProps) {
  return (
    <h1 className={clsx("text-5xl font-bold break-keep", className)}>
      {children}
    </h1>
  );
}

export function HeadlineH2Atm({ children, className }: HeadlineProps) {
  return (
    <h2 className={clsx("text-3xl font-bold break-keep", className)}>
      {children}
    </h2>
  );
}

export function HeadlineH3Atm({ children, className }: HeadlineProps) {
  return (
    <h3 className={clsx("text-xl font-semibold break-keep", className)}>
      {children}
    </h3>
  );
}
