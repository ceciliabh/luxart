import Image from "next/image";
import Link from "next/link";
import { storeConfig } from "@/lib/store-config";
import { formatPrice, type Product } from "@/lib/products";

const categoryLinks = [
  { label: "Nueva colección", href: "/coleccion" },
  { label: "Ropa", href: "/coleccion?categoria=Ropa" },
  { label: "Calzado", href: "/coleccion?categoria=Calzado" },
  { label: "Accesorios", href: "/coleccion?categoria=Accesorios" },
];

export function StoreHeader() {
  return (
    <>
      <div className="announcement-bar">{storeConfig.announcement}</div>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label={`${storeConfig.brandName}, inicio`}>
          {storeConfig.brandName}
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          {categoryLinks.map((item) => (
            <Link key={item.label} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="search-link" href="/coleccion#catalogo" aria-label="Buscar productos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.4" /><path d="m15.5 15.5 4.3 4.3" /></svg>
            <span>Buscar</span>
          </Link>
          <Link className="account-link" href="/coleccion">Descubrir <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
    </>
  );
}

export function StoreFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link className="wordmark footer-wordmark" href="/">{storeConfig.brandName}</Link>
          <p>Piezas que acompañan tu estilo, todos los días.</p>
        </div>
        <div className="footer-links">
          <Link href="/coleccion">Colección</Link>
          <Link href="/coleccion?categoria=Ropa">Ropa</Link>
          <Link href="/coleccion?categoria=Calzado">Calzado</Link>
          <Link href="/coleccion?categoria=Accesorios">Accesorios</Link>
        </div>
        <div className="footer-note">
          <span>HECHO PARA DURAR</span>
          <p>Menos prisa. Más intención.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {storeConfig.brandName}</span>
        <span>Ciudad de México · México</span>
      </div>
    </footer>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-image-link" href={`/producto/${product.slug}`} aria-label={`Ver ${product.name}`}>
        <div className="product-image-wrap">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 25vw"
            className="product-image"
            unoptimized
          />
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <span className="product-open" aria-hidden="true">↗</span>
        </div>
      </Link>
      <div className="product-card-info">
        <div>
          <Link className="product-name" href={`/producto/${product.slug}`}>{product.name}</Link>
          <p>{product.category} <span className="dot-separator">·</span> {product.color}</p>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="product-grid">
      {items.map((product) => <ProductCard key={product.slug} product={product} />)}
    </div>
  );
}
