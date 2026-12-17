import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container max-w-2xl py-24 text-center">
      <p className="font-mono text-sm text-muted">Error 404</p>
      <h1 className="headline mt-3 text-4xl">No encontramos esta página</h1>
      <p className="dek mt-3 text-lg">La nota pudo haberse movido o la dirección es incorrecta.</p>
      <form action="/buscar" className="mx-auto mt-8 flex max-w-md gap-2"><input name="q" className="input" placeholder="Buscar noticias" aria-label="Buscar" /><button className="btn-primary">Buscar</button></form>
      <Link href="/" className="mt-6 inline-block font-sans text-sm font-semibold text-brand">Volver a la portada →</Link>
    </div>
  );
}
