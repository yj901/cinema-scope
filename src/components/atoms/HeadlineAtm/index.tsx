import React from "react";

export function HeadlineH1Atm({ children }: { children: React.ReactNode }) {
  return <h1 className="text-5xl font-bold">{children}</h1>;
}

export function HeadlineH2Atm({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl font-bold">{children}</h2>;
}

export function HeadlineH3Atm({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-medium text-gray-700">{children}</h2>;
}
