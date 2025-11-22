import LoaderAtm from "@/components/atoms/LoaderAtm";

export function MainLoadingMol() {
  return (
    <div className="flex items-center justify-center h-screen">
      <LoaderAtm size={50} color="#ffffff" />
    </div>
  );
}

export function SliderLoadingMol() {
  return (
    <div className="flex items-center justify-center">
      <LoaderAtm size={50} color="#ffffff" />
    </div>
  );
}
