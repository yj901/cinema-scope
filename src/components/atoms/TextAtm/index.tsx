import React from "react";

export function TextBodyAtm({ children }: { children: React.ReactNode }) {
  return <p className="text-lg">{children}</p>;
}

export function TextLabelAtm({ children }: { children: React.ReactNode }) {
  return <p className="text-sm">{children}</p>;
}

export function TextCaptionAtm({ children }: { children: React.ReactNode }) {
  return <p className="text-sm opacity-50">{children}</p>;
}
