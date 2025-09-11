"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import SlideCardMol from "@/components/molecules/SlideCardMol";
import { IGetMovieResult, IGetTvResult } from "@/lib/api";
import {
  nowPlaying,
  upComing,
  topRated,
  onTheAir,
  airingToday,
  topRatedTv,
} from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { MoonLoader } from "react-spinners";

type MovieSectionKey = "nowPlaying" | "upComing" | "topRated";
type TvSectionKey = "onTheAir" | "airingToday" | "topRatedTv";

interface Section<T extends string> {
  key: T;
  title: string;
}

interface SlideProps {
  type: "movie" | "tv";
  section: Section<MovieSectionKey> | Section<TvSectionKey>;
  handleModalOpen: (id: number) => void;
}

function SlideSectionOrg({ type, section, handleModalOpen }: SlideProps) {
  const movieFetchers = { nowPlaying, upComing, topRated };
  const tvFetchers = { onTheAir, airingToday, topRatedTv };

  const fetcher =
    type === "movie"
      ? movieFetchers[section.key as MovieSectionKey]
      : tvFetchers[section.key as TvSectionKey];

  const { data, isLoading } = useQuery<IGetMovieResult | IGetTvResult>({
    queryKey: [type, section.key],
    queryFn: fetcher,
  });
  if (isLoading)
    return (
      <div className="flex items-center justify-center ">
        <MoonLoader size={50} color="#ffffff" />
      </div>
    );

  return (
    <section className="sliderSection2">
      <HeadlineH2Atm className={"mb-[12px] lg:mb-[22px] 2xl:mb-[30px]"}>
        {section.title}
      </HeadlineH2Atm>
      <div className="sliderWrap2">
        <Swiper
          spaceBetween={14}
          slidesPerView={5}
          slidesPerGroup={5}
          modules={[Autoplay]}
          autoplay={{ delay: 7000, disableOnInteraction: false }}
          loop
          centeredSlides={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
              slidesPerGroup: 1,
              spaceBetween: 8,
            },
            500: {
              slidesPerView: 3,
              slidesPerGroup: 3,
              spaceBetween: 8,
            },
            768: {
              slidesPerView: 3,
              slidesPerGroup: 3,
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 5,
              slidesPerGroup: 5,
              spaceBetween: 10,
            },
            1536: {
              slidesPerView: 5,
              slidesPerGroup: 5,
              spaceBetween: 14,
            },
          }}
        >
          {data?.results.map((item, i) => (
            <SwiperSlide key={`${item.id}-${i}`}>
              <SlideCardMol data={item} handleModalOpen={handleModalOpen} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SlideSectionOrg;
