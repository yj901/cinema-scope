import { Suspense } from "react";
import SearchTmp from "@/components/templates/SearchTmp";

async function SearchPg() {
  return (
    <Suspense>
      <SearchTmp />
    </Suspense>
  );
}

export default SearchPg;
