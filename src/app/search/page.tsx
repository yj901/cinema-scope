import { Suspense } from "react";
import SearchTmp from "@/components/templates/SearchTmp";
import LoadingMol from "@/components/molecules/LoadingMol";

async function SearchPg() {
  return (
    <Suspense fallback={<LoadingMol />}>
      <SearchTmp />
    </Suspense>
  );
}

export default SearchPg;
