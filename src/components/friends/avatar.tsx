"use client";
import Image from "next/image";
import { useState } from "react";
import { Monogram } from "../commons/monogram";

// Avatars live on other people's servers, so fall back to initials when one is gone.
export function Avatar({
  name,
  src,
  className = "size-20 rounded-2xl text-2xl",
}: {
  name: string;
  src?: string;
  /** Size and corners. */
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return <Monogram name={name} className={`shrink-0 ${className}`} />;
  }
  return (
    <Image
      src={src}
      alt=""
      width={80}
      height={80}
      className={`shrink-0 object-cover ${className}`}
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
