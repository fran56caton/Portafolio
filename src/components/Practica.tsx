import { motion } from "motion/react";
import { FileText, ExternalLink, Activity, Code2, MonitorPlay } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Plataforma Educativa Interactiva",
    category: "Desarrollo Web & Educación",
    description: "Diseño e implementación de un LMS (Learning Management System) personalizado usando React y Node.js. Incluye módulos de gamificación, seguimiento de progreso en tiempo real y foros de discusión integrados.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    metrics: "+500 alumnos activos | 98% de retención",
    links: { github: "https://github.com", live: "/demo/lms", isInternal: true },
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Simulador de Laboratorio Virtual",
    category: "EdTech",
    description: "Desarrollo de un entorno virtual 3D para prácticas de ciencias. Permite a los estudiantes realizar experimentos de física y química de forma segura desde sus navegadores, con recolección de datos automatizada.",
    tech: ["Three.js", "TypeScript", "WebGL", "Firebase"],
    metrics: "Reducción de costos en materiales del 40%",
    links: { github: "https://github.com", live: "/demo/lab", isInternal: true },
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "App de Evaluación Formativa",
    category: "Mobile App",
    description: "Aplicación móvil para docentes que facilita la evaluación continua mediante rúbricas dinámicas, registro anecdótico por voz y generación automática de reportes de progreso para padres.",
    tech: ["React Native", "GraphQL", "AWS", "AI Speech-to-Text"],
    metrics: "Ahorro de 5 horas semanales por docente",
    links: { github: "https://github.com", live: "/demo/eval", isInternal: true },
    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=800&auto=format&fit=crop",
    color: "from-emerald-500 to-teal-400"
  },
  {
    title: "Vantage Perú",
    category: "Desarrollo Web Corporativo",
    description: "Plataforma web moderna y optimizada desarrollada para Vantage Perú. Enfocada en ofrecer una experiencia de usuario fluida, alto rendimiento y un diseño responsivo de primer nivel.",
    tech: ["React", "Tailwind CSS", "Vercel", "Frontend"],
    metrics: "Optimización de rendimiento y SEO",
    links: { github: "https://github.com", live: "https://vantageperu.vercel.app/" },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    color: "from-orange-500 to-amber-400"
  },
  {
    title: "Portafolio de Práctica Pedagógica",
    category: "Gestión Educativa",
    description: "Portafolio digital estructurado en Notion para la gestión integral y documentación de la práctica pedagógica. Facilita la organización de recursos, planeación de sesiones y seguimiento académico.",
    tech: ["Notion", "Diseño Instruccional", "Documentación"],
    metrics: "Centralización total de recursos educativos",
    links: { github: "https://github.com", live: "https://portafoliofran.notion.site/unheval" },
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop",
    color: "from-slate-600 to-slate-400"
  }
];

export default function Practica() {
  return (
    <section id="practica" className="py-24 relative z-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            <span className="text-indigo-600 font-sans font-medium text-xl mr-2">02.</span>
            Proyectos Destacados
          </h2>
          <div className="h-[1px] bg-slate-200 flex-1 max-w-md" />
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Project Content */}
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2 lg:text-right' : ''} relative z-20`}>
                <div className={`inline-block px-4 py-1.5 rounded-full bg-gradient-to-r ${project.color} text-white text-xs font-bold tracking-wider uppercase mb-4 shadow-md`}>
                  {project.category}
                </div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{project.title}</h3>
                
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 mb-6 text-slate-600 leading-relaxed relative">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${project.color} rounded-l-2xl`} />
                  <p className="text-lg">{project.description}</p>
                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3 text-sm font-semibold text-slate-800">
                    <div className={`p-2 rounded-full bg-gradient-to-r ${project.color} text-white`}>
                      <Activity size={16} />
                    </div>
                    {project.metrics}
                  </div>
                </div>

                <ul className={`flex flex-wrap gap-3 font-medium text-sm text-slate-600 mb-8 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  {project.tech.map(tech => (
                    <li key={tech} className="px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
                      <Code2 size={14} className="text-indigo-500" /> {tech}
                    </li>
                  ))}
                </ul>

                <div className={`flex items-center gap-6 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium transition-colors group">
                    <FileText size={20} className="group-hover:-translate-y-1 transition-transform" /> 
                    <span>Ver Código/Docs</span>
                  </a>
                  {project.links.isInternal ? (
                    <Link to={project.links.live} className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 font-medium transition-colors shadow-lg hover:shadow-xl group">
                      <MonitorPlay size={20} className="group-hover:scale-110 transition-transform" />
                      <span>Demo en Vivo</span>
                    </Link>
                  ) : (
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 font-medium transition-colors shadow-lg hover:shadow-xl group">
                      <MonitorPlay size={20} className="group-hover:scale-110 transition-transform" />
                      <span>Demo en Vivo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Project Image/Visualizer */}
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''} relative`}>
                <div className={`absolute -inset-4 bg-gradient-to-tr ${project.color} opacity-20 blur-2xl rounded-3xl`} />
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white border-8 border-white shadow-2xl relative group">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
