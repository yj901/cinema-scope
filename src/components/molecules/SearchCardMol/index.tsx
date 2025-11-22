import React from "react";
import { ImageAtm } from "@/components/atoms/ImgAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { IMovie, ITv } from "@/lib/api";
import { makeImagePath } from "@/utils/utils";

interface CardProps {
  data: IMovie | ITv;
  handleModalOpen: (id: number) => void;
}

function SearchCardMol({ data, handleModalOpen }: CardProps) {
  return (
    <div
      className="flex flex-col gap-[8px] sm:gap-2.5"
      onClick={() => handleModalOpen(data.id)}
    >
      <figure className="aspect-[1/0.65] rounded-xl overflow-hidden">
        <ImageAtm
          src={makeImagePath(data.backdrop_path || data.poster_path, "w500")}
          alt={`${data.id} img`}
        />
      </figure>
      <TextBodyAtm>{"title" in data ? data.title : data.name}</TextBodyAtm>
    </div>
  );
}

export default React.memo(SearchCardMol);
