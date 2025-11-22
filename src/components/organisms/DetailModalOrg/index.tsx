"use client";

import React from "react";
import { ImageAtm, PosterAtm } from "@/components/atoms/ImgAtm";
import { HeadlineH2Atm, HeadlineH3Atm } from "@/components/atoms/HeadlineAtm";
import TagListMol from "@/components/molecules/TagListMol";
import { TextBodyAtm, TextLabelAtm } from "@/components/atoms/TextAtm";
import YouTube from "react-youtube";
import {
  getVideos,
  getVideosEN,
  DetailMovie,
  DetailTv,
  IGetDetailMovie,
  IGetDetailTv,
  IgetVideos,
} from "@/lib/api";
import { makeImagePath } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { X } from "lucide-react";
import { MoonLoader } from "react-spinners";

interface DetailModalProps {
  id: number;
  type: "movie" | "tv";
  onClose: () => void;
}

function DetailModalOrg({ id, type, onClose }: DetailModalProps) {
  //상세 정보 연결
  const { data: detailData, isLoading: detailLoading } = useQuery<
    IGetDetailMovie | IGetDetailTv
  >({
    queryKey: [type, "detail", id],
    queryFn: () => (type === "movie" ? DetailMovie(id) : DetailTv(id)),
    enabled: !!id && !!type,
  });

  //비디오 연결
  const { data: videoData, isLoading: videoLoading } = useQuery<IgetVideos>({
    queryKey: ["video", id, type],
    queryFn: () =>
      type === "movie" ? getVideos(id, type) : getVideosEN(id, type),
    enabled: !!id && !!type,
  });

  if (detailLoading && videoLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <MoonLoader size={50} color="#ffffff" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-2000 overflow-y-auto">
      <div className="relative flex justify-center">
        <div
          className="backDrop absolute top-0 left-0 w-full h-full min-h-full bg-black/46 backdrop-blur-[5px] z-100"
          onClick={onClose}
        ></div>
        <div>
          <div className="w-[88vw] lg:w-[80vw] xl:w-[1100px] my-[35px] bg-[#1a1a1a] rounded-[16px] md:rounded-[20px] overflow-hidden relative z-3000">
            <div className="absolute top-[12px] right-[12px] lg:top-[15px] lg:right-[15px] cursor-pointer rounded-full bg-black/50 flex justify-center items-center p-[8px] lg:p-[10px]">
              <X
                color="#fff"
                onClick={onClose}
                className="w-[18px] h-[18px] lg:w-[22px] lg:h-[22px]"
              />
            </div>
            <ImageAtm
              src={makeImagePath(
                detailData?.backdrop_path || detailData?.poster_path || null
              )}
              alt={`${detailData?.id} img`}
              className="rounded-b-[16px] md:rounded-b-[20px] aspect-video"
            />
            <div className="p-[16px] md:p-[30px] lg:p-[40px]">
              {/* 설명 및 포스터 */}
              <div className="flex justify-between flex-wrap">
                <div className="md:w-[60%]">
                  {/* 제목 */}
                  <HeadlineH2Atm>
                    {type === "movie"
                      ? (detailData as IGetDetailMovie)?.title
                      : (detailData as IGetDetailTv)?.name}
                  </HeadlineH2Atm>
                  {/* 정보 */}
                  <TextLabelAtm className="mt-[8px] lg:mt-[10px] 2xl:mt-[14px]">
                    {type === "movie"
                      ? `개봉일 ${
                          (detailData as IGetDetailMovie)?.release_date
                        }`
                      : `방영일 ${
                          (detailData as IGetDetailTv)?.first_air_date
                        }`}{" "}
                    | {detailData?.adult ? "성인" : "전체연령가"} | 인기평점{" "}
                    {detailData?.vote_average}
                  </TextLabelAtm>
                  {/* 내용 설명 */}
                  <TextBodyAtm className="text-[13px] my-[16px] lg:my-[18px] 2xl:my-[20px]">
                    {detailData?.overview}
                  </TextBodyAtm>
                  {detailData?.genres && (
                    <TagListMol genres={detailData.genres} />
                  )}
                </div>
                <div className="mt-[32px] sm:mt-[40px] md:mt-0 md:w-[33%]">
                  <HeadlineH3Atm className="block mb-[8px] md:hidden">
                    공식 포스터
                  </HeadlineH3Atm>
                  <PosterAtm
                    src={makeImagePath(detailData?.poster_path || null)}
                    alt={`${detailData?.id} img`}
                    className="rounded-[10px]"
                  />
                </div>
              </div>
              {/* 무비 공식 영상 */}
              {videoData && videoData?.results?.length > 0 && (
                <div>
                  <HeadlineH3Atm className="mt-[32px] sm:mt-[40px] mb-[8px] lg:mt-[30px] lg:mb-[12px] 2xl:mt-[35px] 2xl:mb-[15px]">
                    공식 영상
                  </HeadlineH3Atm>
                  <div className="videoWrap">
                    <YouTube
                      videoId={videoData?.results[0].key}
                      opts={{
                        width: "100%",
                        height: "100%",
                        playerVars: {
                          autoplay: 0,
                          modestbranding: 0,
                          loop: 0,
                        },
                      }}
                    ></YouTube>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(DetailModalOrg);
