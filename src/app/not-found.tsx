import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { HomeBtn } from "@/components/atoms/ButtonAtm";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 md:gap-4.5 lg:gap-5 2xl:gap-6 px-4">
      <AlertCircle
        size={80}
        strokeWidth={2}
        className="text-gray-400 w-[50px] md:w-[60px] lg:w-[70px] 2xl:w-[80px] h-[50px] md:h-[60px] lg:h-[70px] 2xl:h-[80px]"
      />
      <div className="text-center">
        <HeadlineH2Atm>페이지를 찾을 수 없습니다</HeadlineH2Atm>
        <TextBodyAtm className="text-gray-400 mt-[4px] md:mt-[5px] lg:mt-[8px] 2xl:mt-[10px]">
          요청하신 페이지가 존재하지 않거나 삭제되었습니다.
        </TextBodyAtm>
      </div>
      <Link href="/">
        <HomeBtn>홈으로 돌아가기</HomeBtn>
      </Link>
    </div>
  );
}
