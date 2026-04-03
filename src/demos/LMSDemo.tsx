import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Trophy, Users, MessageSquare, ArrowLeft, PlayCircle, CheckCircle2, X, Star, Award, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import confetti from "canvas-confetti";

export default function LMSDemo() {
  const [activeTab, setActiveTab] = useState('cursos');
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [likedPosts, setLikedPosts] = useState<Record<number, boolean>>({});

  const handleLike = (id: number) => {
    setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
    if (!likedPosts[id]) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    }
  };

  const renderContent = () => {
    if (selectedCourse) {
      return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
          <button onClick={() => setSelectedCourse(null)} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6 transition-colors">
            <ArrowLeft size={16} /> Volver a cursos
          </button>
          <div className="flex gap-6 items-start">
            <img src={selectedCourse.image} alt={selectedCourse.title} className="w-48 h-32 object-cover rounded-xl shadow-md" />
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{selectedCourse.title}</h2>
              <p className="text-slate-600 mb-4">Módulo 3: Aplicaciones prácticas y teoría fundamental.</p>
              <div className="flex items-center gap-4">
                <div className="w-64 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${selectedCourse.progress}%` }} />
                </div>
                <span className="font-bold text-blue-600">{selectedCourse.progress}%</span>
              </div>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            <h3 className="font-bold text-lg">Lecciones</h3>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${i <= 2 ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
                    {i <= 2 ? <CheckCircle2 size={16} /> : <PlayCircle size={16} />}
                  </div>
                  <span className={`font-medium ${i <= 2 ? 'text-slate-500 line-through' : 'text-slate-800 group-hover:text-blue-600'}`}>
                    Lección {i}: {['Introducción', 'Conceptos Básicos', 'Ejercicios Prácticos', 'Evaluación'][i-1]}
                  </span>
                </div>
                <span className="text-sm text-slate-400">15 min</span>
              </div>
            ))}
          </div>
        </motion.div>
      );
    }

    switch (activeTab) {
      case 'cursos':
        return (
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white shadow-lg">
              <h1 className="text-3xl font-bold mb-2">¡Hola, Estudiante! 👋</h1>
              <p className="text-blue-100 mb-6">Tienes 2 tareas pendientes para esta semana. ¡Sigue así!</p>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-100">Progreso General</p>
                  <p className="text-2xl font-bold">68%</p>
                </div>
                <div className="w-64 h-3 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-[68%] h-full bg-white rounded-full" />
                </div>
              </div>
            </motion.div>

            <h2 className="text-xl font-bold text-slate-800">Cursos Activos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Física Cuántica Básica", progress: 45, image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop" },
                { title: "Matemáticas Discretas", progress: 82, image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=400&auto=format&fit=crop" }
              ].map((course, i) => (
                <motion.div 
                  key={i} onClick={() => setSelectedCourse(course)}
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                >
                  <div className="h-32 overflow-hidden relative">
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle size={48} />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-4 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                    <div className="flex items-center justify-between text-sm text-slate-500 mb-2">
                      <span>Progreso</span>
                      <span className="font-medium text-blue-600">{course.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      case 'logros':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Tus Logros</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: "Primeros Pasos", desc: "Completaste tu primer curso", icon: <Star className="text-yellow-500" size={32} />, color: "bg-yellow-50" },
                { title: "Estudiante Estrella", desc: "Promedio mayor a 90%", icon: <Award className="text-purple-500" size={32} />, color: "bg-purple-50" },
                { title: "Participativo", desc: "10 posts en foros", icon: <MessageSquare className="text-blue-500" size={32} />, color: "bg-blue-50" }
              ].map((logro, i) => (
                <div key={i} className={`p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center ${logro.color} hover:-translate-y-1 transition-transform cursor-pointer`} onClick={() => confetti()}>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    {logro.icon}
                  </div>
                  <h3 className="font-bold text-slate-800">{logro.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{logro.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'foros':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Foros de Discusión</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Nuevo Tema</button>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                    {['M', 'A', 'C'][i]}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 cursor-pointer hover:text-blue-600">{['Duda sobre la ecuación de Schrödinger', 'Resolución del problema 4 - Vectores', 'Grupo de estudio para el examen final'][i]}</h4>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {['Hola a todos, estaba revisando el material de la semana 3 y no me queda claro cómo se aplica el operador...', 'Adjunto mi solución paso a paso para el problema de vectores en R3. Creo que la clave está en...', '¿Alguien se anima a juntarnos por Zoom este viernes para repasar los temas de la unidad 2?'][i]}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-400 font-medium">
                      <span className="flex items-center gap-1"><MessageSquare size={14} /> {['12', '5', '24'][i]} respuestas</span>
                      <span>Hace {['2 horas', '1 día', '3 días'][i]}</span>
                      <button onClick={() => handleLike(i)} className={`flex items-center gap-1 ml-auto transition-colors ${likedPosts[i] ? 'text-red-500' : 'hover:text-red-500'}`}>
                        <Heart size={14} fill={likedPosts[i] ? "currentColor" : "none"} /> {likedPosts[i] ? 'Me gusta' : 'Dar like'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'companeros':
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Tus Compañeros</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl hover:shadow-md transition-shadow cursor-pointer">
                  <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="User" className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Estudiante {i}</h4>
                    <p className="text-xs text-slate-500">En línea hace {i}h</p>
                  </div>
                  <button className="ml-auto p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                    <MessageSquare size={16} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => {setActiveTab('cursos'); setSelectedCourse(null);}}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              LMS
            </div>
            <span className="font-bold text-xl text-slate-800">EduPlatform</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-sm font-bold cursor-pointer hover:bg-amber-200 transition-colors" onClick={() => setActiveTab('logros')}>
            <Trophy size={16} />
            <span>1,250 pts</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-blue-500 overflow-hidden cursor-pointer hover:ring-2 ring-blue-300 transition-all">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="User" />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { id: 'cursos', icon: <BookOpen size={20} />, label: 'Mis Cursos' },
            { id: 'logros', icon: <Trophy size={20} />, label: 'Logros y Medallas' },
            { id: 'foros', icon: <MessageSquare size={20} />, label: 'Foros de Discusión' },
            { id: 'companeros', icon: <Users size={20} />, label: 'Compañeros' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSelectedCourse(null); }}
              className={`w-full p-4 rounded-xl font-medium flex items-center gap-3 transition-colors ${
                activeTab === item.id && !selectedCourse
                  ? 'bg-blue-50 text-blue-700' 
                  : 'hover:bg-slate-100 text-slate-600'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCourse ? 'course' : activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
