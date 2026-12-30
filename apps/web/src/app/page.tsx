import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/storefront";
import { products } from "@/lib/products";
import { storeConfig } from "@/lib/store-config";

const categoryStories = [
  {
    title: "Ropa",
    subtitle: "Texturas suaves, siluetas libres.",
    href: "/coleccion?categoria=Ropa",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
    className: "category-fashion",
  },
  {
    title: "Accesorios",
    subtitle: "Pequeños detalles, gran presencia.",
    href: "/coleccion?categoria=Accesorios",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
    className: "category-accessories",
  },
  {
    title: "Calzado",
    subtitle: "Hecho para seguir tu ritmo.",
    href: "/coleccion?categoria=Calzado",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=85",
    className: "category-shoes",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <Image
          className="hero-image"
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90"
          alt="Editorial de moda con prendas en tonos naturales"
          fill
          priority
          sizes="100vw"
          unoptimized
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">NUEVA COLECCIÓN · 01 / 26</p>
          <h1>Viste tu<br /><em>esencia.</em></h1>
          <p className="hero-description">Piezas que acompañan tu estilo,<br className="desktop-break" /> todos los días.</p>
          <Link className="button button-light" href="/coleccion">Descubrir colección <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-caption"><span>01</span><span>LA CALMA DE LO NATURAL</span></div>
        <div className="hero-vertical">{storeConfig.brandName} · TEMPORADA ACTUAL</div>
      </section>

      <section className="section section-featured">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PIEZAS PARA QUEDARSE</p>
            <h2>Favoritos de la temporada</h2>
          </div>
          <Link className="text-link" href="/coleccion">Ver toda la colección <span>↗</span></Link>
        </div>
        <ProductGrid items={products.slice(0, 4)} />
      </section>

      <section className="category-section">
        <div className="section-heading category-heading">
          <div>
            <p className="eyebrow">ENCUENTRA TU ESENCIAL</p>
            <h2>Una selección con intención.</h2>
          </div>
          <p className="category-intro">Diseño atemporal, texturas honestas<br className="desktop-break" /> y espacio para sentirte tú.</p>
        </div>
        <div className="category-grid">
          {categoryStories.map((item, index) => (
            <Link className={`category-card ${item.className}`} href={item.href} key={item.title}>
              <Image src={item.image} alt="" fill sizes="(max-width: 680px) 100vw, 33vw" unoptimized />
              <span className="category-overlay" />
              <span className="category-number">0{index + 1}</span>
              <span className="category-copy">
                <span className="category-title">{item.title}</span>
                <span>{item.subtitle}</span>
              </span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="editorial-band">
        <div className="editorial-copy">
          <p className="eyebrow">EL VALOR DE LO ESENCIAL</p>
          <h2>Hecho para vivirlo.<br /><em>Hecho para durar.</em></h2>
          <p>Creemos en un guardarropa que se construye con calma: piezas honestas, cómodas y fáciles de hacer tuyas.</p>
          <Link className="text-link" href="/coleccion">Conoce la colección <span>↗</span></Link>
        </div>
        <div className="editorial-image">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1300&q=85"
            alt="Prendas cuidadosamente seleccionadas en una paleta natural"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            unoptimized
          />
          <span className="image-note">MATERIALES PARA SENTIR</span>
        </div>
      </section>
    </main>
  );
}
