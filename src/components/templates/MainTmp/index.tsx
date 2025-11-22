"use client";

import { useCallback, useEffect } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  nowPlaying,
  onTheAir,
  IGetMovieResult,
  IGetTvResult,
  upComing,
  topRated,
  airingToday,
  topRatedTv,
} from "@/lib/api";
import { validateId, validateType } from "@/utils/validation";
import MainBannerOrg from "@/components/organisms/MainBannerOrg";
import SlideSectionOrg from "@/components/organisms/SlideSectionOrg";
import DetailModalOrg from "@/components/organisms/DetailModalOrg";

type MovieSectionKey = "nowPlaying" | "upComing" | "topRated";
type TvSectionKey = "onTheAir" | "airingToday" | "topRatedTv";

interface Section<T extends string> {
  key: T;
  title: string;
}

interface MainTmpProps {
  type: "movie" | "tv";
  sections: Section<MovieSectionKey>[] | Section<TvSectionKey>[];
}

function MainTmp({ type, sections }: MainTmpProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const detailIdParam = searchParams.get("detailId");
  const contentParam = searchParams.get("content");

  const selectedId = validateId(detailIdParam);
  const selectedType = validateType(contentParam);

  const movieFetchers = { nowPlaying, upComing, topRated };
  const tvFetchers = { onTheAir, airingToday, topRatedTv };
  const fetchers = type === "movie" ? movieFetchers : tvFetchers;

  //메인배너 + 첫번째 슬라이드 리스트 데이터 연결
  const { data: bannerData } = useSuspenseQuery<IGetMovieResult | IGetTvResult>(
    {
      queryKey: [type, sections[0].key],
      queryFn: fetchers[sections[0].key as keyof typeof fetchers],
    }
  );
  //두번째 슬라이드
  const { data: slider2Data } = useSuspenseQuery<
    IGetMovieResult | IGetTvResult
  >({
    queryKey: [type, sections[1].key],
    queryFn: fetchers[sections[1].key as keyof typeof fetchers],
  });
  //세번째 슬라이드
  const { data: slider3Data } = useSuspenseQuery<
    IGetMovieResult | IGetTvResult
  >({
    queryKey: [type, sections[2].key],
    queryFn: fetchers[sections[2].key as keyof typeof fetchers],
  });

  const handleModalOpen = useCallback(
    (id: number) => {
      const params = new URLSearchParams();
      params.set("detailId", id.toString());
      params.set("content", type);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, type, router]
  );

  const handleClose = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  useEffect(() => {
    if (selectedType && selectedId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [selectedId, selectedType]);

  useEffect(() => {
    if (detailIdParam || contentParam) {
      if (!selectedId || !selectedType) {
        router.replace(pathname);
      }
    }
  }, [detailIdParam, contentParam, selectedId, selectedType, router, pathname]);

  return (
    <>
      <div className="relative">
        <MainBannerOrg
          data={bannerData?.results || []}
          onViewMore={handleModalOpen}
          section={sections[0]}
        />

        <SlideSectionOrg
          data={slider2Data?.results || []}
          section={sections[1]}
          handleModalOpen={handleModalOpen}
        />

        <SlideSectionOrg
          data={slider3Data?.results || []}
          section={sections[2]}
          handleModalOpen={handleModalOpen}
        />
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

export default MainTmp;
