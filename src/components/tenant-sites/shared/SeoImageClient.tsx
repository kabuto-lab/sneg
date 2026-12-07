'use client';

import NextImage, {type ImageProps} from 'next/image';
import { createContext, forwardRef, useContext, type ImgHTMLAttributes, type ReactNode } from 'react';
import { seoImageAlt } from '@/lib/seo-image-key';

const ImageSeoContext = createContext<Record<string, string>>({});

export function ImageSeoProvider({ map, children }: { map: Record<string, string>; children: ReactNode }) {
  return <ImageSeoContext.Provider value={map}>{children}</ImageSeoContext.Provider>;
}

/** Client galleries use the same Alt values during SSR and hydration. */
export const SeoImageClient = forwardRef<HTMLImageElement, ImgHTMLAttributes<HTMLImageElement> & { seoOriginalSrc?: string }>(function SeoImageClient({ src, alt, seoOriginalSrc, ...props }, ref) {
  const map = useContext(ImageSeoContext);
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} ref={ref} src={src} alt={seoImageAlt(map, seoOriginalSrc ?? (typeof src === 'string' ? src : undefined), alt)} />;
});

/** Next/Image uses the same CRM Alt context as ordinary images. */
export const SeoNextImage = forwardRef<HTMLImageElement, ImageProps>(function SeoNextImage({src,alt,...props},ref) {
  const map=useContext(ImageSeoContext);
  const source=typeof src==='string'?src:('src' in src?src.src:src.default.src);
  return <NextImage {...props} ref={ref} src={src} alt={seoImageAlt(map,source,alt)}/>;
});
