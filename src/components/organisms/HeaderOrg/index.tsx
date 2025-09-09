import NavListMol from "@/components/molecules/NaviListMol";

function HeaderOrg() {
  return (
    <header className="fixed top-6 left-1/2 transform-[translateX(-50%)] z-999">
      <nav className="rounded-full bg-white/15 px-[30px] py-[10px]">
        <NavListMol />
      </nav>
    </header>
  );
}

export default HeaderOrg;
