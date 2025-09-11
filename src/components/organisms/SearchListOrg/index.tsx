import SearchCardMol from "@/components/molecules/SearchCardMol";
import SearchCardSkeletonMol from "@/components/molecules/SearchCardMol/SkeletonMol";
import { IMovie, ITv } from "@/lib/api";

interface ListProps {
  items: (IMovie | ITv)[];
  loading?: boolean;
  handleModalOpen: (id: number) => void;
}

function SearchListOrg({ items, loading = false, handleModalOpen }: ListProps) {
  if (loading) {
    return (
      <ul className="mt-[12px] lg:mt-[22px] xl:mt-[30px] 2xl:mt-[40px] mb-[80px] md:mb-[100px] xl:mb-[120px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-[8px] md:gap-x-[10px] lg:gap-x-[12px] 2xl:gap-x-[14px] gap-y-[26px] md:gap-y-[30px] lg:gap-y-[35px] 2xl:gap-y-[40px]">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i}>
            <SearchCardSkeletonMol />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="mt-[12px] lg:mt-[22px] xl:mt-[30px] 2xl:mt-[40px] mb-[80px] md:mb-[100px] xl:mb-[120px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-[8px] md:gap-x-[10px] lg:gap-x-[12px] 2xl:gap-x-[14px] gap-y-[26px] md:gap-y-[30px] lg:gap-y-[35px] 2xl:gap-y-[40px]">
      {items.map((item, i) => (
        <li key={i} className="cursor-pointer">
          <SearchCardMol data={item} handleModalOpen={handleModalOpen} />
        </li>
      ))}
    </ul>
  );
}

export default SearchListOrg;
