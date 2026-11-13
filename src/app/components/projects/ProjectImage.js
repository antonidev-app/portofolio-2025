'use client'

import Image from "next/image";
import { FolderCode } from "lucide-react";

export default function ProjectImage({ src, alt, imgClassName = "", priority = false, sizes = "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" }) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface-2 via-surface to-background">
        <FolderCode className="h-10 w-10 text-zinc-600" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${imgClassName}`} priority={priority} />
  );
}
