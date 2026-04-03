import Hero from "./components/Hero";
import SobreMi from "./components/SobreMi";
import Practica from "./components/Practica";
import Documentos from "./components/Documentos";
import Galeria from "./components/Galeria";
import Certificaciones from "./components/Certificaciones";
import Blog from "./components/Blog";
import Testimonios from "./components/Testimonios";
import Contacto from "./components/Contacto";
import Chatbot from "./components/Chatbot";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-[#f8fafc] min-h-screen text-slate-800 font-sans selection:bg-indigo-500/30 selection:text-indigo-900 relative overflow-hidden">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/90 backdrop-blur-md shadow-lg border border-slate-200 rounded-2xl px-6 py-3">
          <a href="#" className="text-xl font-bold tracking-tighter text-slate-800 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm">
              FD
            </div>
            Fran
            <span className="text-indigo-600 font-light">Portafolio</span>
          </a>
          <div className="hidden lg:flex gap-6 text-sm font-medium text-slate-600 items-center">
            <a href="#sobre-mi" className="hover:text-indigo-600 transition-colors">Sobre Mí</a>
            <a href="#practica" className="hover:text-indigo-600 transition-colors">Proyectos</a>
            <a href="#documentos" className="hover:text-indigo-600 transition-colors">Documentos</a>
            <a href="#galeria" className="hover:text-indigo-600 transition-colors">Galería</a>
            <a href="#certificaciones" className="hover:text-indigo-600 transition-colors">Certificaciones</a>
            <a href="#blog" className="hover:text-indigo-600 transition-colors">Blog</a>
            <a href="#testimonios" className="hover:text-indigo-600 transition-colors">Testimonios</a>
            <a href="#contacto" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md">Contacto</a>
          </div>
        </div>
      </nav>

      <Hero />
      <SobreMi />
      <Practica />
      <Documentos />
      <Galeria />
      <Certificaciones />
      <Blog />
      <Testimonios />
      <Contacto />
      <Chatbot />
    </main>
  );
}
