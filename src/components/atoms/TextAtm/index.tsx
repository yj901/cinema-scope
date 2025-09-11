import React from "react";
import clsx from "clsx";

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export function TextBodyAtm({ children, className }: TextProps) {
  return (
    <p
      className={clsx(
        "text-[13.5px] md:text-[15px] lg:text-base/relaxed 2xl:text-lg/relaxed break-keep",
        className
      )}
    >
      {children}
    </p>
  );
}

export function TextLabelAtm({ children, className }: TextProps) {
  return (
    <p
      className={clsx(
        "text-[12px] lg:text-[13px] 2xl:text-sm break-keep",
        className
      )}
    >
      {children}
    </p>
  );
}

export function TextCaptionAtm({ children, className }: TextProps) {
  return (
    <p
      className={clsx(
        "text-[11px] lg:text-[13px] 2xl:text-sm opacity-50 break-keep",
        className
      )}
    >
      {children}
    </p>
  );
}
