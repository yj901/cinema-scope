import TagAtm from "@/components/atoms/TagAtm";

interface TagListProps {
  genres: { id: number; name: string }[];
}

function TagListMol({ genres }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-[8px] md:gap-[10px] items-center">
      {genres.map((g) => (
        <TagAtm key={g.id} label={g.name} />
      ))}
    </ul>
  );
}

export default TagListMol;
