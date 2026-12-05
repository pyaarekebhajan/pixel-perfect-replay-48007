import type { SchoolPhotoData } from "@/content/site";

type SchoolImageProps = {
  image: SchoolPhotoData;
  className?: string;
  priority?: boolean;
};

export function SchoolImage({ image, className = "", priority = false }: SchoolImageProps) {
  return (
    <img
      className={`school-photo ${className}`.trim()}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}