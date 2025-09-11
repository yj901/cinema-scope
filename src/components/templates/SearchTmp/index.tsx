"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import SearchOrg from "@/components/organisms/SearchOrg";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { ViewMoreBtn } from "@/components/atoms/ButtonAtm";
import SearchListOrg from "@/components/organisms/SearchListOrg";
import {
  searchContents,
  searchTvContents,
  IGetMovieResult,
  IGetTvResult,
} from "@/lib/api";
import DetailModalOrg from "@/components/organisms/DetailModalOrg";
import { useQuery } from "@tanstack/react-query";

function SearchTmp() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const type = (searchParams.get("type") as "movie" | "tv") ?? "movie";
  const router = useRouter();
  const pathname = usePathname();

  const selectedId = searchParams.get("detailId");
  const selectedType = searchParams.get("content");

  const { data, isLoading } = useQuery<IGetMovieResult | IGetTvResult>({
    queryKey: ["search", query, type],
    queryFn: () =>
      type === "movie" ? searchContents(query) : searchTvContents(query),
    enabled: !!query,
  });

  const handleModalOpen = (id: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("detailId", id.toString());
    params.set("content", type);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("detailId");
    params.delete("content");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  useEffect(() => {
    if (selectedType && selectedId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [selectedId, selectedType]);

  useEffect(() => {
    if (!query) return;
    setPage(1);
    setItems([]);
  }, [query, type]);

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    const fetchData = async () => {
      const data =
        type === "movie"
          ? await searchContents(query, page)
          : await searchTvContents(query, page);
      setItems((prev) => [...prev, ...data.results]);
      setTotalPages(data.total_pages);
      setLoading(false);
    };

    fetchData();
  }, [query, type, page]);

  return (
    <>
      <div
        className={clsx(
          "flex flex-col items-center gap-5 md:gap-7 lg:gap-10",
          !query && "mt-[38vh] md:mt-[34vh]",
          query && "mt-[130px] md:mt-[160px]"
        )}
      >
        {!query && (
          <HeadlineH2Atm className="text-center max-[400px]:text-[17px] px-[3%]">
            찾으시는 영화 혹은 TV 프로그램이 있으신가요?
          </HeadlineH2Atm>
        )}

        {/* 검색창 (항상 표시) */}
        <div className="w-full px-[3%] lg:px-[5%] 2xl:px-[8%] mb-10">
          <SearchOrg />
        </div>

        {/* 검색 결과 */}
        {query && (
          <div className="w-full px-[3%] lg:px-[5%] 2xl:px-[8%]">
            {items && items.length > 0 ? (
              <>
                <HeadlineH2Atm>
                  "{query}" 검색 결과 ({items.length}건)
                </HeadlineH2Atm>
                <SearchListOrg
                  items={items}
                  loading={isLoading}
                  handleModalOpen={handleModalOpen}
                />
              </>
            ) : (
              <>
                <HeadlineH2Atm>
                  "{query}" 검색 결과 ({items.length}건)
                </HeadlineH2Atm>
                <TextBodyAtm className="text-center py-[16vh] mt-10 text-[#aaa] ">
                  검색하신 "{query}"에 대한 검색 결과가 없습니다.
                </TextBodyAtm>
              </>
            )}
            {page < totalPages && (
              <div className="flex items-center justify-center mb-[80px] md:mb-[100px] xl:mb-[120px]">
                <ViewMoreBtn onClick={() => setPage((prev) => prev + 1)}>
                  {loading ? "불러오는 중..." : "더 불러오기"}
                </ViewMoreBtn>
              </div>
            )}
          </div>
        )}
      </div>
      {selectedType && selectedId && (
        <DetailModalOrg
          id={Number(selectedId)}
          onClose={handleClose}
          type={selectedType as "movie" | "tv"}
        />
      )}
    </>
  );
}

export default SearchTmp;
