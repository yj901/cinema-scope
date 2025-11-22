import React from "react";
import { ImageAtm } from "@/components/atoms/ImgAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { IMovie, ITv } from "@/lib/api";
import { makeImagePath } from "@/utils/utils";

interface CardProps {
  data: IMovie | ITv;
  handleModalOpen: (id: number) => void;
}

function SlideCardMol({ data, handleModalOpen }: CardProps) {
  return (
    <div
      className="relative flex items-center justify-center cursor-pointer overflow-hidden rounded-xl"
      onClick={() => handleModalOpen(data.id)}
    >
      <div className="aspect-[1/0.65] overflow-hidden w-full">
        <div className="absolute w-full h-full  flex items-center justify-center opacity-0 transition hover:opacity-100 hover:bg-black/70">
          <TextBodyAtm className="text-center w-[80%]">
            {"title" in data ? data.title : data.name}
          </TextBodyAtm>
        </div>
        <ImageAtm
          src={makeImagePath(data.backdrop_path || data.poster_path, "w500")}
          alt={`${data.id} img`}
        />
      </div>
    </div>
  );
}

export default React.memo(SlideCardMol);
