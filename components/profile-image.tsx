import Image from "next/image";

type ProfileImageProps =
  | {
      alt: string;
      className?: string;
      initials?: string;
      size?: number;
      src: string;
    }
  | {
      alt?: string;
      className?: string;
      initials?: string;
      size?: number;
      src?: undefined;
    };

export function ProfileImage({
  alt = "Profile image placeholder for Hsiang-Chih Chen",
  className = "",
  initials = "HC",
  size = 224,
  src,
}: ProfileImageProps) {
  const frameClasses = [
    "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-muted text-4xl font-semibold text-accent shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      aria-label={src ? undefined : alt}
      className={frameClasses}
      role={src ? undefined : "img"}
      style={{ height: size, width: size }}
    >
      {src ? (
        <Image
          alt={alt}
          className="h-full w-full object-cover"
          height={size}
          priority
          src={src}
          width={size}
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}
