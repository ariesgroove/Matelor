import { describe, expect, it } from "vitest";
import { products } from "@/data/products";

describe("product collection", () => {
  it("never contains more than two products", () => {
    expect(products.length).toBeLessThanOrEqual(2);
  });

  it("provides an image, alt text, caption, and price for each product", () => {
    for (const product of products) {
      expect(product.image).toBeTruthy();
      expect(product.imageAlt).toBeTruthy();
      expect(product.name).toBeTruthy();
      expect(product.priceLabel).toBeTruthy();
    }
  });
});
