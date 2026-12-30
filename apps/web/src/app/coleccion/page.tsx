import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "Colección",
  description: "Explora ropa, calzado y accesorios de nuestra selección de temporada.",
};

type CollectionSearchParams = Promise<{ categoria?: string | string[] }>;

export default function CollectionPage({
  searchParams,
}: {
  searchParams: CollectionSearchParams;
}) {
  return (
    <main className="collection-page">
      <section className="collection-intro">
        <p className="eyebrow">LA SELECCIÓN ACTUAL</p>
        <h1>Piezas para<br /><em>todos tus días.</em></h1>
        <p>Formas sencillas, materiales naturales y detalles que hacen la diferencia.</p>
      </section>
      <Suspense fallback={<CatalogLoading />}>
        <CollectionCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function CollectionCatalog({ searchParams }: { searchParams: CollectionSearchParams }) {
  const params = await searchParams;
  const category = Array.isArray(params.categoria) ? params.categoria[0] : params.categoria;

  return (
    <section id="catalogo" className="collection-content" aria-label="Catálogo de productos">
      <Catalog key={category ?? "all"} initialCategory={category} />
    </section>
  );
}

function CatalogLoading() {
  return (
    <section className="collection-content catalog-loading" aria-label="Cargando catálogo" aria-busy="true">
      <div className="loading-toolbar" />
      <div className="loading-grid">
        {[0, 1, 2, 3].map((item) => <div className="loading-card" key={item} />)}
      </div>
    </section>
  );
}

