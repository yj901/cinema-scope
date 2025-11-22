import LoaderAtm from "@/components/atoms/LoaderAtm";

export default function LoadingMol() {
  return (
    <div className="flex items-center justify-center h-screen">
      <LoaderAtm size={50} color="#ffffff" />
    </div>
  );
}
