import { motion, AnimatePresence } from "motion/react";
import { Play, Image as ImageIcon, Maximize2, Trash2, Plus, X, Upload } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

type GalleryItem = {
  id: string | number;
  type: 'image' | 'video';
  url: string;
  title: string;
  category: string;
};

const defaultItems: GalleryItem[] = [
  { id: 1, type: 'image', url: 'https://picsum.photos/seed/prog/800/600', title: 'Clase de Programación', category: 'Laboratorio' },
  { id: 2, type: 'image', url: 'https://picsum.photos/seed/robot/800/600', title: 'Taller de Robótica', category: 'Aula' },
  { id: 3, type: 'image', url: 'https://picsum.photos/seed/expo/800/600', title: 'Exposición de Proyectos', category: 'Eventos' },
  { id: 4, type: 'image', url: 'https://picsum.photos/seed/team/800/600', title: 'Trabajo en Equipo', category: 'Colaborativo' },
  { id: 5, type: 'image', url: 'https://picsum.photos/seed/hack/800/600', title: 'Hackathon Escolar', category: 'EdTech' },
  { id: 6, type: 'image', url: 'https://picsum.photos/seed/grad/800/600', title: 'Graduación', category: 'Eventos' },
];

// Helper to compress images before saving to IndexedDB to avoid quota issues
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
        const MAX_HEIGHT = 800;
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
        resolve(canvas.toDataURL('image/jpeg', 0.6)); // Compress to JPEG 60% quality
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

export default function Galeria() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [expandedItem, setExpandedItem] = useState<GalleryItem | null>(null);
  
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('');
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('galleryItems');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        setItems(defaultItems);
      }
    } else {
      setItems(defaultItems);
    }
    setIsLoaded(true);
  }, []);

  const saveItems = (newItems: GalleryItem[]) => {
    setItems(newItems);
    try {
      localStorage.setItem('galleryItems', JSON.stringify(newItems));
    } catch (e) {
      console.warn("Storage quota exceeded, couldn't save to localStorage");
    }
  };

  const handleDelete = (id: string | number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newItems = items.filter(item => item.id !== id);
    saveItems(newItems);
    const categoryExists = newItems.some(item => item.category === activeCategory);
    if (!categoryExists && activeCategory !== 'Todos') {
      setActiveCategory('Todos');
    }
  };

  const categories = ['Todos', ...Array.from(new Set(items.map(item => item.category)))];
  const filteredItems = activeCategory === 'Todos' ? items : items.filter(item => item.category === activeCategory);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadFile(file);
    setUploadTitle(file.name.split('.')[0]);
    
    // Set default category to the first available one (excluding 'Todos')
    const availableCategories = categories.filter(c => c !== 'Todos');
    setUploadCategory(availableCategories.length > 0 ? availableCategories[0] : 'General');
    setIsNewCategory(false);
    setNewCategoryName('');
    
    if (file.type.startsWith('image/')) {
      try {
        const compressedDataUrl = await compressImage(file);
        setUploadPreview(compressedDataUrl);
        setShowUploadModal(true);
      } catch (error) {
        console.error("Error compressing image", error);
        // Fallback
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadPreview(reader.result as string);
          setShowUploadModal(true);
        };
        reader.readAsDataURL(file);
      }
    } else {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreview(reader.result as string);
        setShowUploadModal(true);
      };
      reader.readAsDataURL(file);
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !uploadPreview) return;

    setIsUploading(true);
    
    const finalCategory = isNewCategory ? newCategoryName.trim() : uploadCategory;
    
    const newItem: GalleryItem = {
      id: `img-${Date.now()}`,
      type: uploadFile.type.startsWith('video/') ? 'video' : 'image',
      url: uploadPreview,
      title: uploadTitle || 'Sin título',
      category: finalCategory || 'General'
    };

    const newItems = [newItem, ...items];
    saveItems(newItems);
    
    setIsUploading(false);
    setShowUploadModal(false);
    setUploadFile(null);
    setUploadPreview(null);
    setUploadTitle('');
    setUploadCategory('');
    setNewCategoryName('');
    setIsNewCategory(false);
    setActiveCategory('Todos'); // Switch to 'Todos' to see the new item
  };

  if (!isLoaded) {
    return (
      <section id="galeria" className="py-24 relative z-10 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </section>
    );
  }

  return (
    <section id="galeria" className="py-24 relative z-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
        >
          <div className="flex items-center gap-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
              <span className="text-indigo-600 font-sans font-medium text-xl mr-2">04.</span>
              Galería Multimedia
            </h2>
            <div className="h-[1px] bg-slate-200 flex-1 max-w-xs hidden md:block" />
          </div>
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm hover:shadow-md self-start md:self-auto"
          >
            <Plus size={20} />
            <span>Añadir Imagen</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="image/*,video/*" 
            className="hidden" 
          />
        </motion.div>

        {/* Categories Tab Bar */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-all"
                  onClick={() => setExpandedItem(item)}
                >
                  {item.type === 'video' ? (
                    <video 
                      src={item.url} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      muted
                      loop
                      playsInline
                      onMouseOver={e => (e.target as HTMLVideoElement).play()}
                      onMouseOut={e => {
                        const video = e.target as HTMLVideoElement;
                        video.pause();
                        video.currentTime = 0;
                      }}
                    />
                  ) : (
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <div className="absolute top-4 right-4 flex gap-2 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      <button 
                        onClick={(e) => handleDelete(item.id, e)}
                        className="w-10 h-10 bg-red-500/80 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-lg"
                        title="Eliminar"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setExpandedItem(item); }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-indigo-600 transition-colors shadow-lg"
                        title="Expandir"
                      >
                        {item.type === 'video' ? <Play size={18} className="ml-1" /> : <Maximize2 size={18} />}
                      </button>
                    </div>

                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-3 py-1 bg-indigo-500/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    </div>
                  </div>

                  {/* Type Indicator (Always visible) */}
                  <div className="absolute top-4 left-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 shadow-sm group-hover:opacity-0 transition-opacity">
                    {item.type === 'video' ? <Play size={14} className="ml-0.5" /> : <ImageIcon size={14} />}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
            <ImageIcon size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-medium text-slate-700 mb-2">No hay elementos en esta categoría</h3>
            <p className="text-slate-500">Añade nuevas imágenes o videos para verlos aquí.</p>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {showUploadModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[99999] flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800">Añadir a Galería</h3>
                  <button 
                    onClick={() => {
                      setShowUploadModal(false);
                      setUploadFile(null);
                      setUploadPreview(null);
                    }}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleUploadSubmit} className="p-6">
                  <div className="mb-6 aspect-video bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center border border-slate-200">
                    {uploadPreview ? (
                      uploadFile?.type.startsWith('video/') ? (
                        <video src={uploadPreview} className="w-full h-full object-contain" controls />
                      ) : (
                        <img src={uploadPreview} alt="Preview" className="w-full h-full object-contain" />
                      )
                    ) : (
                      <ImageIcon size={48} className="text-slate-300" />
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Título</label>
                      <input 
                        type="text" 
                        value={uploadTitle}
                        onChange={(e) => setUploadTitle(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        placeholder="Ej. Mi Proyecto Final"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
                      {isNewCategory ? (
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                            placeholder="Nueva categoría..."
                            required
                            autoFocus
                          />
                          <button 
                            type="button" 
                            onClick={() => setIsNewCategory(false)}
                            className="px-3 py-2 text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <select
                          value={uploadCategory}
                          onChange={(e) => {
                            if (e.target.value === 'NEW') {
                              setIsNewCategory(true);
                              setNewCategoryName('');
                            } else {
                              setUploadCategory(e.target.value);
                            }
                          }}
                          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                        >
                          {categories.filter(c => c !== 'Todos').map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                          <option value="NEW">+ Crear nueva categoría</option>
                        </select>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => {
                        setShowUploadModal(false);
                        setUploadFile(null);
                        setUploadPreview(null);
                      }}
                      className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button 
                      type="submit"
                      disabled={isUploading || (isNewCategory && !newCategoryName.trim())}
                      className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isUploading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Upload size={18} />
                          <span>Guardar</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Expanded Item Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {expandedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/95 backdrop-blur-md z-[99999] flex flex-col"
            >
              <div className="p-4 flex justify-end">
                <button 
                  onClick={() => setExpandedItem(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 p-4 md:p-8 flex items-center justify-center overflow-hidden">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative max-w-6xl w-full max-h-full flex flex-col items-center justify-center"
                >
                  {expandedItem.type === 'video' ? (
                    <video 
                      src={expandedItem.url} 
                      className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                      controls
                      autoPlay
                    />
                  ) : (
                    <img 
                      src={expandedItem.url} 
                      alt={expandedItem.title} 
                      className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="mt-6 text-center">
                    <span className="inline-block px-3 py-1 bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                      {expandedItem.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{expandedItem.title}</h3>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
