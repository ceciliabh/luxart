export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6 text-stone-950 dark:bg-stone-950 dark:text-stone-50">
      <section className="w-full max-w-3xl rounded-3xl border border-stone-200 bg-white p-10 shadow-sm sm:p-16 dark:border-stone-800 dark:bg-stone-900">
        <p className="text-xs font-semibold tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
          Plataforma SaaS multi-tenant
        </p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
          Fashion SaaS
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg dark:text-stone-300">
          Infraestructura para crear y administrar tiendas independientes de ropa, calzado y
          accesorios.
        </p>
        <div className="mt-10 inline-flex rounded-full border border-stone-200 px-4 py-2 text-sm text-stone-600 dark:border-stone-700 dark:text-stone-300">
          Base inicial de la plataforma
        </div>
      </section>
    </main>
  );
}
