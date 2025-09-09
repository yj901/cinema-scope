import { ToggleBtn } from "@/components/atoms/ButtonAtm";

interface SearchToggleProps {
  selected: "movie" | "tv";
  onSelect: (value: "movie" | "tv") => void;
}

function SearchToggleMol({ selected, onSelect }: SearchToggleProps) {
  return (
    <div className="relative bg-white rounded-full flex">
      <ToggleBtn
        isActive={selected === "movie"}
        onClick={() => onSelect("movie")}
      >
        영화
      </ToggleBtn>
      <ToggleBtn isActive={selected === "tv"} onClick={() => onSelect("tv")}>
        TV
      </ToggleBtn>
    </div>
  );
}

export default SearchToggleMol;
