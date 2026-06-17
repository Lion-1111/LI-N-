import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ArrowLeft, Check } from 'lucide-react';

export const Route = createFileRoute('/checkout')({
  component: Checkout,
});

function Checkout() {
  const { items, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
    shipping_city: '',
    shipping_state: '',
    shipping_zip: '',
    notes: '',
  });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const num = `LON-${Date.now().toString().slice(-6)}`;

    // Simulación del procesamiento del pago/pedido (Sin base44)
    await new Promise(resolve => setTimeout(resolve, 1500));

    setOrderNumber(num);
    clearCart();
    setSuccess(true);
    setLoading(false);
  };

  if (items.length === 0 && !success) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <div className="flex flex-col items-center justify-center py-32">
          <p className="font-display font-black text-3xl text-black/20 uppercase mb-6">CARRITO VACÍO</p>
          <Link to="/catalogo" className="font-heading font-bold text-sm tracking-widest underline uppercase hover:text-black/60 transition-colors">
            Ir al catálogo
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
          <div className="w-16 h-16 bg-black flex items-center justify-center mb-8">
            <Check size={28} className="text-white" />
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl uppercase mb-3">¡PEDIDO CONFIRMADO!</h1>
          <p className="font-body text-black/50 mb-2">Número de pedido:</p>
          <p className="font-heading font-black text-2xl mb-8">{orderNumber}</p>
          <p className="font-body text-black/50 text-sm max-w-sm mb-10">
            Recibirás un correo con los detalles de tu pedido. Pronto nos pondremos en contacto contigo.
          </p>
          <Link
            to="/"
            className="bg-black text-white font-heading font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-black/80 transition-colors"
          >
            VOLVER A LA TIENDA
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12">
        <button onClick={() => window.history.back()} className="inline-flex items-center gap-2 font-heading text-xs tracking-widest text-black/40 hover:text-black uppercase mb-10 cursor-pointer">
          <ArrowLeft size={14} /> VOLVER
        </button>
        <h1 className="font-display font-black text-5xl sm:text-6xl uppercase mb-10">CHECKOUT</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-display font-black text-2xl uppercase mb-5 pb-3 border-b border-black/10">DATOS PERSONALES</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { key: 'customer_name', label: 'NOMBRE COMPLETO', required: true },
                  { key: 'customer_email', label: 'CORREO ELECTRÓNICO', type: 'email', required: true },
                  { key: 'customer_phone', label: 'TELÉFONO' },
                ].map(f => (
                  <div key={f.key} className={f.key === 'customer_name' ? 'sm:col-span-2' : ''}>
                    <label className="block font-heading text-xs tracking-widest text-black/40 uppercase mb-2">{f.label}</label>
                    <input
                      type={f.type || 'text'}
                      required={f.required}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => set(f.key, e.target.value)}
                      className="w-full border border-black/20 px-4 py-3 font-body text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display font-black text-2xl uppercase mb-5 pb-3 border-b border-black/10">DIRECCIÓN DE ENVÍO</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { key: 'shipping_address', label: 'DIRECCIÓN', required: true, full: true },
                  { key: 'shipping_city', label: 'CIUDAD', required: true },
                  { key: 'shipping_state', label: 'ESTADO', required: true },
                  { key: 'shipping_zip', label: 'CÓDIGO POSTAL', required: true },
                ].map(f => (
                  <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="block font-heading text-xs tracking-widest text-black/40 uppercase mb-2">{f.label}</label>
                    <input
                      type="text"
                      required={f.required}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => set(f.key, e.target.value)}
                      className="w-full border border-black/20 px-4 py-3 font-body text-sm focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-heading text-xs tracking-widest text-black/40 uppercase mb-2">NOTAS DEL PEDIDO (OPCIONAL)</label>
              <textarea
                value={form.notes}
                onChange={e => set('notes', e.target.value)}
                rows={3}
                className="w-full border border-black/20 px-4 py-3 font-body text-sm focus:outline-none focus:border-black transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white font-heading font-black text-sm tracking-widest uppercase py-5 hover:bg-black/80 transition-colors disabled:opacity-50"
            >
              {loading ? 'PROCESANDO...' : 'CONFIRMAR PEDIDO'}
            </button>
          </form>

          {/* Order Summary */}
          <div>
            <div className="border border-black/10 p-6 sticky top-20">
              <h2 className="font-display font-black text-xl uppercase mb-5">TU PEDIDO</h2>
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.cartItemId} className="flex gap-3">
                    <div className="w-14 h-14 bg-neutral-100 flex-shrink-0 overflow-hidden">
                      {item.image
                        ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center"><span className="text-gray-300 text-xs font-display font-black">LØN</span></div>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-xs uppercase leading-tight truncate">{item.name}</p>
                      {item.size && <p className="font-body text-xs text-black/40">Talla: {item.size}</p>}
                      <p className="font-body text-xs text-black/40">x{item.quantity}</p>
                    </div>
                    <span className="font-heading font-bold text-sm flex-shrink-0">${(item.price * item.quantity).toLocaleString('en-US')}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-black/10 pt-4 space-y-2">
                <div className="flex justify-between font-body text-sm">
                  <span className="text-black/50">Envío</span>
                  <span className="text-green-600 font-semibold">GRATIS</span>
                </div>
                <div className="flex justify-between font-heading font-black text-xl pt-2 border-t border-black/10">
                  <span>TOTAL</span>
                  <span>${total.toLocaleString('en-US')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
