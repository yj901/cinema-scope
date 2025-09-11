import { HeadlineH1Atm } from "@/components/atoms/HeadlineAtm";
import { ViewMoreBtn } from "@/components/atoms/ButtonAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { IMovie, ITv } from "@/lib/api";

interface TextProps {
  data: IMovie | ITv;
  onViewMore: (id: number) => void;
}

function BannerTextMol({ data, onViewMore }: TextProps) {
  return (
    <div className="w-[80%] px-[3%] sm:w-[65%] lg:px-[5%] lg:w-[55%] 2xl:px-[8%] 2xl:w-[50%] flex flex-col items-start gap-[15px] md:gap-[25px] lg:gap-[30px] 2xl:gap-[38px] mb-[40px]">
      {/* 타이틀 */}
      <HeadlineH1Atm>{"title" in data ? data.title : data.name}</HeadlineH1Atm>
      {/* 설명 */}
      <TextBodyAtm className={"line-clamp-3 sm:line-clamp-4"}>
        {data.overview}
      </TextBodyAtm>
      {/* 버튼 */}
      <ViewMoreBtn onClick={() => onViewMore(data.id)}>자세히 보기</ViewMoreBtn>
    </div>
  );
}

export default BannerTextMol;
