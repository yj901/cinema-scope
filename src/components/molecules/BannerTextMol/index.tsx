import { HeadlineH1Atm } from "@/components/atoms/HeadlineAtm";
import { ViewMoreBtn } from "@/components/atoms/ButtonAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";

interface TextProps {
  data: any;
  onViewMore: (id: number) => void;
}

function BannerTextMol({ data, onViewMore }: TextProps) {
  return (
    <div className="px-[8%] w-[50%] flex flex-col items-start gap-[38px]">
      {/* 타이틀 */}
      <HeadlineH1Atm>{"title" in data ? data.title : data.name}</HeadlineH1Atm>
      {/* 설명 */}
      <TextBodyAtm className={"line-clamp-4"}>{data.overview}</TextBodyAtm>
      {/* 버튼 */}
      <ViewMoreBtn onClick={() => onViewMore(data.id)}>자세히 보기</ViewMoreBtn>
    </div>
  );
}

export default BannerTextMol;
