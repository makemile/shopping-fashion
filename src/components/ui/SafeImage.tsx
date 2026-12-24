"use client";
import { useEffect, useState } from "react";
import Image, { ImageProps } from "next/image";
import { defaultImages } from "@images/default";

const FALLBACK_SRC =
  typeof defaultImages === "string"
    ? defaultImages
    : (defaultImages as { src: string })?.src;

interface SafeImageProps extends Omit<ImageProps, "src"> {
  src?: string | string[];
}

const resolveImageSrc = (src?: string | string[]): string => {
  if (Array.isArray(src)) {
    return src[0] || FALLBACK_SRC;
  }
  return src || FALLBACK_SRC;
};

export const SafeImage = ({ src, alt, ...props }: Readonly<SafeImageProps>) => {
  const [imgSrc, setImgSrc] = useState<string>(() => resolveImageSrc(src));

  useEffect(() => {
    setImgSrc(resolveImageSrc(src));
  }, [src]);

  return (
    <Image
      {...props}
      src={imgSrc || FALLBACK_SRC}
      alt={alt || "Imagen de producto"}
      onError={() => {
        if (imgSrc !== FALLBACK_SRC) {
          setImgSrc(FALLBACK_SRC);
        }
      }}
    />
  );
};
