import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LIØN & † — Selecciona Categoría" },
    ],
  }),
  component: CategorySelection,
});

const columns = [
  {
    title: "HOMBRE",
    subtitle: "STREETWEAR · PATADAS · ENCAJAS",
    image: null,
    filter: "hombre",
    color: "gold",
  },
  {
    title: "MUJER",
    subtitle: "EDITORIAL · ACCESORIOS · ASPECTO",
    image: "https://images.unsplash.com/photo-1581338834647-b0fb40704e21?w=1200&q=90",
    filter: "mujer",
    color: "white",
  },
  {
    title: "TODO",
    subtitle: "SIN FILTROS · DROP COMPLETO",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=90",
    filter: "",
    color: "white",
  },
];

function CategorySelection() {
  return (
    <div className="bg-[#050505] min-h-screen flex flex-col font-sans text-white overflow-hidden">
      {/* ══════════ HEADER ══════════ */}
      <header className="absolute top-0 w-full z-50 flex flex-col md:flex-row items-center justify-between px-8 py-8">
        <div className="flex items-center gap-16 w-full md:w-auto justify-between md:justify-start">
          <Link 
            to="/" 
            className="text-2xl tracking-widest text-[#C5A059] flex items-center" 
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            LIØN &<span className="text-xl ml-1">†</span>
          </Link>
          <span className="hidden md:block text-[10px] tracking-[0.4em] uppercase text-white/30">
            SELECCIONA UNA CATEGORÍA
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-10 text-[10px] tracking-[0.3em] font-medium uppercase text-white/40">
          <Link to="/catalogo" search={{ categoria: "hombre" }} className="hover:text-white transition-colors">HOMBRE</Link>
          <Link to="/catalogo" search={{ categoria: "mujer" }} className="hover:text-white transition-colors">MUJER</Link>
          <Link to="/catalogo" search={{ categoria: "ninos" }} className="hover:text-white transition-colors">NIÑOS</Link>
          <Link to="/catalogo" search={{ categoria: "accesorios" }} className="hover:text-white transition-colors">ACCESORIOS</Link>
          <Link to="/catalogo" className="text-[#C5A059] hover:text-white transition-colors">OFERTAS</Link>
        </nav>
      </header>

      {/* ══════════ COLUMNS ══════════ */}
      <div className="flex-1 flex flex-col md:flex-row mt-24 md:mt-0">
        {columns.map((col, i) => (
          <Link
            key={col.title}
            to="/catalogo"
            search={col.filter ? { categoria: col.filter as any } : {}}
            className="group relative flex-1 min-h-[40vh] md:min-h-screen overflow-hidden border-b md:border-b-0 border-[#1a1a1a] last:border-0 flex flex-col justify-end"
          >
            {/* Background */}
            {col.image ? (
              <>
                <div className="absolute inset-0 bg-[#050505]" />
                <motion.img
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  src={col.image}
                  alt={col.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-[0.65] group-hover:opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
              </>
            ) : (
              <div className="absolute inset-0 bg-[#050505] transition-colors duration-700 group-hover:bg-[#0a0a0a]" />
            )}

            {/* Top Text for Center Column */}
            {i === 1 && (
              <div className="absolute top-28 left-0 w-full text-center z-10 hidden md:block">
                <span className="text-[9px] tracking-[0.5em] text-white/40 uppercase">
                  ¿CÓMO QUIERES EXPLORAR?
                </span>
              </div>
            )}

            {/* Gold Target Icon for First Column */}
            {!col.image && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border border-[#C5A059]/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
                </div>
              </div>
            )}

            {/* Bottom Content Area */}
            <div className="relative z-10 p-10 md:p-14 w-full">
              {/* Separator Line */}
              <div className="w-full h-px bg-white/10 mb-6 group-hover:bg-white/20 transition-colors duration-500" />
              
              <p className={`text-[9px] tracking-[0.3em] uppercase mb-4 ${col.color === 'gold' ? 'text-white/40' : 'text-white/40'}`}>
                {col.subtitle}
              </p>
              
              <h2
                className={`text-5xl md:text-7xl font-normal tracking-tight transition-transform duration-700 group-hover:-translate-y-2 ${col.color === 'gold' ? 'text-white' : 'text-white'}`}
                style={{ fontFamily: "'Playfair Display', 'Times New Roman', serif" }}
              >
                {col.title}
              </h2>
              
              {/* EXPLORAR label for the first column */}
              {col.color === 'gold' && (
                <div className="flex items-center gap-4 mt-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-6 h-px bg-[#C5A059]" />
                  <span className="text-[9px] tracking-[0.4em] text-[#C5A059] uppercase font-bold">
                    EXPLORAR
                  </span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
