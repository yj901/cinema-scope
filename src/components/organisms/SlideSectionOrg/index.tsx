"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import SlideCardMol from "@/components/molecules/SlideCardMol";
import { IGetMovieResult, IGetTvResult, IMovie, ITv } from "@/lib/api";
import {
  nowPlaying,
  upComing,
  topRated,
  onTheAir,
  airingToday,
  topRatedTv,
} from "@/lib/api";
import { useSuspenseQuery } from "@tanstack/react-query";

type MovieSectionKey = "nowPlaying" | "upComing" | "topRated";
type TvSectionKey = "onTheAir" | "airingToday" | "topRatedTv";

interface Section<T extends string> {
  key: T;
  title: string;
}

interface SlideProps {
  data: (IMovie | ITv)[];
  section: Section<MovieSectionKey> | Section<TvSectionKey>;
  handleModalOpen: (id: number) => void;
}

function SlideSectionOrg({ data, section, handleModalOpen }: SlideProps) {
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
          {data.map((item, i) => (
            <SwiperSlide key={`${item.id}-${i}`}>
              <SlideCardMol data={item} handleModalOpen={handleModalOpen} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default React.memo(SlideSectionOrg);
