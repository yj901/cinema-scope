import SearchCardMol from "@/components/molecules/SearchCardMol";
import SearchCardSkeletonMol from "@/components/molecules/SearchCardMol/SkeletonMol";

interface ListProps {
  items: any[];
  loading?: boolean;
  handleModalOpen: (id: number) => void;
}

function SearchListOrg({ items, loading = false, handleModalOpen }: ListProps) {
  if (loading) {
    return (
      <ul className="mt-[40px] mb-[140px] grid grid-cols-5 gap-4 gap-y-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i}>
            <SearchCardSkeletonMol />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="mt-[40px] mb-[140px] grid grid-cols-5 gap-4 gap-y-10">
      {items.map((item, i) => (
        <li key={i} className="cursor-pointer">
          <SearchCardMol data={item} handleModalOpen={handleModalOpen} />
        </li>
      ))}
    </ul>
  );
}

export default SearchListOrg;
