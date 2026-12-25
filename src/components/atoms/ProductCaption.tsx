type ProductCaptionProps = {
  category: string;
  name: string;
  description: string;
  price: string;
};

export function ProductCaption({
  category,
  name,
  description,
  price,
}: ProductCaptionProps) {
  return (
    <div className="product-caption">
      <div className="product-caption__details">
        <span className="product-caption__category">{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <span className="product-caption__price">{price}</span>
    </div>
  );
}
