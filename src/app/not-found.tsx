import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <p className="font-mono text-sm text-muted">Error 404</p>
      <h1 className="headline mt-3 text-4xl">Página no encontrada</h1>
      <Link href="/" className="mt-6 font-sans text-sm font-semibold text-brand">Volver a la portada →</Link>
    </main>
  );
}
