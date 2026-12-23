import Image from "next/image";

export default function Photo({
  src,
  alt,
  className = "",
  ratio = "aspect-[4/3]",
  priority = false,
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  return (
    <div className={`${ratio} rounded-2xl overflow-hidden relative ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{ objectFit: "cover", objectPosition }}
      />
    </div>
  );
}
