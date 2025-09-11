import clsx from "clsx";

interface NavItemProps {
  label: string;
  active?: boolean;
}

function NavItemAtm({ label, active }: NavItemProps) {
  return (
    <div className="relative px-2 md:px-3 text-[13.5px] sm:text-[14.5px] md:text-base xl:text-lg font-base transition-colors">
      <span
        className={clsx(
          "absolute",
          active
            ? "w-[4px] h-[4px] bg-white rounded-full left-[-1px] md:left-[2px] top-1/2 transform-[translateY(-50%)]"
            : "text-white/80"
        )}
      ></span>
      <span className={clsx(active ? "text-white font-bold" : "text-white/70")}>
        {label}
      </span>
    </div>
  );
}

export default NavItemAtm;
