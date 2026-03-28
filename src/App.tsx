/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  MessageCircle, 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Leaf, 
  Flower2, 
  Sprout, 
  Wallet,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WHATSAPP_NUMBER = "51924956262";
const WHATSAPP_LINK = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const PRODUCTS = [
  {
    id: 1,
    name: "Rosas",
    description: "Símbolo universal de amor y belleza. Disponibles en diversos colores vibrantes.",
    uses: "Ornamental, arreglos florales, regalos especiales.",
    price: "S/ 15.00",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Margaritas",
    description: "Flores alegres y resistentes que iluminan cualquier jardín con su sencillez.",
    uses: "Jardines exteriores, macetas, decoración rústica.",
    price: "S/ 10.00",
    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Hortensias",
    description: "Arbustos de flores abundantes y elegantes, ideales para el clima de Cusco.",
    uses: "Semicubierto, jardines amplios, decoración de eventos.",
    price: "S/ 25.00",
    image: "https://images.unsplash.com/photo-1501746734258-dd54996c24aa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Menta",
    description: "Hierba aromática fresca y versátil, esencial en cualquier hogar.",
    uses: "Ornamental, medicinal (digestiva), culinaria.",
    price: "S/ 8.00",
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=800&auto=format&fit=crop"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-bone selection:bg-emerald-custom/20 selection:text-emerald-custom">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bone/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Leaf className="text-emerald-custom w-8 h-8" />
            <span className="text-2xl font-serif font-bold text-emerald-custom tracking-tight">MUNAY</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Inicio', 'Nosotros', 'Catálogo', 'Pagos', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-sm font-medium text-emerald-custom/80 hover:text-emerald-custom transition-colors uppercase tracking-widest"
              >
                {item}
              </button>
            ))}
            <a 
              href={WHATSAPP_LINK("Hola, me gustaría más información sobre sus plantas.")}
              target="_blank"
              rel="no-referrer"
              className="bg-emerald-custom text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-custom/90 transition-all shadow-md hover:shadow-lg"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-emerald-custom" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bone pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {['Inicio', 'Nosotros', 'Catálogo', 'Pagos', 'Contacto'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                  className="text-2xl font-serif text-emerald-custom"
                >
                  {item}
                </button>
              ))}
              <a 
                href={WHATSAPP_LINK("Hola, me gustaría más información sobre sus plantas.")}
                target="_blank"
                rel="no-referrer"
                className="bg-emerald-custom text-white py-4 rounded-xl text-lg font-semibold"
              >
                Contáctanos por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000&auto=format&fit=crop" 
            alt="Vivero en Cusco" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">Vivero en Cusco</span>
            <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 leading-tight">
              Vivero <span className="italic">Munay</span>
            </h1>
            <p className="text-white/90 text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-light">
              Llena tu hogar de vida y color con la esencia de los Andes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('catalogo')}
                className="bg-emerald-custom text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-emerald-custom transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                Ver nuestras plantas
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href={WHATSAPP_LINK("Hola, vengo de la web y me interesa ver su catálogo.")}
                target="_blank"
                rel="no-referrer"
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer"
          onClick={() => scrollToSection('nosotros')}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-24 bg-texture">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop" 
                  alt="Nuestra pasión por las plantas" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-emerald-custom text-white p-8 rounded-2xl shadow-xl hidden lg:block">
                <p className="text-4xl font-serif italic mb-1">Munay</p>
                <p className="text-sm uppercase tracking-widest opacity-80">Amor en Quechua</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-emerald-custom font-semibold tracking-widest uppercase text-sm mb-4 block">Nuestra Historia</span>
              <h2 className="text-4xl md:text-5xl font-serif text-emerald-custom mb-8 leading-tight">
                Cultivando con amor en el corazón de Cusco
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                En <strong>Vivero Munay</strong>, creemos que cada planta cuenta una historia. Ubicados en la histórica ciudad de Cusco, nos dedicamos a cultivar vida y color para transformar tus espacios.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                "Munay" es una palabra quechua que significa <strong>amor</strong>, y es precisamente ese sentimiento el que ponemos en cada semilla, cada riego y cada atención personalizada que brindamos a nuestros clientes.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-light/20 p-3 rounded-xl text-emerald-custom">
                    <Flower2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-custom">Calidad Local</h4>
                    <p className="text-sm text-gray-600">Plantas adaptadas al clima de nuestra región.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-light/20 p-3 rounded-xl text-emerald-custom">
                    <Sprout className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-custom">Asesoría</h4>
                    <p className="text-sm text-gray-600">Te enseñamos cómo cuidar tus plantas con amor.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalogo" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Catálogo</span>
            <h2 className="text-4xl md:text-5xl font-serif text-emerald-custom mb-6">Nuestras Plantas Destacadas</h2>
            <p className="text-gray-600 text-lg">Seleccionamos cuidadosamente cada variedad para asegurar que lleves lo mejor a tu hogar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-bone rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-emerald-custom/5"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-emerald-custom font-bold text-sm">
                    {product.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif text-emerald-custom mb-3">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="mb-6">
                    <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">Usos:</p>
                    <p className="text-xs text-gray-500 italic">{product.uses}</p>
                  </div>
                  <a 
                    href={WHATSAPP_LINK(`Hola, me interesa comprar: ${product.name}.`)}
                    target="_blank"
                    rel="no-referrer"
                    className="w-full bg-emerald-custom text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-custom/90 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Pedir por WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-gray-500 italic mb-6">¿Buscas algo específico? Tenemos más variedades en nuestro vivero físico.</p>
            <a 
              href={WHATSAPP_LINK("Hola, ¿tienen otras variedades de plantas disponibles?")}
              target="_blank"
              rel="no-referrer"
              className="inline-flex items-center gap-2 text-emerald-custom font-bold border-b-2 border-emerald-custom pb-1 hover:text-green-light hover:border-green-light transition-all"
            >
              Consultar catálogo completo
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Payment Section */}
      <section id="pagos" className="py-24 bg-emerald-custom text-white relative overflow-hidden">
        {/* Decorative Leaf */}
        <Leaf className="absolute -top-10 -right-10 w-64 h-64 text-white/5 rotate-45" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Métodos de Pago</h2>
              <p className="text-white/80 text-lg">Facilitamos tu compra con opciones seguras y rápidas.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-3xl flex flex-col items-center text-center"
              >
                <div className="bg-white p-4 rounded-2xl mb-6">
                  <Wallet className="w-10 h-10 text-emerald-custom" />
                </div>
                <h3 className="text-2xl font-serif mb-4">Yape</h3>
                <p className="text-white/70 mb-6">Escanea nuestro QR o usa nuestro número de celular para pagar al instante.</p>
                <div className="bg-white/20 px-6 py-3 rounded-full font-mono text-lg tracking-wider">
                  924 956 262
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-3xl flex flex-col items-center text-center"
              >
                <div className="bg-white p-4 rounded-2xl mb-6">
                  <div className="w-10 h-10 flex items-center justify-center font-bold text-emerald-custom text-2xl">S/</div>
                </div>
                <h3 className="text-2xl font-serif mb-4">Efectivo</h3>
                <p className="text-white/70 mb-6">Puedes pagar en efectivo al momento de recoger tus plantas en nuestro vivero.</p>
                <div className="bg-white/20 px-6 py-3 rounded-full font-medium text-sm uppercase tracking-widest">
                  Pago en Tienda
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 bg-bone">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-emerald-custom font-semibold tracking-widest uppercase text-sm mb-4 block">Contacto</span>
              <h2 className="text-4xl md:text-5xl font-serif text-emerald-custom mb-8">¿Tienes alguna duda?</h2>
              <p className="text-gray-600 text-lg mb-10">Estamos listos para ayudarte a elegir la planta perfecta para tu espacio. ¡Escríbenos o visítanos!</p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="bg-emerald-custom text-white p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold font-bold mb-1">WhatsApp</p>
                    <a href="tel:924956262" className="text-2xl font-serif text-emerald-custom hover:text-green-light transition-colors">924 956 262</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="bg-emerald-custom text-white p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold font-bold mb-1">Ubicación</p>
                    <p className="text-2xl font-serif text-emerald-custom">Cusco, Perú</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="bg-emerald-custom text-white p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold font-bold mb-1">Horario</p>
                    <p className="text-2xl font-serif text-emerald-custom">Lun - Sáb: 8am – 6pm</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[2rem] shadow-xl border border-emerald-custom/5"
            >
              <h3 className="text-3xl font-serif text-emerald-custom mb-6">Envíanos un mensaje</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Nombre</label>
                    <input type="text" className="w-full bg-bone border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-custom transition-all" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Celular</label>
                    <input type="text" className="w-full bg-bone border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-custom transition-all" placeholder="Tu celular" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">Mensaje</label>
                  <textarea rows={4} className="w-full bg-bone border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-custom transition-all" placeholder="¿En qué podemos ayudarte?"></textarea>
                </div>
                <button className="w-full bg-emerald-custom text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-custom/90 transition-all shadow-lg">
                  Enviar Mensaje
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-custom text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 items-center text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
                <Leaf className="w-8 h-8" />
                <span className="text-3xl font-serif font-bold tracking-tight">MUNAY</span>
              </div>
              <p className="text-white/60 max-w-xs mx-auto md:mx-0">
                Llevando la belleza y el amor de la naturaleza a cada rincón de Cusco.
              </p>
            </div>

            <div className="text-center">
              <p className="text-2xl font-serif italic mb-2">"Munay"</p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">Amor en cada planta</p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <p className="text-white/40 text-sm">© 2026 Vivero Munay. Cusco, Perú.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href={WHATSAPP_LINK("Hola Vivero Munay, me gustaría consultar sobre sus plantas.")}
        target="_blank"
        rel="no-referrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-pulse">1</span>
      </motion.a>
    </div>
  );
}
