import { ProductCard, type Product } from "@/components/molecules/ProductCard";

type ProductGridProps = {
  products: Product[];
  addedProductIds: string[];
  onAdd: (product: Product) => void;
};

export function ProductGrid({
  products,
  addedProductIds,
  onAdd,
}: ProductGridProps) {
  return (
    <div className="product-grid" aria-label="Liste des produits">
      {products.slice(0, 2).map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isAdded={addedProductIds.includes(product.id)}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
