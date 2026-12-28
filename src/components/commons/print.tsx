import Image from "next/image";

// One instant photo. Light falls from the left, so its shadow falls right.
export function Print({
  src,
  alt,
  caption,
  small,
  eager,
  className = "",
  photoClass = "",
}: {
  src: string;
  alt: string;
  /** Without one, the bottom edge stays blank. */
  caption?: string;
  small?: boolean;
  /** For photos visible as soon as the page opens. */
  eager?: boolean;
  /** Tilt, size and place. */
  className?: string;
  /** Shape and crop. */
  photoClass?: string;
}) {
  return (
    <figure
      className={`rounded bg-[#fdfdf9] text-[#0d1a12] shadow-[0_1px_2px_#14231a40,18px_26px_34px_#14231a4d] ${small ? "px-3 pt-3 pb-12" : "px-[clamp(14px,1.4vw,20px)] pt-[clamp(14px,1.4vw,20px)]"} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={640}
        height={853}
        unoptimized
        loading={eager ? "eager" : "lazy"}
        className={`w-full rounded-xs object-cover ${photoClass}`}
      />
      {caption && (
        <figcaption className="px-1 pt-4 pb-6 text-center text-[1.0625rem] leading-snug font-medium">{caption}</figcaption>
      )}
    </figure>
  );
}
