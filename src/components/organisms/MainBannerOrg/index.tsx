"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Thumbs } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import BannerTextMol from "@/components/molecules/BannerTextMol";
import { BannerAtm } from "@/components/atoms/ImgAtm";
import SlideCardMol from "@/components/molecules/SlideCardMol";
import { makeImagePath } from "@/utils/utils";
import { IMovie, ITv } from "@/lib/api";

type MovieSectionKey = "nowPlaying" | "upComing" | "topRated";
type TvSectionKey = "onTheAir" | "airingToday" | "topRatedTv";

interface Section<T extends string> {
  key: T;
  title: string;
}

interface BannerProps {
  data: IMovie[] | ITv[];
  onViewMore: (id: number) => void;
  section: Section<MovieSectionKey> | Section<TvSectionKey>;
}

function MainBannerOrg({ data, onViewMore, section }: BannerProps) {
  const [thumbSwiper, setThumbSwiper] = useState<SwiperClass | null>(null);

  return (
    <section className="relative bannerSection overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Thumbs]}
        effect="fade"
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        rewind={true}
        loop={false}
        loopAdditionalSlides={data.length}
        thumbs={{ swiper: thumbSwiper }}
        className="w-full md:h-full h-[600px]"
      >
        {data.map((item, i) => (
          <SwiperSlide key={`${item.id}-${i}`}>
            <div className="relative w-full h-[600px] md:h-screen flex items-center">
              {/* 배너 텍스트 */}
              <BannerTextMol data={item} onViewMore={onViewMore} />
              {/* 배너 배경 */}
              <figure className="absolute w-full h-full -z-1">
                <div className="absolute w-full h-full gradient-banner"></div>
                <BannerAtm
                  src={makeImagePath(item.backdrop_path || item.poster_path)}
                  alt={`${item.id} poster`}
                />
              </figure>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="topSlideWrap">
        <HeadlineH2Atm className={"mb-[12px] lg:mb-[22px] 2xl:mb-[30px]"}>
          {section.title}
        </HeadlineH2Atm>
        <Swiper
          spaceBetween={14}
          slidesPerView={5}
          slidesPerGroup={5}
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true }}
          watchSlidesProgress
          slideToClickedSlide
          loop
          onSwiper={setThumbSwiper}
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
              <SlideCardMol data={item} handleModalOpen={onViewMore} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default React.memo(MainBannerOrg);
