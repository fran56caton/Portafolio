import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Calendar, User, Tag, Plus, Trash2, X, Upload } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  url: string;
  color: string;
}

const defaultPosts: BlogPost[] = [
  {
    id: "1",
    title: "El impacto de React en la enseñanza de Frontend",
    excerpt: "Descubre cómo utilizar React como herramienta pedagógica para enseñar conceptos avanzados de JavaScript y arquitectura de componentes.",
    date: "28 Mar, 2026",
    category: "Pedagogía Tech",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    url: "https://dev.to/pranta/why-react-won-the-front-end-race-4e55",
    color: "bg-blue-500"
  },
  {
    id: "2",
    title: "Gamificación en el aula de programación",
    excerpt: "Estrategias prácticas para convertir las clases de código en experiencias interactivas y motivadoras para los estudiantes.",
    date: "15 Mar, 2026",
    category: "Metodologías",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
    url: "https://dialnet.unirioja.es/servlet/articulo?codigo=6264619",
    color: "bg-purple-500"
  },
  {
    id: "3",
    title: "Evaluación formativa en proyectos de software",
    excerpt: "Cómo evaluar el progreso de los estudiantes más allá del código final, enfocándose en el proceso de resolución de problemas.",
    date: "02 Mar, 2026",
    category: "Evaluación",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    url: "https://link.springer.com/article/10.1007/s11423-023-10190-8",
    color: "bg-emerald-500"
  }
];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newTitle, setNewTitle] = useState("");
  const [newExcerpt, setNewExcerpt] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newImage, setNewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cargar artículos
  useEffect(() => {
    const saved = localStorage.getItem('blogPosts');
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {
        setPosts(defaultPosts);
      }
    } else {
      setPosts(defaultPosts);
    }
    setLoading(false);
  }, []);

  const savePosts = (newPosts: BlogPost[]) => {
    setPosts(newPosts);
    try {
      localStorage.setItem('blogPosts', JSON.stringify(newPosts));
    } catch (e) {
      console.warn("Storage quota exceeded, couldn't save to localStorage");
    }
  };

  // Extraer categorías únicas
  const categories = ["Todos", ...Array.from(new Set(posts.map(post => post.category)))];

  // Filtrar artículos
  const filteredPosts = activeCategory === "Todos" 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  // Comprimir imagen antes de guardar
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.6));
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedBase64 = await compressImage(file);
        setNewImage(compressedBase64);
      } catch (error) {
        console.error("Error compressing image:", error);
        alert("Hubo un error al procesar la imagen.");
      }
    }
  };

  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newCategory || !newExcerpt || !newUrl) {
      alert("Por favor completa todos los campos requeridos.");
      return;
    }

    const colors = ["bg-blue-500", "bg-purple-500", "bg-emerald-500", "bg-orange-500", "bg-pink-500", "bg-indigo-500"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const fallbackImage = `https://picsum.photos/seed/${encodeURIComponent(newTitle)}/800/600`;

    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: newTitle,
      excerpt: newExcerpt,
      category: newCategory,
      url: newUrl,
      image: newImage || fallbackImage,
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).replace('.', ','),
      color: randomColor
    };

    const newPosts = [newPost, ...posts];
    savePosts(newPosts);
    
    // Reset form
    setNewTitle("");
    setNewExcerpt("");
    setNewCategory("");
    setNewUrl("");
    setNewImage(null);
    setIsModalOpen(false);
  };

  const handleDeletePost = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const newPosts = posts.filter(post => post.id !== id);
    savePosts(newPosts);
  };

  if (loading) return null;

  return (
    <section id="blog" className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
              <span className="text-indigo-600 font-sans font-medium text-xl mr-2">07.</span>
              Blog Educativo
            </h2>
            <div className="h-[1px] bg-slate-200 flex-1 max-w-xs hidden md:block" />
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium transition-colors shadow-md shadow-indigo-200"
          >
            <Plus size={18} />
            Añadir Artículo
          </button>
        </motion.div>

        {/* Categorías */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.article 
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden group hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-2 relative"
              >
                <button 
                  onClick={(e) => handleDeletePost(post.id, e)}
                  className="absolute top-4 right-4 z-30 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  title="Eliminar artículo"
                >
                  <Trash2 size={16} />
                </button>

                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute top-4 left-4 ${post.color} text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider z-20 shadow-md flex items-center gap-1`}>
                    <Tag size={12} /> {post.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1 relative">
                  <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                  
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4 uppercase tracking-wider">
                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-indigo-500" /> {post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="flex items-center gap-1.5"><User size={14} className="text-indigo-500" /> Fran</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-8 line-clamp-3 flex-1 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <a href={post.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors mt-auto group/link">
                    Leer artículo completo 
                    <span className="p-1 bg-indigo-50 rounded-full group-hover/link:bg-indigo-100 transition-colors">
                      <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal para añadir artículo */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-2xl font-serif font-bold text-slate-900">Añadir Nuevo Artículo</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form id="add-post-form" onSubmit={handleAddPost} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Título del Artículo *</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
                    placeholder="Ej. Nuevas tendencias en educación..."
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Categoría *</label>
                  <input 
                    type="text" 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
                    placeholder="Ej. Tecnología, Pedagogía, React..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">URL del Artículo (Enlace) *</label>
                  <input 
                    type="url" 
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
                    placeholder="https://..."
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Resumen (Excerpt) *</label>
                  <textarea 
                    value={newExcerpt}
                    onChange={(e) => setNewExcerpt(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow resize-none h-24"
                    placeholder="Escribe un breve resumen del artículo..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Imagen de Portada (Opcional)</label>
                  <div 
                    className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer relative overflow-hidden group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {newImage ? (
                      <div className="absolute inset-0">
                        <img src={newImage} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-white font-medium flex items-center gap-2">
                            <Upload size={20} /> Cambiar imagen
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-500">
                        <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Upload size={28} />
                        </div>
                        <p className="font-medium text-slate-700 mb-1">Haz clic para subir una imagen</p>
                        <p className="text-sm text-slate-400">PNG, JPG, WEBP hasta 5MB</p>
                      </div>
                    )}
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                form="add-post-form"
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-md shadow-indigo-200"
              >
                Guardar Artículo
              </button>
            </div>
          </motion.div>
        </div>,
        document.body
      )}
    </section>
  );
}
