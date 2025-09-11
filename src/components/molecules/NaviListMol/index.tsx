"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavItemAtm from "@/components/atoms/NaviItemAtm";

const items = [
  { label: "MOVIE", href: "/" },
  { label: "TV", href: "/tv" },
  { label: "SEARCH", href: "/search" },
];

function NavListMol() {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-[15px] sm:gap-[20px] md:gap-[25px] xl:gap-8">
      {items.map((item) => (
        <Link key={item.label} href={item.href}>
          <NavItemAtm label={item.label} active={pathname === item.href} />
        </Link>
      ))}
    </div>
  );
}

export default NavListMol;
