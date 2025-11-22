import { Suspense } from "react";
import MainTmp from "@/components/templates/MainTmp";
import { MainLoadingMol } from "@/components/molecules/LoadingMol";

export default function Home() {
  return (
    <Suspense fallback={<MainLoadingMol />}>
      <MainTmp
        type="movie"
        sections={[
          { key: "nowPlaying", title: "현재 상영작" },
          { key: "upComing", title: "개봉 예정작" },
          { key: "topRated", title: "역대 최고 영화 TOP 20" },
        ]}
      />
    </Suspense>
  );
}
