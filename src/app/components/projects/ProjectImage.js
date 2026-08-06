'use client'

import Image from "next/image";
import { FolderCode } from "lucide-react";

export default function ProjectImage({ src, alt, imgClassName = "", priority = false }) {
  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-zinc-800 via-zinc-900 to-zinc-900">
        <FolderCode className="h-8 w-8 text-zinc-600" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 768px) 33vw, 100vw"
      className={`object-cover opacity-80 ${imgClassName}`}
      priority={priority}
    />
  );
}
