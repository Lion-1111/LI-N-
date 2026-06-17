import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, Home } from "lucide-react";

export function Cross({ size = 20, color = "currentColor" }: { size?: number, color?: string }) {
  const h = size * 1.45;
  const w = size * 0.40;
  const thick = w * 0.15;
  const crossH = h * 0.3;
  const strokeW = 1.25;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" stroke={color} strokeWidth={strokeW} style={{ display: "inline-flex", alignItems: "center", marginLeft: "0.15em", marginBottom: "0.1em" }}>
      <path d={`M ${(w - thick)/2},0 L ${(w + thick)/2},0 L ${(w + thick)/2},${crossH - thick/2} L ${w},${crossH - thick/2} L ${w},${crossH + thick/2} L ${(w + thick)/2},${crossH + thick/2} L ${(w + thick)/2},${h} L ${(w - thick)/2},${h} L ${(w - thick)/2},${crossH + thick/2} L 0,${crossH + thick/2} L 0,${crossH - thick/2} L ${(w - thick)/2},${crossH - thick/2} Z`} />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center font-black tracking-tighter text-xl">
          LI<span style={{ letterSpacing: "-0.055em" }}>Ø</span>N &nbsp;&amp; <Cross size={18} />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest">
          <Link to="/catalogo" search={{ categoria: "hombre" }} className="hover:opacity-60">
            HOMBRE
          </Link>
          <Link to="/catalogo" search={{ categoria: "mujer" }} className="hover:opacity-60">
            MUJER
          </Link>
          <Link to="/catalogo" search={{ categoria: "ninos" }} className="hover:opacity-60">
            NIÑOS
          </Link>
          <Link to="/catalogo" search={{ categoria: "accesorios" }} className="hover:opacity-60">
            ACCESORIOS
          </Link>
          <Link to="/catalogo" className="hover:opacity-60 text-red-600">
            OFERTAS
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            aria-label="Inicio"
            title="Ir a la tienda"
            className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase border border-black/20 px-3 py-1.5 hover:bg-black hover:text-white hover:border-black transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">INICIO</span>
          </Link>
          <button aria-label="Buscar" className="hover:opacity-60">
            <Search className="w-5 h-5" />
          </button>
          <button aria-label="Carrito" className="hover:opacity-60">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
