import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Recycle, Heart, Tag } from 'lucide-react';

export function SecondHandSection() {
  return (
    <section className="bg-[#f3ebe0] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
                alt="Ropa de segunda mano"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-black text-white px-5 py-3">
              <span className="font-display font-black text-lg uppercase tracking-wider">Segunda Mano</span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Recycle size={16} className="text-black/40" />
              <p className="font-heading text-xs tracking-[0.3em] text-black/40 uppercase">Moda Circular</p>
            </div>
            <h2 className="font-display font-black uppercase leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              ROPA DE<br />SEGUNDA<br />MANO
            </h2>
            <p className="font-body text-black/60 text-base leading-relaxed mb-4 max-w-md">
              Creemos que la moda no tiene fecha de caducidad. Cada pieza tiene una historia — y merece una segunda oportunidad. Encuentra ropa, calzado y accesorios de marcas premium en excelente estado, a precios que hacen sentido.
            </p>
            <p className="font-body text-black/60 text-base leading-relaxed mb-8 max-w-md">
              Menos desperdicio. Más estilo. Comprar de segunda mano es el movimiento más inteligente —y más responsable— que puedes hacer hoy.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                { icon: Tag, text: 'Precios hasta 70% más bajos que el original' },
                { icon: Recycle, text: 'Contribuyes a reducir el desperdicio textil' },
                { icon: Heart, text: 'Piezas revisadas y en excelente estado' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={15} className="text-black flex-shrink-0" />
                  <span className="font-body text-sm text-black/70">{text}</span>
                </div>
              ))}
            </div>

            <Link
              to="/catalogo"
              className="inline-flex items-center gap-3 bg-black text-white font-heading font-bold text-sm tracking-widest uppercase px-8 py-4 hover:bg-black/80 transition-colors"
            >
              EXPLORAR SEGUNDA MANO
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
