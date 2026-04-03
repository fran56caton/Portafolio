import { motion } from "motion/react";
import { GraduationCap, Users, Lightbulb, Heart, Code, Database, Layout, Server, BookOpen, FileSpreadsheet, BarChart, FileText, Activity, MonitorPlay } from "lucide-react";

const techSkills = [
  { name: "React / Next.js", logo: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
  { name: "Python", logo: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Java", icon: <Code className="w-4 h-4 text-red-600" /> },
  { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
  { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "R", logo: "https://cdn.simpleicons.org/r/276DC3" },
  { name: "SPSS", icon: <Activity className="w-4 h-4 text-blue-700" /> },
  { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
];

const edTechSkills = [
  { name: "Google Classroom", icon: <BookOpen className="w-4 h-4 text-emerald-600" /> },
  { name: "Moodle", icon: <GraduationCap className="w-4 h-4 text-orange-500" /> },
  { name: "Microsoft Excel", icon: <FileSpreadsheet className="w-4 h-4 text-green-600" /> },
  { name: "Power BI", icon: <BarChart className="w-4 h-4 text-yellow-500" /> },
  { name: "Canva", icon: <Layout className="w-4 h-4 text-cyan-500" /> },
  { name: "Kahoot!", icon: <MonitorPlay className="w-4 h-4 text-purple-600" /> },
  { name: "Notion", icon: <FileText className="w-4 h-4 text-slate-800" /> },
];

const pedSkills = [
  { name: "Planificación Didáctica", icon: <Lightbulb className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
  { name: "Gestión de Aula", icon: <Users className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
  { name: "Evaluación Formativa", icon: <GraduationCap className="w-6 h-6 text-pink-500" />, color: "bg-pink-50" },
  { name: "Inclusión Educativa", icon: <Heart className="w-6 h-6 text-red-500" />, color: "bg-red-50" }
];

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            <span className="text-indigo-600 font-sans font-medium text-xl mr-2">01.</span>
            Sobre Mí
          </h2>
          <div className="h-[1px] bg-slate-200 flex-1 max-w-md" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-xl border-0 bg-gradient-to-br from-white to-slate-50"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20" />
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-3">
              <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg"><Code size={24} /></span>
              Perfil Híbrido: Docente & Developer
            </h3>
            <div className="space-y-5 text-slate-600 leading-relaxed text-lg">
              <p>
                Combino mi pasión por la enseñanza con mi experiencia en el desarrollo de software. Creo firmemente que la tecnología es el motor principal para la transformación educativa en el siglo XXI.
              </p>
              <p>
                Como docente, mi enfoque se basa en el constructivismo y el aprendizaje basado en proyectos (ABP). Como desarrollador, construyo herramientas digitales que facilitan este proceso, creando entornos de aprendizaje interactivos y accesibles.
              </p>
            </div>

            <div className="mt-10 space-y-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                  <Database size={16} className="text-indigo-500" /> Stack Tecnológico y Datos
                </h4>
                <div className="flex flex-wrap gap-3">
                  {techSkills.map((tech, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow-sm border border-slate-100 hover:shadow-md transition-shadow hover:-translate-y-1 duration-300 cursor-default">
                      {tech.logo ? (
                        <img src={tech.logo} alt={tech.name} className="w-4 h-4 object-contain" />
                      ) : (
                        tech.icon
                      )}
                      <span className="text-xs font-medium text-slate-700">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                  <Layout size={16} className="text-purple-500" /> Tecnología Educativa (EdTech)
                </h4>
                <div className="flex flex-wrap gap-3">
                  {edTechSkills.map((tech, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow-sm border border-slate-100 hover:shadow-md transition-shadow hover:-translate-y-1 duration-300 cursor-default">
                      {tech.icon}
                      <span className="text-xs font-medium text-slate-700">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stats & Pedagogy */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Stats Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="flex justify-around items-center text-center relative z-10">
                <div>
                  <div className="text-5xl font-bold mb-1">5+</div>
                  <div className="text-xs font-medium text-indigo-200 uppercase tracking-wider">Años Exp.</div>
                </div>
                <div className="w-[1px] h-16 bg-white/20" />
                <div>
                  <div className="text-5xl font-bold mb-1">20+</div>
                  <div className="text-xs font-medium text-indigo-200 uppercase tracking-wider">Proyectos</div>
                </div>
              </div>
            </motion.div>

            {/* Pedagogy Skills */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              {pedSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center gap-3 hover:shadow-md transition-all hover:-translate-y-1"
                >
                  <div className={`p-4 rounded-full ${skill.color}`}>
                    {skill.icon}
                  </div>
                  <span className="text-slate-800 font-semibold text-sm leading-tight">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
