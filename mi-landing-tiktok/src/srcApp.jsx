import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  TrendingUp, 
  Smartphone, 
  FileText, 
  Zap, 
  ShieldCheck, 
  Globe, 
  PlayCircle,
  ArrowRight,
  Gift,
  Plus,
  ChevronLeft,
  ChevronRight,
  Star,
  User
} from 'lucide-react';

const App = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // URL del video de ejemplo (puedes reemplazarla por la tuya de YouTube, Vimeo o un archivo directo)
  const videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4"; 

  useEffect(() => {
    setIsVisible(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const carouselItems = [
    {
      title: "Panel de Monetización",
      tag: "Cuenta France",
      img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
      desc: "Resultados reales de cuentas entregadas este mes."
    },
    {
      title: "Contenido Viral",
      tag: "Pack de Videos",
      img: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&q=80&w=800",
      desc: "Clips de alta calidad listos para captar audiencia."
    },
    {
      title: "Estrategia de Crecimiento",
      tag: "PDF Guide",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      desc: "Aprende el método exacto paso a paso."
    }
  ];

  const testimonials = [
    {
      name: "Marcos Rodríguez",
      role: "Creador desde Colombia",
      text: "Increíble. En menos de 48h ya tenía mi cuenta francesa activa. El pack de videos me ahorra horas de edición. Ya cobré mis primeros 120€.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Elena García",
      role: "Emprendedora Digital",
      text: "Tenía miedo de los baneos por estar en LATAM, pero la guía técnica lo explica todo perfecto. La cuenta funciona 10/10.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Javier Sanz",
      role: "Canal Automatizado",
      text: "El soporte VIP es lo mejor. Me ayudaron a configurar el método de retiro sin problemas. El ROI fue inmediato.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"
    }
  ];

  const valueStack = [
    { 
      item: "Cuenta TikTok France (Programa de Recompensas)", 
      value: "197€",
      desc: "Acceso total a una cuenta verificada con región Francia para cobrar por visualizaciones."
    },
    { 
      item: "Pack +500 Videos Virales (Sin Copyright)", 
      value: "97€",
      desc: "Biblioteca de contenido curado y listo para publicar, optimizado para retención masiva."
    },
    { 
      item: "Guía PDF: Dominando el Algoritmo", 
      value: "47€",
      desc: "Estrategias de crecimiento acelerado y configuración técnica para evitar baneos."
    },
    { 
      item: "Soporte VIP Personalizado (1 mes)", 
      value: "49€",
      desc: "Resolución de dudas técnica y acompañamiento directo para asegurar tu primera monetización."
    },
  ];

  const benefits = [
    "Monetización activada desde el día 1",
    "Contenido de alta retención incluido",
    "Métodos de retiro seguros desde LATAM/España",
    "Guía de configuración de cuenta paso a paso",
    "Acceso a grupo VIP de soporte"
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center font-black italic">T</div>
            <span className="font-bold text-xl tracking-tight">TIK<span className="text-pink-500">PRO</span></span>
          </div>
          <a 
            href="#oferta" 
            className="hidden md:block bg-white text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-cyan-400 transition-colors"
          >
            Empezar Ahora
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px]" />

        <div className={`max-w-5xl mx-auto text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 border border-gray-700 text-cyan-400 text-sm font-medium mb-6">
            <Zap size={16} fill="currentColor" />
            <span>Cupos limitados para cuentas verificadas</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Monetiza en <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">TikTok France</span> <br /> 
            sin vivir en Europa
          </h1>
          
          <p className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed">
            Te entregamos la cuenta, los videos y la estrategia. Tú solo encárgate de subir el contenido y cobrar.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <a 
              href="#oferta" 
              className="w-full md:w-auto px-10 py-5 bg-white text-black text-lg font-bold rounded-2xl hover:bg-cyan-400 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Obtener mi Pack Completo <ArrowRight size={20} />
            </a>
            <p className="text-gray-500 text-sm">Pago único. Sin suscripciones.</p>
          </div>
        </div>
      </header>

      {/* Carrusel de Imágenes */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <div className="relative group rounded-[32px] overflow-hidden bg-gray-900 border border-gray-800 shadow-2xl">
          <div className="relative h-[400px] md:h-[500px]">
            {carouselItems.map((item, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="relative z-10 p-8 md:p-12 text-center max-w-2xl">
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-400 text-black text-xs font-black uppercase mb-4">
                    {item.tag}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-lg md:text-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition opacity-0 group-hover:opacity-100">
            <ChevronLeft size={32} />
          </button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition opacity-0 group-hover:opacity-100">
            <ChevronRight size={32} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {carouselItems.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`w-2 h-2 rounded-full transition-all ${i === currentSlide ? 'bg-cyan-400 w-8' : 'bg-gray-600'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Seccion Informativa con VIDEO */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8 leading-tight">
              ¿Por qué necesitas una <br />
              <span className="text-cyan-400 italic font-black">Cuenta Francesa?</span>
            </h2>
            <ul className="space-y-4 text-left">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-300 text-lg">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-400 to-pink-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
            <div className="relative bg-gray-900 rounded-3xl p-2 border border-gray-700 shadow-2xl">
               <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
                  <video className="w-full h-full object-cover" autoPlay loop muted playsInline src={videoUrl}>
                    Tu navegador no soporta el video.
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-left pointer-events-none">
                    <div className="h-10 w-full bg-cyan-400/20 backdrop-blur-sm rounded-xl border border-cyan-400/50 flex items-center justify-center font-bold text-cyan-400 gap-2">
                      <Zap size={16} fill="currentColor" />
                      Fond Créateurs: Activé ✅
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Value Stack Section */}
      <section id="oferta" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 border-2 border-cyan-400/30 rounded-[40px] overflow-hidden relative shadow-2xl shadow-cyan-500/10">
            <div className="absolute top-0 right-0 bg-pink-500 text-white font-black px-8 py-3 rounded-bl-3xl text-sm uppercase tracking-tighter z-10 animate-pulse">
              ¡Mejor Valor!
            </div>

            <div className="p-8 md:p-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center uppercase tracking-tighter italic">Tu libertad financiera empieza aquí</h2>
              
              <div className="space-y-6 mb-12">
                {valueStack.map((v, i) => (
                  <div key={i} className="flex justify-between items-start py-4 border-b border-gray-800 last:border-0">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-3">
                        <Plus size={16} className="text-cyan-400 flex-shrink-0" />
                        <span className="text-gray-100 font-bold text-lg">{v.item}</span>
                      </div>
                      <p className="text-gray-500 text-sm ml-7">{v.desc}</p>
                    </div>
                    <span className="text-gray-600 line-through font-mono text-lg ml-4">{v.value}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center py-6 text-xl font-bold text-cyan-400 bg-cyan-400/5 px-6 rounded-2xl border border-cyan-400/20 mt-8">
                  <span className="tracking-tight text-left font-black uppercase italic">VALOR TOTAL DE TODO EL PACK:</span>
                  <span className="line-through text-gray-500">390€</span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-400 mb-2 uppercase tracking-widest text-sm font-bold italic">Obtén acceso inmediato por solo:</p>
                <div className="flex items-center justify-center gap-4 mb-8">
                  <span className="text-7xl md:text-9xl font-black text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-600">27€</span>
                </div>
                <button className="w-full py-6 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-black text-2xl rounded-2xl shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:shadow-cyan-400/60 transition-all transform hover:scale-[1.03] active:scale-95 mb-4">
                  QUIERO MI PACK AHORA
                </button>
                <div className="flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
                  <span className="flex items-center gap-1"><ShieldCheck size={16} /> Pago Seguro</span>
                  <span className="flex items-center gap-1"><Smartphone size={16} /> Entrega Inmediata</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS (Área seleccionada por el usuario) */}
      <section className="py-24 px-6 bg-black relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase italic mb-4">Lo que dicen nuestros <span className="text-cyan-400">miembros VIP</span></h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} fill="#22d3ee" className="text-cyan-400" size={24} />)}
              <span className="ml-3 text-gray-400 font-bold italic text-lg">+1,200 Estudiantes Satisfechos</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-900/50 border border-gray-800 p-8 rounded-[32px] hover:border-cyan-400/50 transition-colors group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-pink-500/30">
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-tight">{t.name}</h4>
                    <p className="text-pink-500 text-xs font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="#22d3ee" className="text-cyan-400" />)}
                </div>

                <p className="text-gray-400 italic leading-relaxed">"{t.text}"</p>
                
                <div className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase text-gray-600 tracking-widest border-t border-gray-800 pt-4">
                  <ShieldCheck size={12} className="text-green-500" /> Comprador Verificado
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-cyan-400 to-pink-500">
              <div className="px-8 py-3 bg-black rounded-full text-sm font-bold text-gray-400 flex items-center gap-3">
                <User className="text-cyan-400" size={18} /> Únete a la comunidad más grande de monetización en LATAM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center border-t border-gray-900 text-gray-600 text-sm">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center font-black italic text-[10px]">T</div>
          <span className="font-bold text-gray-500 tracking-tighter uppercase">TikPro France</span>
        </div>
        <p className="mb-2">© 2024 TikPro France Services. No estamos afiliados a TikTok Inc. o Meta.</p>
        <div className="flex justify-center gap-6 text-[10px] uppercase font-bold tracking-widest text-gray-800">
          <a href="#" className="hover:text-cyan-400">Privacidad</a>
          <a href="#" className="hover:text-cyan-400">Términos</a>
          <a href="#" className="hover:text-cyan-400">Soporte</a>
        </div>
      </footer>
    </div>
  );
};

export default App;