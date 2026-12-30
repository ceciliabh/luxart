import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductOptions } from "@/components/product-options";
import { ProductGrid } from "@/components/storefront";
import { formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Producto" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedProducts = products.filter(
    (item) => item.slug !== product.slug && item.category === product.category,
  ).slice(0, 3);

  return (
    <main className="product-page">
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link href="/">Inicio</Link><span>/</span>
        <Link href="/coleccion">Colección</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="product-detail">
        <div className="product-gallery">
          <div className="gallery-main">
            <Image src={product.gallery[0]} alt={product.name} fill sizes="(max-width: 760px) 100vw, 58vw" priority unoptimized />
            <span className="gallery-count">01 / 03</span>
          </div>
          <div className="gallery-secondary">
            {product.gallery.slice(1).map((image, index) => (
              <div className="gallery-small" key={image}>
                <Image src={image} alt={`${product.name}, vista ${index + 2}`} fill sizes="(max-width: 760px) 48vw, 28vw" unoptimized />
              </div>
            ))}
          </div>
        </div>
        <section className="product-information">
          <p className="eyebrow">{product.category.toUpperCase()} <span className="dot-separator">·</span> PIEZA ESENCIAL</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)} <span>MXN</span></p>
          <div className="detail-rule" />
          <p className="detail-description">{product.description}</p>
          <ProductOptions product={product} />
          <div className="detail-rule" />
          <div className="details-heading">Detalles de la pieza <span aria-hidden="true">+</span></div>
          <ul className="detail-list">
            {product.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <Link className="detail-back-link" href="/coleccion">Seguir explorando <span>↗</span></Link>
        </section>
      </div>
      <section className="section related-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TAMBIÉN TE PUEDE GUSTAR</p>
            <h2>Completa tu selección</h2>
          </div>
          <Link className="text-link" href="/coleccion">Ver todo <span>↗</span></Link>
        </div>
        <ProductGrid items={relatedProducts.length ? relatedProducts : products.filter((item) => item.slug !== product.slug).slice(0, 3)} />
      </section>
    </main>
  );
}

function ProductLoading() {
  return (
    <main className="product-page product-loading" aria-label="Cargando producto" aria-busy="true">
      <div className="loading-product-image" />
      <div className="loading-product-copy">
        <div /><div /><div /><div />
      </div>
    </main>
  );
}
