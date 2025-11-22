"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback, useEffect } from "react";
import clsx from "clsx";
import {
  searchContents,
  searchTvContents,
  IMovie,
  ITv,
  IGetMovieResult,
  IGetTvResult,
} from "@/lib/api";
import { validateId, validateType } from "@/utils/validation";
import SearchOrg from "@/components/organisms/SearchOrg";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { ViewMoreBtn } from "@/components/atoms/ButtonAtm";
import SearchListOrg from "@/components/organisms/SearchListOrg";
import DetailModalOrg from "@/components/organisms/DetailModalOrg";
import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";

function SearchTmp() {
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
    // 원본 param이 있는데 검증 실패 시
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

  useEffect(() => {
    if (selectedType && selectedId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [selectedId, selectedType]);

  //데이터 연결
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery<
      IGetMovieResult | IGetTvResult,
      Error,
      InfiniteData<IGetMovieResult | IGetTvResult>,
      [string, "movie" | "tv", string],
      number
    >({
      queryKey: ["search", type, query],
      queryFn: ({ pageParam = 1 }) =>
        type === "movie"
          ? searchContents(query, pageParam)
          : searchTvContents(query, pageParam),
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
      initialPageParam: 1,
      enabled: !!query,
    });

  const items =
    data?.pages.flatMap((page) => page.results as (IMovie | ITv)[]) ?? [];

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
            {isLoading ? (
              <div>검색중</div>
            ) : items && items.length > 0 ? (
              <>
                <HeadlineH2Atm>
                  &quot;{query}&quot; 검색 결과 ({items.length}건)
                </HeadlineH2Atm>
                <SearchListOrg
                  items={items}
                  loading={isFetchingNextPage}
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
            {hasNextPage && (
              <div className="flex items-center justify-center mb-[80px] md:mb-[100px] xl:mb-[120px]">
                <ViewMoreBtn onClick={() => fetchNextPage()}>
                  {isFetchingNextPage ? "불러오는 중..." : "더 불러오기"}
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
