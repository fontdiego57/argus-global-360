"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-muted">Error</p>
      <h1 className="headline mt-3 text-3xl">Algo salió mal al cargar esta página</h1>
      <p className="dek mt-3">Nuestro equipo ya fue notificado. Puedes intentarlo de nuevo.</p>
      <div className="mt-6 flex gap-3"><button onClick={reset} className="btn-primary">Reintentar</button><a href="/" className="btn-ghost">Portada</a></div>
    </main>
  );
}
