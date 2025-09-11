"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchBoxMol from "@/components/molecules/SearchBoxMol";
import SearchToggleMol from "@/components/molecules/SearchToggleMol";

function SearchOrg() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"movie" | "tv">("movie");
  const router = useRouter();

  const handleSearch = () => {
    if (!query.trim()) return;
    router.push(`/search?q=${query}&type=${type}`);
    setQuery("");
  };

  return (
    <div className="flex flex-col items-center-safe justify-center gap-5 md:gap-6 lg:gap-7">
      <SearchBoxMol
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onSearch={handleSearch}
      />
      <SearchToggleMol selected={type} onSelect={setType} />
    </div>
  );
}

export default SearchOrg;
