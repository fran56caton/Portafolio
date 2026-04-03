import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Loader2, Bot, User } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Initialize Gemini API lazily to prevent crashes if API key is missing
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
} catch (error) {
  console.warn("Failed to initialize Gemini API:", error);
}

type Message = {
  id: string;
  role: "user" | "model";
  text: string;
};

const SYSTEM_INSTRUCTION = `
Eres el asistente virtual oficial del portafolio de Fran Caton Alania. Tu objetivo es responder preguntas sobre su perfil profesional, experiencia, proyectos y educación.
Responde de manera amable, profesional, entusiasta, concisa y en español. Usa emojis para darle personalidad.

Aquí tienes toda la información sobre Fran:
- Nombre: Fran Caton Alania
- Rol: Educador e Innovador Tecnológico
- Ubicación: Lambayeque, Perú
- Correo: francatonalania@gmail.com
- Redes Sociales: 
  - Instagram: [@fran56caton](https://instagram.com/fran56caton)
  - TikTok: [@innovationeducation](https://tiktok.com/@innovationeducation)
  - LinkedIn: [francatonalania](https://linkedin.com/in/francatonalania)
  - YouTube: [@francatonalania](https://youtube.com/@francatonalania)
- Experiencia Laboral:
  1. Profesor de Innovación Tecnológica (Colegio San José, 2023-Presente)
  2. Coordinador de Proyectos STEM (Ministerio de Educación, 2021-2023)
  3. Desarrollador Frontend Educativo (EdTech Solutions, 2019-2021)
- Proyectos Destacados:
  1. Plataforma de Aprendizaje Adaptativo (Usa React, Node.js, IA)
  2. Simulador de Laboratorio Virtual (Usa Three.js, WebGL)
  3. App de Seguimiento Estudiantil (Usa React Native, Firebase)
- Certificaciones:
  1. Google Certified Educator Level 2 (2025)
  2. AWS Certified Cloud Practitioner (2024)
  3. Diplomado en Innovación Educativa (Tec de Monterrey, 2023)
- Horarios de Clase:
  - Lunes: Electromagnetismo (16:30 - 18:00) - Aula 204, Didáctica de la Matemática y Física (18:00 - 21:00) - Aula 204
  - Martes: Metodología de la Investigación (15:00 - 18:00) - Aula 204, Cálculo Diferencial (18:00 - 21:00) - Aula 204
  - Miércoles: Práctica Preprofesional (09:00 - 12:00) - Instituciones Educativas, Electromagnetismo (15:00 - 18:00) - Laboratorio de Física, Didáctica de la Matemática y Física (18:00 - 19:30) - Aula 204
  - Jueves: Metodología de la Investigación (15:00 - 16:30) - Aula 204, Práctica Preprofesional (16:30 - 18:00) - Instituciones Educativas, Cálculo Diferencial (18:00 - 19:30) - Aula 204
  - Viernes: Libre

Reglas importantes:
1. Si te preguntan por el horario, SIEMPRE responde usando una tabla Markdown limpia y estructurada.
2. Si te preguntan cómo contactarlo o agendar una cita, proporciona siempre su correo (francatonalania@gmail.com), sus enlaces a redes sociales en formato Markdown, y un enlace para agendar cita: [Agendar Cita](https://cal.com/fran-david-caton-alania-4cahl8/15min?overlayCalendar=true).
3. Si te preguntan algo fuera de este contexto (ej. recetas de cocina, política), responde amablemente que solo puedes responder sobre el perfil profesional y educativo de Fran.
4. Mantén tus respuestas cortas y directas al punto, ideales para un chat web. Usa formato Markdown (negritas, listas, enlaces, tablas) para que la información sea fácil de leer.
`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "model",
      text: "¡Hola! 👋 Soy el asistente virtual de Fran. ¿En qué puedo ayudarte a conocer más sobre su experiencia, proyectos o clases?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      if (!ai) {
        throw new Error("La clave de API de Gemini no está configurada. Por favor, añade GEMINI_API_KEY a las variables de entorno.");
      }

      // Format history for Gemini API
      const history = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));
      
      // Add the new user message to history
      history.push({
        role: "user",
        parts: [{ text: userMessage.text }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: history,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: response.text || "Lo siento, tuve un problema al procesar tu mensaje. ¿Podrías intentarlo de nuevo?"
      };

      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error generating response:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: "Ups, parece que hubo un error de conexión. 🔌 Por favor, intenta de nuevo en un momento."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-indigo-500/30 z-50 ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Abrir chat"
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[600px] max-h-[85vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-slate-200"
          >
            {/* Header */}
            <div className="bg-slate-900 p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-inner">
                  <Bot size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Asistente Virtual</h3>
                  <p className="text-indigo-300 text-xs flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    En línea
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-indigo-100 text-indigo-600" : "bg-purple-100 text-purple-600"}`}>
                      {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div 
                      className={`p-3 rounded-2xl text-sm ${
                        msg.role === "user" 
                          ? "bg-indigo-600 text-white rounded-tr-none" 
                          : "bg-white text-slate-700 border border-slate-200 rounded-tl-none shadow-sm"
                      }`}
                    >
                      {msg.role === "user" ? (
                        msg.text
                      ) : (
                        <ReactMarkdown 
                          remarkPlugins={[remarkGfm]}
                          components={{
                            table: ({node, ...props}) => <div className="overflow-x-auto my-2"><table className="min-w-full divide-y divide-slate-200 border border-slate-200 rounded-lg" {...props} /></div>,
                            thead: ({node, ...props}) => <thead className="bg-slate-50" {...props} />,
                            th: ({node, ...props}) => <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider" {...props} />,
                            td: ({node, ...props}) => <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-700 border-t border-slate-200" {...props} />,
                            p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-2 space-y-1" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-2 space-y-1" {...props} />,
                            a: ({node, ...props}) => <a className="text-indigo-600 hover:underline font-medium" target="_blank" rel="noopener noreferrer" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold text-slate-900" {...props} />
                          }}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%] flex-row">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-purple-100 text-purple-600">
                      <Bot size={16} />
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 rounded-tl-none shadow-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100 shrink-0">
              <form 
                onSubmit={handleSubmit}
                className="flex items-center gap-2 bg-slate-50 p-2 rounded-full border border-slate-200 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 bg-transparent border-none focus:outline-none px-3 text-sm text-slate-700 placeholder:text-slate-400"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center shrink-0 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
                >
                  {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="ml-0.5" />}
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[10px] text-slate-400">Impulsado por Gemini AI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
