"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { HeadlineH2Atm } from "@/components/atoms/HeadlineAtm";
import { TextBodyAtm } from "@/components/atoms/TextAtm";
import { ResetBtn } from "@/components/atoms/ButtonAtm";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-screen  gap-4 md:gap-4.5 lg:gap-5 2xl:gap-6 px-4">
      <AlertTriangle
        size={80}
        strokeWidth={2}
        className="text-gray-400 w-[50px] md:w-[60px] lg:w-[70px] 2xl:w-[80px] h-[50px] md:h-[60px] lg:h-[70px] 2xl:h-[80px]"
      />
      <div className="text-center">
        <HeadlineH2Atm>문제가 발생했습니다</HeadlineH2Atm>
        <TextBodyAtm className="text-gray-400 mt-[4px] md:mt-[5px] lg:mt-[8px] 2xl:mt-[10px]">
          {error.message ||
            "일시적인 오류가 발생했습니다. 잠시 후 다시 시도해주세요."}
        </TextBodyAtm>
      </div>
      <ResetBtn onClick={reset}>다시 시도</ResetBtn>
    </div>
  );
}
