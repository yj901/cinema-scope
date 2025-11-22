import { Suspense } from "react";
import SearchTmp from "@/components/templates/SearchTmp";
import { MainLoadingMol } from "@/components/molecules/LoadingMol";

async function SearchPg() {
  return (
    <Suspense fallback={<MainLoadingMol />}>
      <SearchTmp />
    </Suspense>
  );
}

export default SearchPg;
