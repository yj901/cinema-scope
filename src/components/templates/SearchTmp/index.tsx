"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import SearchOrg from "@/components/organisms/SearchOrg";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import SearchListOrg from "@/components/organisms/SearchListOrg";
import { searchContents, searchTvContents } from "@/lib/api";

function SearchTmp() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const type = (searchParams.get("type") as "movie" | "tv") ?? "movie";

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const data =
          type === "movie"
            ? await searchContents(query)
            : await searchTvContents(query);
        setItems(data.results || []);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [query, type]);

  return (
    <div
      className={clsx(
        "flex flex-col items-center gap-10",
        !query && "mt-[34vh]",
        query && "mt-[160px]"
      )}
    >
      {!query && (
        <HeadlineH2Atm>
          찾으시는 영화 혹은 TV 프로그램이 있으신가요?
        </HeadlineH2Atm>
      )}

      {/* 검색창 (항상 표시) */}
      <div className="w-full px-[8%] mb-10">
        <SearchOrg />
      </div>

      {/* 검색 결과 */}
      {query && (
        <div className="w-full px-[8%]">
          {items && items.length > 0 ? (
            <>
              <HeadlineH2Atm>
                "{query}" 검색 결과 ({items.length}건)
              </HeadlineH2Atm>
              <SearchListOrg items={items} loading={loading} />
            </>
          ) : (
            <>
              <HeadlineH2Atm>
                "{query}" 검색 결과 ({items.length}건)
              </HeadlineH2Atm>
              <p className="mt-10 text-gray-400">존재하지 않습니다.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchTmp;
