import Image from "next/image";

export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  priority = false,
  position = "center",
  sizes = "(max-width: 900px) 100vw, 50vw",
  className = "",
}: {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  position?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </div>
  );
}
