"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { searchContents, searchTvContents, IMovie, ITv } from "@/lib/api";
import { validateId, validateType } from "@/utils/validation";
import SearchOrg from "@/components/organisms/SearchOrg";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { ViewMoreBtn } from "@/components/atoms/ButtonAtm";
import SearchListOrg from "@/components/organisms/SearchListOrg";
import DetailModalOrg from "@/components/organisms/DetailModalOrg";

function SearchTmp() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [items, setItems] = useState<(IMovie | ITv)[]>([]);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = searchParams.get("q") ?? "";
  const typeParam = searchParams.get("type");

  const type: "movie" | "tv" =
    typeParam === "movie" || typeParam === "tv" ? typeParam : "movie";

  const detailIdParam = searchParams.get("detailId");
  const contentParam = searchParams.get("content");

  const selectedId = validateId(detailIdParam);
  const selectedType = validateType(contentParam);

  const handleModalOpen = useCallback(
    (id: number) => {
      const params = new URLSearchParams();

      if (query) params.set("q", query);
      params.set("type", type);

      params.set("detailId", id.toString());
      params.set("content", type);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [query, type, pathname, router]
  );

  const handleClose = useCallback(() => {
    const params = new URLSearchParams();

    if (query) params.set("q", query);
    params.set("type", type);

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }, [query, type, pathname, router]);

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

  //데이터 호출
  useEffect(() => {
    if (!query) return;

    setLoading(true);
    const fetchData = async () => {
      const data =
        type === "movie"
          ? await searchContents(query, page)
          : await searchTvContents(query, page);
      setItems((prev) => [...prev, ...(data.results as (IMovie | ITv)[])]);
      setTotalPages(data.total_pages);
      setLoading(false);
    };

    fetchData();
  }, [query, type, page]);

  useEffect(() => {
    // 원본 param이 있는데 검증 실패했으면
    if (detailIdParam || contentParam) {
      if (!selectedId || !selectedType) {
        // URL 정리
        const params = new URLSearchParams();
        if (query) params.set("q", query);
        if (type) params.set("type", type);
        router.replace(`${pathname}?${params.toString()}`);
      }
    }
  }, [
    detailIdParam,
    contentParam,
    selectedId,
    selectedType,
    query,
    type,
    router,
    pathname,
  ]);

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
                  &quot;{query}&quot; 검색 결과 ({items.length}건)
                </HeadlineH2Atm>
                <SearchListOrg
                  items={items}
                  loading={loading}
                  handleModalOpen={handleModalOpen}
                />
              </>
            ) : (
              <>
                <HeadlineH2Atm>
                  &quot;{query}&quot; 검색 결과 ({items.length}건)
                </HeadlineH2Atm>
                <TextBodyAtm className="text-center py-[16vh] mt-10 text-[#aaa] ">
                  검색하신 &quot;{query}&quot;에 대한 검색 결과가 없습니다.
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
          type={selectedType}
        />
      )}
    </>
  );
}

export default SearchTmp;
