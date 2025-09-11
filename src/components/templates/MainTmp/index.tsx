"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import MainBannerOrg from "@/components/organisms/MainBannerOrg";
import SlideSectionOrg from "@/components/organisms/SlideSectionOrg";
import DetailModalOrg from "@/components/organisms/DetailModalOrg";
import { nowPlaying, onTheAir } from "@/lib/api";
import { IGetMovieResult, IGetTvResult } from "@/lib/api";
import { MoonLoader } from "react-spinners";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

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

  const selectedId = searchParams.get("detailId");
  const selectedType = searchParams.get("content");

  //메인배너 데이터 연결
  const bannerQuery = useQuery<IGetMovieResult | IGetTvResult>({
    queryKey: [type, sections[0].key],
    queryFn: () => (type === "movie" ? nowPlaying() : onTheAir()),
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

  if (bannerQuery.isLoading)
    return (
      <div className="flex items-center justify-center h-screen">
        <MoonLoader size={50} color="#ffffff" />
      </div>
    );

  return (
    <>
      <div className="relative">
        <MainBannerOrg
          data={bannerQuery.data?.results || []}
          onViewMore={handleModalOpen}
          type={type}
          section={sections[0]}
        />
        <SlideSectionOrg
          type={type}
          section={sections[1]}
          handleModalOpen={handleModalOpen}
        />
        <SlideSectionOrg
          type={type}
          section={sections[2]}
          handleModalOpen={handleModalOpen}
        />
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

export default MainTmp;
