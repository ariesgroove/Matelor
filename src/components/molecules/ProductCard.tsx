import { ProductCaption } from "@/components/atoms/ProductCaption";
import { ProductImage } from "@/components/atoms/ProductImage";
import { ArrowIcon } from "@/components/atoms/ArrowIcon";

export type Product = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  price: number;
  priceLabel: string;
  image: string;
  imageAlt: string;
  color: string;
};

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
  isAdded: boolean;
};

export function ProductCard({ product, onAdd, isAdded }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__visual">
        <ProductImage
          src={product.image}
          alt={product.imageAlt}
          eager={product.number === "01"}
        />
        <span className="product-card__number">{product.number} / 02</span>
        <span className="product-card__tag">Eau de parfum</span>
      </div>
      <ProductCaption
        category={product.category}
        name={product.name}
        description={product.description}
        price={product.priceLabel}
      />
      <button
        className={`product-card__action${isAdded ? " is-added" : ""}`}
        type="button"
        onClick={() => onAdd(product)}
        aria-label={`${isAdded ? "Ajouter encore" : "Ajouter"} ${product.name} au panier`}
      >
        <span>{isAdded ? "Ajouté au panier" : "Ajouter au panier"}</span>
        <ArrowIcon />
      </button>
    </article>
  );
}
