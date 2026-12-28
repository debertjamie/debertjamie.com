"use client";
import Image from "next/image";
import { useState } from "react";
import { Monogram } from "../commons/monogram";

// Avatars live on other people's servers, so fall back to initials when one is gone.
export function Avatar({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return <Monogram name={name} className="size-20 shrink-0 rounded-2xl text-2xl" />;
  }
  return (
    <Image
      src={src}
      alt=""
      width={80}
      height={80}
      className="size-20 shrink-0 rounded-2xl object-cover"
      unoptimized
      onError={() => setFailed(true)}
    />
  );
}
