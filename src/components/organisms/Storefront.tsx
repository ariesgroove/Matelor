"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowIcon } from "@/components/atoms/ArrowIcon";
import { BagIcon } from "@/components/atoms/BagIcon";
import { BrandMark } from "@/components/atoms/BrandMark";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { products, type CatalogProduct } from "@/data/products";

export function Storefront() {
  const [bag, setBag] = useState<CatalogProduct[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  function addToBag(product: CatalogProduct) {
    setBag((currentBag) => [...currentBag, product]);
    setIsBagOpen(true);
  }

  const bagTotal = bag.reduce((total, product) => total + product.price, 0);

  return (
    <>
      <div className="announcement">
        <span>Parfums de caractère · Collection Matelor</span>
        <span className="announcement__desktop">Livraison offerte dès 90 €</span>
      </div>

      <header className="site-header">
        <BrandMark />
        <nav className="site-nav" aria-label="Navigation principale">
          <a href="#collection">Nos parfums</a>
          <a href="#histoire">La maison</a>
        </nav>
        <button
          className="bag-button"
          type="button"
          onClick={() => setIsBagOpen(true)}
          aria-label={`Ouvrir le panier, ${bag.length} article${bag.length === 1 ? "" : "s"}`}
        >
          <BagIcon />
          <span className="bag-button__label">Panier</span>
          <span className="bag-button__count">{bag.length}</span>
        </button>
      </header>

      <main>
        <section className="hero" id="accueil" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span /> La maison de parfum</p>
            <h1 id="hero-title">
              L’art du
              <br />
              <em>sillage.</em>
            </h1>
            <p className="hero__description">
              Deux fragrances singulières, imaginées pour faire de chaque
              rencontre un souvenir.
            </p>
            <a className="text-link" href="#collection">
              Découvrir les parfums <ArrowIcon />
            </a>
            <div className="hero__note">
              <span className="hero__note-mark">M.</span>
              <span>
                <strong>Deux créations, une même exigence.</strong>
                <small>Une signature Matelor, à fleur de peau</small>
              </span>
            </div>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero__art-glow" />
            <div className="hero__art-frame">
              <Image
                src="/products/essence-aube.svg"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 640px) 82vw, 40vw"
              />
              <span className="hero__art-label">UNE SIGNATURE MATELOR</span>
            </div>
            <span className="hero__art-index">MATELOR · ÉDITION Nº 01</span>
          </div>
        </section>

        <section className="collection section-shell" id="collection" aria-labelledby="collection-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> La sélection Matelor</p>
              <h2 id="collection-title">Deux parfums.<br className="mobile-break" /> Deux signatures.</h2>
            </div>
            <p className="section-heading__aside">
              Des notes choisies avec soin et des compositions qui racontent
              chacune une histoire.
            </p>
          </div>

          <ProductGrid
            products={products}
            addedProductIds={bag.map((product) => product.id)}
            onAdd={addToBag}
          />
          <div className="collection__hint" aria-hidden="true">
            <span>Faites défiler pour découvrir</span>
            <span className="collection__hint-line" />
            <ArrowIcon />
          </div>
        </section>

        <section className="manifesto" id="histoire" aria-labelledby="manifesto-title">
          <div className="manifesto__symbol" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="manifesto__copy">
            <p className="eyebrow"><span /> La maison Matelor</p>
            <h2 id="manifesto-title">
              Le parfum raconte
              <br />
              <em>ce que les mots taisent.</em>
            </h2>
            <p>
              Nous imaginons des fragrances de caractère, composées avec des
              matières choisies et pensées pour laisser un souvenir délicat.
            </p>
          </div>
          <div className="manifesto__values">
            <div><span>01</span><strong>Des matières nobles</strong></div>
            <div><span>02</span><strong>Des compositions singulières</strong></div>
            <div><span>03</span><strong>Un sillage fait pour durer</strong></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <BrandMark />
        <p>Des parfums pour les beaux jours ordinaires.</p>
        <a href="#accueil">Retour en haut <ArrowIcon direction="down" /></a>
        <span className="site-footer__copyright">© Matelor 2026</span>
      </footer>

      {isBagOpen && (
        <div className="bag-layer">
          <button
            className="bag-layer__backdrop"
            type="button"
            aria-label="Fermer le panier"
            onClick={() => setIsBagOpen(false)}
          />
          <aside className="bag-drawer" aria-label="Votre panier">
            <div className="bag-drawer__header">
              <div>
                <p className="eyebrow"><span /> Votre sélection parfumée</p>
                <h2>Le panier <span>({bag.length})</span></h2>
              </div>
              <button
                type="button"
                className="bag-drawer__close"
                onClick={() => setIsBagOpen(false)}
                aria-label="Fermer le panier"
              >
                ×
              </button>
            </div>
            {bag.length === 0 ? (
              <div className="bag-drawer__empty">
                <BagIcon />
                <p>Votre panier est encore tout léger.</p>
                <button type="button" className="text-link" onClick={() => setIsBagOpen(false)}>
                  Découvrir nos parfums <ArrowIcon />
                </button>
              </div>
            ) : (
              <>
                <ul className="bag-list">
                  {bag.map((product, index) => (
                    <li key={`${product.id}-${index}`}>
                      <span className={`bag-list__swatch bag-list__swatch--${product.id}`} />
                      <span className="bag-list__name">{product.name}</span>
                      <span>{product.priceLabel}</span>
                    </li>
                  ))}
                </ul>
                <div className="bag-drawer__total">
                  <span>Sous-total</span>
                  <strong>{new Intl.NumberFormat("fr-FR").format(bagTotal)} €</strong>
                </div>
                <p className="bag-drawer__note">Livraison offerte · Paiement sécurisé</p>
                <button
                  type="button"
                  className="bag-drawer__continue"
                  onClick={() => setIsBagOpen(false)}
                >
                  Continuer ma visite <ArrowIcon />
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
