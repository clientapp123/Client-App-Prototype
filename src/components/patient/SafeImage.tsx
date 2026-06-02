"use client";

/**
 * SafeImage — a plain <img> that hides itself on load error so a broken
 * image never shows. The parent element is expected to carry a blush
 * gradient background, which then remains visible as the fallback.
 */
export function SafeImage({
  src,
  alt,
  className,
  loading,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}
