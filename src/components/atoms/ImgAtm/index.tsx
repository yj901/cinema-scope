import { ImageIcon } from "lucide-react";
import clsx from "clsx";

interface BaseProps {
  src?: string;
  alt: string;
  className?: string;
}

// 공통 이미지
function FallbackImage({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "h-full flex items-center justify-center bg-gray-200 text-gray-500",
        className
      )}
    >
      <ImageIcon size={80} strokeWidth={1.5} />
    </div>
  );
}

// 일반 이미지
export function ImageAtm({ src, alt, className }: BaseProps) {
  if (!src || src.includes("/null")) {
    return <FallbackImage className={className} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      className={clsx("w-full h-full object-cover", className)}
      loading="lazy"
    />
  );
}

//배너 이미지
export function BannerAtm({ src, alt, className }: BaseProps) {
  if (!src || src.includes("/null")) {
    return <FallbackImage className={className} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      className={clsx("w-full h-screen object-cover", className)}
      loading="eager"
    />
  );
}

//  포스터 이미지
export function PosterAtm({ src, alt, className }: BaseProps) {
  if (!src || src.includes("/null")) {
    return <FallbackImage className={className} />;
  }
  return (
    <img
      src={src}
      alt={alt}
      className={clsx("w-full h-auto object-cover", className)}
      loading="eager"
    />
  );
}
