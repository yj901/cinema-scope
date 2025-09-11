import React from "react";
import InputTextAtm from "@/components/atoms/InputTextAtm";
import { SearchIconBtn } from "@/components/atoms/ButtonAtm";

interface SearchBoxProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
}

function SearchBoxMol({ value, onChange, onSearch }: SearchBoxProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="relative flex w-[74vw] md:w-[510px] lg:w-[610px]"
    >
      <InputTextAtm
        type="text"
        placeholder="제목을 입력해주세요."
        value={value}
        onChange={onChange}
      />
      <SearchIconBtn onClick={onSearch} />
    </form>
  );
}

export default SearchBoxMol;
