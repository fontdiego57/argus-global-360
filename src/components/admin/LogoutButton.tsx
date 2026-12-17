"use client";
export default function LogoutButton() {
  return (
    <button className="meta hover:text-ink" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); location.href = "/admin/login"; }}>
      Cerrar sesión
    </button>
  );
}
