import { MoonLoader } from "react-spinners";

interface LoaderAtmProps {
  size?: number;
  color?: string;
}

export default function LoaderAtm({
  size = 50,
  color = "#ffffff",
}: LoaderAtmProps) {
  return <MoonLoader size={size} color={color} />;
}
