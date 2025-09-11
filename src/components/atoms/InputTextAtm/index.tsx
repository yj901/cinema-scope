import React from "react";

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputTextAtm({
  type = "text",
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full pl-[24px] pr-[62px] sm:pr-[68px] lg:pr-[75px] py-2 sm:py-2.5 md:py-3 text-[14.5px] md:text-base lg:text-lg text-[#222] bg-white rounded-full placeholder:text-[#ccc] placeholder:opacity-100 placeholder:transition-opacity focus:outline-none focus:placeholder:opacity-0"
    />
  );
}

export default InputTextAtm;
