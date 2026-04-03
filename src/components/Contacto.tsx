import { motion } from "motion/react";
import { MapPin, Mail, Instagram, Linkedin, Youtube, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";

// Custom TikTok Icon since it's not in lucide-react
const TikTokIcon = ({ className = "", size = 24 }: { className?: string, size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://formsubmit.co/ajax/francatonalania@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          Nombre: formData.nombre,
          Email: formData.email,
          Mensaje: formData.mensaje,
          _subject: "Nuevo mensaje desde tu Portafolio Educativo!"
        })
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ nombre: "", email: "", mensaje: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contacto" className="pt-24 pb-8 relative z-10 bg-slate-900 text-white overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid z-0 opacity-5" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-indigo-400 font-bold tracking-widest text-sm uppercase mb-6">
              Contacto
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight">
              Únete a la<br />Revolución Educativa.
            </h2>
            <p className="text-slate-400 text-lg mb-12 max-w-md leading-relaxed">
              ¿Eres una institución, docente o estudiante? Estamos listos para escalar el impacto de la educación y la tecnología.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <MapPin className="text-indigo-400" size={20} />
                <span className="text-lg">Perú</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <Mail className="text-indigo-400" size={20} />
                <a href="mailto:francatonalania@gmail.com" className="text-lg hover:text-indigo-400 transition-colors">
                  francatonalania@gmail.com
                </a>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="https://cal.com/fran-david-caton-alania-4cahl8/15min?overlayCalendar=true" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:-translate-y-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
                Agendar Sesión de 15 min
              </a>
            </div>
          </motion.div>

          {/* Right Column (Form) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-slate-800/30 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-slate-700/50 relative overflow-hidden">
              {/* Success Overlay */}
              {status === "success" && (
                <div className="absolute inset-0 bg-slate-800/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                  <p className="text-slate-300">Gracias por contactarme. Te responderé lo más pronto posible.</p>
                </div>
              )}

              {/* Error Overlay */}
              {status === "error" && (
                <div className="absolute inset-0 bg-slate-800/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mb-4">
                    <AlertCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Hubo un problema</h3>
                  <p className="text-slate-300">No se pudo enviar el mensaje. Por favor, intenta enviarme un correo directamente.</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-sm font-medium transition-colors"
                  >
                    Intentar de nuevo
                  </button>
                </div>
              )}

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre</label>
                  <input 
                    type="text" 
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre o institución" 
                    className="w-full bg-transparent border-b border-slate-700 pb-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Correo Electrónico</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ejemplo@correo.com" 
                    className="w-full bg-transparent border-b border-slate-700 pb-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mensaje</label>
                  <textarea 
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    placeholder="¿Cómo podemos colaborar?" 
                    rows={3}
                    className="w-full bg-transparent border-b border-slate-700 pb-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 group mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar Mensaje
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-slate-500 text-sm">
            Copyright © 2026 Fran Caton Alania. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-6">
            <a 
              href="https://www.instagram.com/fran56caton?igsh=MTN1M3hrbWUwYXYwZw==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://www.tiktok.com/@innovationeducation?is_from_webapp=1&sender_device=pc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <TikTokIcon size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/in/francatonalania" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a 
              href="https://youtube.com/@francatonalania?si=TLXB_n0xNoodAF4B" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Youtube size={28} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
