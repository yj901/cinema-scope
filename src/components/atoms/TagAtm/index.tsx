function TagAtm({ label }: { label: string }) {
  return (
    <li className="px-[14px] py-[4px] md:px-4 md:py-[5px] text-[12px] md:text-[12.5px] lg:text-[13px] text-sm bg-[#2b2b2b] rounded-full text-white">
      {label}
    </li>
  );
}

export default TagAtm;
