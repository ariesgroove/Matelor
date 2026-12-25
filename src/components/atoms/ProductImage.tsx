import Image from "next/image";

type ProductImageProps = {
  src: string;
  alt: string;
  eager?: boolean;
};

export function ProductImage({ src, alt, eager = false }: ProductImageProps) {
  return (
    <div className="product-image__frame">
      <Image
        src={src}
        alt={alt}
        fill
        loading={eager ? "eager" : "lazy"}
        sizes="(max-width: 640px) 82vw, (max-width: 1200px) 42vw, 560px"
      />
    </div>
  );
}
