import React from "react";
import clsx from "clsx";

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export function TextBodyAtm({ children, className }: TextProps) {
  return <p className={clsx("text-lg break-keep", className)}>{children}</p>;
}

export function TextLabelAtm({ children, className }: TextProps) {
  return <p className={clsx("text-sm break-keep", className)}>{children}</p>;
}

export function TextCaptionAtm({ children, className }: TextProps) {
  return (
    <p className={clsx("text-sm opacity-50 break-keep", className)}>
      {children}
    </p>
  );
}
