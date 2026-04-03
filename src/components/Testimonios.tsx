import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const testimonios = [
  {
    id: 1,
    texto: "Las clases de Fran son increíblemente dinámicas. Logra explicar conceptos complejos de programación de una manera muy sencilla y práctica. ¡El mejor profesor que he tenido!",
    autor: "María González",
    rol: "Estudiante de Desarrollo Web",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    color: "from-blue-50 to-indigo-50"
  },
  {
    id: 2,
    texto: "Su metodología basada en proyectos nos preparó directamente para el mundo laboral. Las rúbricas son claras y el feedback siempre es constructivo y motivador.",
    autor: "Carlos Ruiz",
    rol: "Ex-alumno, ahora Frontend Developer",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop",
    color: "from-purple-50 to-pink-50"
  },
  {
    id: 3,
    texto: "Fran tiene una vocación docente excepcional. Su capacidad para integrar herramientas tecnológicas modernas en el aula ha transformado nuestro departamento.",
    autor: "Dra. Elena Silva",
    rol: "Coordinadora Académica",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
    color: "from-emerald-50 to-teal-50"
  }
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-medium text-sm mb-4">
            <Star size={16} className="fill-indigo-600" />
            <span>Testimonios</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 max-w-2xl">
            Lo que dicen mis estudiantes y colegas
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonios.map((testimonio, index) => (
            <motion.div
              key={testimonio.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-gradient-to-br ${testimonio.color} p-8 rounded-3xl shadow-lg border border-white/50 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300`}
            >
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-full opacity-50 blur-2xl group-hover:scale-150 transition-transform duration-500" />
              
              <Quote className="text-indigo-200 w-12 h-12 mb-6 relative z-10" />
              
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                ))}
              </div>
              
              <p className="text-slate-700 italic mb-8 relative z-10 leading-relaxed text-lg">
                "{testimonio.texto}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-slate-200/50">
                <div className="relative">
                  <div className="absolute inset-0 bg-indigo-500 rounded-full blur-md opacity-20" />
                  <img 
                    src={testimonio.avatar} 
                    alt={testimonio.autor} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-white relative z-10 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonio.autor}</h4>
                  <p className="text-sm text-indigo-600 font-medium">{testimonio.rol}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
