import { ImageIcon } from "lucide-react";

interface BaseProps {
  src?: string;
  alt: string;
  className?: string;
}

// 일반 이미지
export function ImageAtm({ src, alt }: BaseProps) {
  if (!src || src.includes("/null")) {
    return (
      <div
        className={`h-full flex items-center justify-center bg-gray-200 text-gray-500 `}
      >
        <ImageIcon size={80} strokeWidth={1.5} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={`w-full h-full object-cover`} />;
}

// className={`w-full h-[530px] object-cover rounded-b-[20px]`}

// 배너 이미지
export function BannerAtm({ src, alt }: BaseProps) {
  if (!src || src.includes("/null")) {
    return (
      <div
        className={`h-full flex items-center justify-center bg-gray-200 text-gray-500 `}
      >
        <ImageIcon size={80} strokeWidth={1.5} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={`w-full h-screen object-cover`} />;
}

// 포스터 이미지
export function PosterAtm({ src, alt }: BaseProps) {
  if (!src || src.includes("/null")) {
    return (
      <div
        className={`h-full flex items-center justify-center bg-gray-200 text-gray-500 `}
      >
        <ImageIcon size={80} strokeWidth={1.5} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={`w-full h-auto object-cover`} />;
}
