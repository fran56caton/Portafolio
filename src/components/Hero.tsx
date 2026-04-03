import { motion } from "motion/react";
import { BookOpen, ChevronRight, Download, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/50">
      {/* Dynamic Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute inset-0 bg-grid z-0 opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-medium text-sm mb-8 shadow-sm">
              <BookOpen size={16} />
              <span>Portafolio Digital Docente & Tech</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Educación, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
                Tecnología e Innovación.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed mb-10">
              Hola, soy Fran. Docente y desarrollador apasionado por transformar la educación a través de la tecnología. Explora mis proyectos, recursos didácticos y experiencia profesional.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#practica" className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl overflow-hidden shadow-lg hover:shadow-indigo-500/30 transition-all hover:-translate-y-1">
                <span className="relative flex items-center gap-2">
                  Ver Portafolio <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a href="https://cal.com/fran-david-caton-alania-4cahl8/15min?overlayCalendar=true" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg hover:shadow-slate-900/30 hover:-translate-y-1">
                <Calendar size={18} /> Agendar Sesión
              </a>
              <a href="https://drive.google.com/file/d/1weapyRIxEZYe3lIkYRXlPfeOCLAib2Ev/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 font-medium rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center gap-2 shadow-sm hover:shadow-md">
                <Download size={18} /> Descargar CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            className="relative hidden lg:block w-80 lg:w-96 mx-auto"
          >
            {/* Decorative elements around image */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full opacity-20 blur-2xl animate-pulse" />
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full opacity-50" />
            
            <div className="relative aspect-square rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src="https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/541654916_1303614131304303_5709975268406811816_n.jpg?stp=c0.106.864.864a_dst-jpg_s565x565_tt6&_nc_cat=103&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeFq3Mu06NOQ0H1OB-0Kh7oNsGr3DjvX2cmwavcOO9fZycmy1uLuWuhMv0cXP_mTYoqudgwRZrQULST7JcYEf5fL&_nc_ohc=wbDK_uPOAw4Q7kNvwFU2EBQ&_nc_oc=AdoKhodMvqcB0-ARwxmf5uzY5qXjsM59VOHNj8XzVpMYrYWQCni9g01H2H2Rui3EhRQw0wMRRymkr9N0wJRd_CUu&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=wMMui-sNFun1VrCTJlpy-Q&_nc_ss=7a3a8&oh=00_Af2slN9IgeO0uSJpLS1-sh9BlxdF_pw5tC5-uCwNwTIdTQ&oe=69D36ED9" 
                alt="Fran Profile" 
                className="w-full h-full object-cover scale-[1.35]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                <img src="https://cdn.simpleicons.org/react/61DAFB" alt="React" className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Especialista</p>
                <p className="font-bold text-slate-800">Frontend</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 -right-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 z-10"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
                A+
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Docente</p>
                <p className="font-bold text-slate-800">Certificado</p>
              </div>
            </motion.div>

            {/* University Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[115%] bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 text-center z-20"
            >
              <p className="text-xs md:text-sm font-bold text-slate-800 uppercase tracking-wide">
                Universidad Nacional Hermilio Valdizán
              </p>
              <p className="text-xs md:text-sm text-indigo-600 font-medium mt-1">
                Estudiante de Matemática y Física
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
