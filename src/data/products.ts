import type { Product } from "@/components/molecules/ProductCard";

export const products = [
  {
    id: "aube",
    number: "01",
    name: "Essence Aube",
    category: "Eau de parfum · 50 ml",
    description: "Bergamote lumineuse, jasmin délicat et musc blanc.",
    price: 89,
    priceLabel: "89 €",
    image: "/products/essence-aube.svg",
    imageAlt: "Flacon de parfum Essence Aube, aux reflets dorés et crème",
    color: "Ivoire",
  },
  {
    id: "sillage",
    number: "02",
    name: "Velours Nocturne",
    category: "Eau de parfum · 50 ml",
    description: "Rose veloutée, bois ambré et une pointe de vanille.",
    price: 98,
    priceLabel: "98 €",
    image: "/products/velours-nocturne.svg",
    imageAlt: "Flacon de parfum Velours Nocturne dans des tons prune et ambrés",
    color: "Prune",
  },
] satisfies Product[];

export type CatalogProduct = (typeof products)[number];
