import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Mic, CheckCircle2, User, Star, FileText, BarChart, Send, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function EvalAppDemo() {
  const [isRecording, setIsRecording] = useState(false);
  const [activeTab, setActiveTab] = useState('evaluar');
  const [rubricState, setRubricState] = useState<Record<number, number>>({});
  const [recordings, setRecordings] = useState<string[]>([]);
  const [reportSent, setReportSent] = useState(false);

  const handleRubricClick = (itemIndex: number, levelIndex: number) => {
    setRubricState(prev => ({ ...prev, [itemIndex]: levelIndex }));
  };

  useEffect(() => {
    let timeout: any;
    if (isRecording) {
      timeout = setTimeout(() => {
        setIsRecording(false);
        setRecordings(prev => [...prev, "María mostró gran interés en la lectura de hoy, logrando identificar a los personajes principales sin ayuda..."]);
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [isRecording]);

  const handleSendReport = () => {
    setReportSent(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setTimeout(() => setReportSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      {/* Mobile Device Mockup */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-slate-800 overflow-hidden relative flex flex-col">
        
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-800 rounded-b-3xl z-50" />

        {/* App Header */}
        <header className="bg-emerald-600 text-white pt-12 pb-4 px-6 rounded-b-3xl shadow-md relative z-40">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <span className="font-bold text-lg">EvalForma</span>
            <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center border-2 border-white">
              <User size={16} />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
              M
            </div>
            <div>
              <h2 className="font-bold text-lg">María González</h2>
              <p className="text-emerald-100 text-sm">3er Grado - Sección A</p>
            </div>
          </div>
        </header>

        {/* App Content */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-6 pb-24">
          <AnimatePresence mode="wait">
            {activeTab === 'evaluar' ? (
              <motion.div key="evaluar" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                
                {/* Rubric Section */}
                <section>
                  <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Star size={18} className="text-emerald-500" /> Rúbrica: Comprensión Lectora
                  </h3>
                  <div className="space-y-3">
                    {['Identifica ideas principales', 'Infiere significado de palabras', 'Opina sobre el texto'].map((item, i) => (
                      <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                        <p className="text-sm font-medium text-slate-700 mb-3">{item}</p>
                        <div className="flex gap-2">
                          {['Inicio', 'Proceso', 'Logrado'].map((level, j) => (
                            <button 
                              key={j}
                              onClick={() => handleRubricClick(i, j)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                                rubricState[i] === j 
                                  ? j === 2 ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-500 scale-105' 
                                    : j === 1 ? 'bg-amber-100 text-amber-700 border-2 border-amber-500 scale-105'
                                    : 'bg-red-100 text-red-700 border-2 border-red-500 scale-105'
                                  : 'bg-slate-100 text-slate-500 border-2 border-transparent hover:bg-slate-200'
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Voice Note Section */}
                <section>
                  <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Mic size={18} className="text-emerald-500" /> Registro Anecdótico (Voz)
                  </h3>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                    <button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-all ${
                        isRecording ? 'bg-red-500 animate-pulse scale-110' : 'bg-emerald-500 hover:bg-emerald-600 hover:scale-105'
                      }`}
                    >
                      <Mic size={24} />
                    </button>
                    <p className="mt-4 text-sm font-medium text-slate-600">
                      {isRecording ? 'Grabando... (Simulando 3s)' : 'Toca para grabar observación'}
                    </p>
                    
                    {recordings.length > 0 && (
                      <div className="mt-6 w-full space-y-3">
                        {recordings.map((rec, idx) => (
                          <div key={idx} className="bg-slate-50 p-3 rounded-xl text-xs text-slate-600 text-left flex items-start gap-2 border border-slate-100 relative group">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                            <span className="italic">"{rec}"</span>
                            <button 
                              onClick={() => setRecordings(prev => prev.filter((_, i) => i !== idx))}
                              className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>

              </motion.div>
            ) : (
              <motion.div key="reportes" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                  <div className="w-24 h-24 mx-auto bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                    <BarChart size={40} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-800">Reporte Generado</h3>
                  <p className="text-sm text-slate-500 mt-2">El progreso de María ha mejorado un 15% este mes.</p>
                  
                  <div className="mt-6 space-y-3 text-left bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Rúbricas completadas:</span>
                      <span className="font-bold text-slate-800">{Object.keys(rubricState).length}/3</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Observaciones (Voz):</span>
                      <span className="font-bold text-slate-800">{recordings.length}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleSendReport}
                    disabled={reportSent}
                    className={`mt-6 w-full py-3 font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                      reportSent 
                        ? 'bg-green-500 text-white' 
                        : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                    }`}
                  >
                    {reportSent ? (
                      <><CheckCircle2 size={18} /> ¡Enviado con éxito!</>
                    ) : (
                      <><Send size={18} /> Enviar a Padres</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 w-full bg-white border-t border-slate-200 px-6 py-4 flex justify-around pb-8 z-40">
          <button 
            onClick={() => setActiveTab('evaluar')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'evaluar' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <FileText size={24} />
            <span className="text-[10px] font-bold">Evaluar</span>
          </button>
          <button 
            onClick={() => setActiveTab('reportes')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'reportes' ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <BarChart size={24} />
            <span className="text-[10px] font-bold">Reportes</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
