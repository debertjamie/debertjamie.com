import Image from "next/image";

// One instant photo, tilted a little. Light falls from the left, so its shadow falls right.
export function Print({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure
      className={`rotate-3 rounded bg-[#fdfdf9] p-[clamp(14px,1.4vw,20px)] pb-0 text-[#0d1a12] shadow-[0_1px_2px_#14231a40,18px_26px_34px_#14231a4d] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={640}
        height={666}
        unoptimized
        className="aspect-[1/1.04] w-full rounded-xs object-cover object-[60%_62%]"
      />
      <figcaption className="px-1 pt-4 pb-6 text-center text-[1.0625rem] leading-snug font-medium">{caption}</figcaption>
    </figure>
  );
}
