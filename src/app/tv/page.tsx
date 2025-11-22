import { Suspense } from "react";
import MainTmp from "@/components/templates/MainTmp";
import LoadingMol from "@/components/molecules/LoadingMol";

export default function Tvpg() {
  return (
    <Suspense fallback={<LoadingMol />}>
      <MainTmp
        type="tv"
        sections={[
          { key: "onTheAir", title: "현재 방영작" },
          { key: "airingToday", title: "오늘 방영작" },
          { key: "topRatedTv", title: "TOP 시리즈" },
        ]}
      />
    </Suspense>
  );
}
