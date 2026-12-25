interface ResponsiveImageProps {
  smallImage: string;
  largeImage: string;
  alt: string;
  className?: string;
  breakpoint?: number; // optional: defaults to 768px
}

export default function ResponsiveImage({
  smallImage,
  largeImage,
  alt,
  className = "",
  breakpoint = 768,
}: ResponsiveImageProps) {
  return (
    <picture>
      {/* Uses largeImage when screen width is 768px or wider */}
      <source media={`(min-width: ${breakpoint}px)`} srcSet={largeImage} />
      {/* Fallback / mobile image */}
      <img src={smallImage} alt={alt} className={className} />
    </picture>
  );
}
