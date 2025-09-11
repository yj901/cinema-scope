import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SearchCardSkeletonMol() {
  return (
    <div className="flex flex-col gap-[8px] sm:gap-2.5">
      <figure className="aspect-[1/0.65] rounded-xl overflow-hidden">
        <Skeleton width="100%" height="100%" />
      </figure>
      <Skeleton height={20} width="75%" />
    </div>
  );
}

export default SearchCardSkeletonMol;
