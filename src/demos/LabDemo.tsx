import { motion } from "motion/react";
import { ArrowLeft, Beaker, Activity, Settings, Maximize, Play, RotateCcw, AlertTriangle, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function LabDemo() {
  const [temperature, setTemperature] = useState(20);
  const [pressure, setPressure] = useState(1);
  const [isRunning, setIsRunning] = useState(false);
  const [data, setData] = useState<{time: string, temp: number, press: number}[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setTemperature(prev => {
          const next = prev + (Math.random() * 4 - 1);
          return Math.min(Math.max(next, 0), 100);
        });
        setPressure(prev => {
          const next = prev + (Math.random() * 0.2 - 0.05);
          return Math.min(Math.max(next, 0.5), 5);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      const now = new Date();
      const timeStr = `${now.getMinutes()}:${now.getSeconds().toString().padStart(2, '0')}`;
      setData(prev => [...prev.slice(-15), { time: timeStr, temp: Number(temperature.toFixed(1)), press: Number(pressure.toFixed(2)) }]);
    }
  }, [temperature, pressure, isRunning]);

  const addReagent = () => {
    setTemperature(prev => Math.min(prev + 20, 100));
    setPressure(prev => Math.min(prev + 0.8, 5));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => console.log(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-900 text-slate-300 font-mono flex flex-col">
      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-2 text-purple-400">
            <Beaker size={24} />
            <span className="font-bold text-lg text-slate-100">SimLab 3D</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
            <div className={`w-2 h-2 rounded-full bg-emerald-400 ${isRunning ? 'animate-pulse' : ''}`} />
            {isRunning ? 'Simulando...' : 'En espera'}
          </span>
          <button onClick={toggleFullscreen} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
            <Maximize size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Panel - Controls */}
        <div className="w-full lg:w-80 bg-slate-900 border-r border-slate-800 p-6 flex flex-col gap-8 overflow-y-auto">
          <div>
            <h2 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
              <Settings size={18} /> Parámetros
            </h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span>Temperatura Base</span>
                  <span className="text-purple-400">{Math.round(temperature)}°C</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  disabled={isRunning}
                  className="w-full accent-purple-500"
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-2 text-sm">
                  <span>Presión Inicial</span>
                  <span className="text-purple-400">{pressure.toFixed(2)} atm</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" max="5" step="0.1"
                  value={pressure}
                  onChange={(e) => setPressure(Number(e.target.value))}
                  disabled={isRunning}
                  className="w-full accent-purple-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button 
              onClick={addReagent}
              disabled={!isRunning}
              className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all border border-blue-500/30"
            >
              <Plus size={18} /> Añadir Reactivo X
            </button>
          </div>

          <div className="mt-auto space-y-4 pt-8">
            <button 
              onClick={() => setIsRunning(!isRunning)}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                isRunning ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30' : 'bg-purple-600 text-white hover:bg-purple-500'
              }`}
            >
              {isRunning ? 'Detener Simulación' : <><Play size={18} /> Iniciar Experimento</>}
            </button>
            <button 
              onClick={() => { setIsRunning(false); setTemperature(20); setPressure(1); setData([]); }}
              className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 bg-slate-800 text-slate-400 hover:bg-slate-700 transition-all"
            >
              <RotateCcw size={18} /> Reiniciar
            </button>
          </div>
        </div>

        {/* Center - 3D Viewport Placeholder */}
        <div className="flex-1 relative bg-slate-950 flex items-center justify-center overflow-hidden min-h-[300px]">
          {/* Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Simulated 3D Object */}
          <motion.div 
            animate={{ 
              rotateY: isRunning ? 360 : 0,
              scale: isRunning ? 1 + (temperature/200) : 1
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="relative z-10 w-48 h-48 md:w-64 md:h-64"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-blue-500/40 rounded-3xl backdrop-blur-sm border border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.2)] flex items-center justify-center">
              <div className={`w-32 h-32 rounded-full blur-2xl transition-colors duration-1000 ${
                temperature > 80 ? 'bg-red-500/50' : temperature > 50 ? 'bg-orange-500/50' : 'bg-blue-500/50'
              }`} />
              <Beaker size={64} className="text-white/80 absolute" />
            </div>
          </motion.div>

          {temperature > 85 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="absolute top-8 left-1/2 -translate-x-1/2 bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-2 rounded-lg flex items-center gap-2 backdrop-blur-md z-50"
            >
              <AlertTriangle size={18} /> Advertencia: Temperatura Crítica
            </motion.div>
          )}
        </div>

        {/* Right Panel - Data */}
        <div className="w-full lg:w-96 bg-slate-900 border-l border-slate-800 p-6 flex flex-col gap-6">
          <h2 className="text-slate-100 font-bold flex items-center gap-2">
            <Activity size={18} /> Registro de Datos
          </h2>

          <div className="h-64 bg-slate-950 rounded-xl border border-slate-800 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} />
                <YAxis yAxisId="left" stroke="#a855f7" fontSize={10} domain={[0, 100]} />
                <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" fontSize={10} domain={[0, 5]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#a855f7" strokeWidth={2} dot={false} isAnimationActive={false} />
                <Line yAxisId="right" type="monotone" dataKey="press" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-hidden flex flex-col">
            <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-slate-500 font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
              <span>Temp (°C)</span>
              <span>Presión (atm)</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 font-mono text-sm">
              {data.length === 0 ? (
                <div className="text-slate-600 text-center mt-10">Esperando datos...</div>
              ) : (
                [...data].reverse().map((d, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    key={i} className="grid grid-cols-2 gap-4 text-slate-300"
                  >
                    <span className={d.temp > 80 ? 'text-red-400' : 'text-emerald-400'}>{d.temp.toFixed(1)}</span>
                    <span className={d.press > 3 ? 'text-orange-400' : 'text-blue-400'}>{d.press.toFixed(2)}</span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
