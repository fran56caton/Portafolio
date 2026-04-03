import { motion, AnimatePresence } from "motion/react";
import { FileText, Download, FileSpreadsheet, FileIcon, UploadCloud, Search, Filter, Folder, FolderPlus, ChevronRight, X, Trash2, Eye, ArrowLeft, ZoomIn, ZoomOut, Calendar, Clock, MapPin, Edit2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import React from "react";
import { createPortal } from "react-dom";
import localforage from "localforage";
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

type FileSystemItem = {
  id: string;
  nombre: string;
  isFolder: boolean;
  parentId: string | null;
  fecha: string;
  tipo?: string;
  size?: string;
  category?: string;
  url?: string;
  fileData?: File | Blob;
};

const initialItems: FileSystemItem[] = [
  { id: 'folder-1', nombre: "Practica Preprofesional 2026", isFolder: true, parentId: null, fecha: "01/04/2026" },
  { id: 'file-1', nombre: "Planificación Curricular 2026.pdf", isFolder: false, parentId: null, tipo: "PDF", fecha: "01/04/2026", size: "2.4 MB", category: "Planificación" },
  { id: 'file-2', nombre: "Sílabo de Desarrollo Web.docx", isFolder: false, parentId: null, tipo: "DOCX", fecha: "28/03/2026", size: "1.1 MB", category: "Sílabo" },
  { id: 'file-3', nombre: "Rúbricas de Evaluación.xlsx", isFolder: false, parentId: null, tipo: "XLSX", fecha: "15/03/2026", size: "850 KB", category: "Evaluación" },
  { id: 'file-4', nombre: "Material Didáctico - React.pdf", isFolder: false, parentId: null, tipo: "PDF", fecha: "10/03/2026", size: "5.6 MB", category: "Materiales" },
];

export default function Documentos() {
  const [searchTerm, setSearchTerm] = useState("");
  const [items, setItems] = useState<FileSystemItem[]>(initialItems);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [renamingItemId, setRenamingItemId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [pendingUploadFiles, setPendingUploadFiles] = useState<File[] | null>(null);
  const [uploadTargetFolderId, setUploadTargetFolderId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [viewingPdf, setViewingPdf] = useState<FileSystemItem | null>(null);
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  const horas = ["09:00 - 12:00", "12:00 - 15:00", "15:00 - 16:30", "16:30 - 18:00", "18:00 - 19:30", "19:30 - 21:00"];
  
  const clases = {
    "09:00 - 12:00": [
      { name: "Libre", type: "free" },
      { name: "Libre", type: "free" },
      { name: "PRÁCTICA PREPROFESIONAL I", location: "Instituciones Educativas", type: "class", color: "bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/20" },
      { name: "Libre", type: "free" },
      { name: "Libre", type: "free" }
    ],
    "12:00 - 15:00": [
      { name: "ALMUERZO", location: "Cafetería", type: "break", color: "bg-slate-100 text-slate-500 border-slate-200" },
      { name: "ALMUERZO", location: "Cafetería", type: "break", color: "bg-slate-100 text-slate-500 border-slate-200" },
      { name: "ALMUERZO", location: "Cafetería", type: "break", color: "bg-slate-100 text-slate-500 border-slate-200" },
      { name: "ALMUERZO", location: "Cafetería", type: "break", color: "bg-slate-100 text-slate-500 border-slate-200" },
      { name: "Libre", type: "free" }
    ],
    "15:00 - 16:30": [
      { name: "Libre", type: "free" },
      { name: "METODOLOGÍA DE LA INVESTIGACIÓN", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "ELECTROMAGNETISMO", location: "Laboratorio de Física", type: "class", color: "bg-purple-500/10 text-purple-700 border-purple-200 hover:bg-purple-500/20" },
      { name: "METODOLOGÍA DE LA INVESTIGACIÓN", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "Libre", type: "free" }
    ],
    "16:30 - 18:00": [
      { name: "ELECTROMAGNETISMO", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "METODOLOGÍA DE LA INVESTIGACIÓN", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "ELECTROMAGNETISMO", location: "Laboratorio de Física", type: "class", color: "bg-purple-500/10 text-purple-700 border-purple-200 hover:bg-purple-500/20" },
      { name: "PRÁCTICA PREPROFESIONAL I", location: "Instituciones Educativas", type: "class", color: "bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/20" },
      { name: "Libre", type: "free" }
    ],
    "18:00 - 19:30": [
      { name: "DIDÁCTICA DE LA MATEMÁTICA Y FÍSICA", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "CÁLCULO DIFERENCIAL", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "DIDÁCTICA DE LA MATEMÁTICA Y FÍSICA", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "CÁLCULO DIFERENCIAL", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "Libre", type: "free" }
    ],
    "19:30 - 21:00": [
      { name: "DIDÁCTICA DE LA MATEMÁTICA Y FÍSICA", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "CÁLCULO DIFERENCIAL", location: "Aula 204", type: "class", color: "bg-indigo-500/10 text-indigo-700 border-indigo-200 hover:bg-indigo-500/20" },
      { name: "Libre", type: "free" },
      { name: "Libre", type: "free" },
      { name: "Libre", type: "free" }
    ]
  };

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
    setPageNumber(1);
  }

  // Load items from IndexedDB on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedItems = await localforage.getItem<FileSystemItem[]>('portfolio-docs');
        if (storedItems && storedItems.length > 0) {
          // Recreate object URLs for stored files
          const itemsWithUrls = storedItems.map(item => {
            if (item.fileData) {
              return { ...item, url: URL.createObjectURL(item.fileData as Blob) };
            }
            return item;
          });
          setItems(itemsWithUrls);
        }
      } catch (error) {
        console.error("Error loading documents:", error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadData();
  }, []);

  // Save items to IndexedDB whenever they change
  useEffect(() => {
    if (isLoaded) {
      localforage.setItem('portfolio-docs', items).catch(err => console.error("Error saving docs:", err));
    }
  }, [items, isLoaded]);

  const processFiles = (files: File[] | FileList, targetFolderId: string | null) => {
    const newDocs = Array.from(files).map(file => {
      const extension = file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN';
      let category = 'Otros';

      if (extension === 'PDF') category = 'Lectura';
      else if (['DOC', 'DOCX'].includes(extension)) category = 'Documento';
      else if (['XLS', 'XLSX', 'CSV'].includes(extension)) category = 'Hoja de cálculo';

      const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
      const sizeStr = file.size < 1024 * 1024 ? `${(file.size / 1024).toFixed(0)} KB` : `${sizeInMB} MB`;

      return {
        id: `file-${Date.now()}-${Math.random()}`,
        nombre: file.name,
        isFolder: false,
        parentId: targetFolderId,
        tipo: extension,
        fecha: new Date().toLocaleDateString('es-ES'),
        size: sizeStr,
        category,
        url: URL.createObjectURL(file),
        fileData: file // Store the actual file blob for persistence
      };
    });

    setItems(prev => [...newDocs, ...prev]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPendingUploadFiles(Array.from(e.target.files));
      setUploadTargetFolderId(currentFolderId);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setPendingUploadFiles(Array.from(e.dataTransfer.files));
      setUploadTargetFolderId(currentFolderId);
    }
  };

  const confirmUpload = () => {
    if (pendingUploadFiles) {
      processFiles(pendingUploadFiles, uploadTargetFolderId);
      setPendingUploadFiles(null);
    }
  };

  const cancelUpload = () => {
    setPendingUploadFiles(null);
  };

  const getFolderSize = (folderId: string): number => {
    let size = 0;
    const children = items.filter(i => i.parentId === folderId);
    children.forEach(child => {
      if (child.isFolder) {
        size += getFolderSize(child.id);
      } else if (child.fileData) {
        size += (child.fileData as File).size;
      } else if (child.size) {
        if (child.size.includes('MB')) {
          size += parseFloat(child.size) * 1024 * 1024;
        } else if (child.size.includes('KB')) {
          size += parseFloat(child.size) * 1024;
        }
      }
    });
    return size;
  };

  const formatSize = (bytes: number): string => {
    if (bytes === 0) return '0 KB';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const renderFolderOptions = (parentId: string | null = null, depth: number = 0): React.ReactNode[] => {
    return items
      .filter(i => i.isFolder && i.parentId === parentId)
      .flatMap(folder => [
        <option key={folder.id} value={folder.id}>
          {'\u00A0'.repeat(depth * 4)}{depth > 0 ? '↳ ' : ''}{folder.nombre}
        </option>,
        ...renderFolderOptions(folder.id, depth + 1)
      ]);
  };

  const handleItemDragStart = (e: React.DragEvent, item: FileSystemItem) => {
    e.stopPropagation();
    setDraggedItemId(item.id);
    e.dataTransfer.setData('text/plain', item.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleItemDragOver = (e: React.DragEvent, targetItem: FileSystemItem) => {
    if (targetItem.isFolder && draggedItemId !== targetItem.id) {
      e.preventDefault(); // Allow drop
      e.dataTransfer.dropEffect = 'move';
      setDragOverFolderId(targetItem.id);
    }
  };

  const handleItemDragLeave = (e: React.DragEvent, targetItem: FileSystemItem) => {
    if (targetItem.isFolder && dragOverFolderId === targetItem.id) {
      setDragOverFolderId(null);
    }
  };

  const handleItemDrop = (e: React.DragEvent, targetFolder: FileSystemItem) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverFolderId(null);
    const itemId = e.dataTransfer.getData('text/plain');
    if (itemId && targetFolder.isFolder && itemId !== targetFolder.id) {
      setItems(prev => prev.map(item => 
        item.id === itemId ? { ...item, parentId: targetFolder.id } : item
      ));
    }
    setDraggedItemId(null);
  };

  const handleDownload = (doc: FileSystemItem) => {
    if (doc.isFolder) return;
    
    if (doc.url) {
      const a = document.createElement('a');
      a.href = doc.url;
      a.download = doc.nombre;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      const blob = new Blob(["Contenido de prueba para " + doc.nombre], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.nombre;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Function to recursively find all children of a folder
    const getIdsToDelete = (parentId: string): string[] => {
      const children = items.filter(i => i.parentId === parentId).map(i => i.id);
      let allIds = [...children];
      children.forEach(childId => {
        allIds = [...allIds, ...getIdsToDelete(childId)];
      });
      return allIds;
    };

    const idsToDelete = [id, ...getIdsToDelete(id)];
    setItems(prev => prev.filter(item => !idsToDelete.includes(item.id)));
  };

  const handleView = (doc: FileSystemItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (doc.tipo === 'PDF') {
      setViewingPdf(doc);
    }
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    const newFolder: FileSystemItem = {
      id: `folder-${Date.now()}`,
      nombre: newFolderName.trim(),
      isFolder: true,
      parentId: currentFolderId,
      fecha: new Date().toLocaleDateString('es-ES')
    };
    setItems(prev => [newFolder, ...prev]);
    setNewFolderName("");
    setIsCreatingFolder(false);
  };

  const handleRenameStart = (item: FileSystemItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setRenamingItemId(item.id);
    setRenameValue(item.nombre);
  };

  const handleRenameSubmit = (id: string, e?: React.MouseEvent | React.KeyboardEvent | React.FocusEvent) => {
    if (e) e.stopPropagation();
    if (renameValue.trim()) {
      setItems(prev => prev.map(item => 
        item.id === id ? { ...item, nombre: renameValue.trim() } : item
      ));
    }
    setRenamingItemId(null);
  };

  const getBreadcrumbs = () => {
    const breadcrumbs = [];
    let curr = currentFolderId;
    while (curr) {
      const folder = items.find(i => i.id === curr);
      if (folder) {
        breadcrumbs.unshift(folder);
        curr = folder.parentId;
      } else {
        break;
      }
    }
    return breadcrumbs;
  };

  const getIcon = (item: FileSystemItem) => {
    if (item.isFolder) return <Folder className="text-amber-500 fill-amber-100" />;
    if (item.tipo === 'PDF') return <FileText className="text-red-500" />;
    if (['DOC', 'DOCX'].includes(item.tipo || '')) return <FileIcon className="text-blue-500" />;
    if (['XLS', 'XLSX', 'CSV'].includes(item.tipo || '')) return <FileSpreadsheet className="text-green-500" />;
    return <FileIcon className="text-slate-500" />;
  };

  const breadcrumbs = getBreadcrumbs();
  const currentItems = items.filter(item => item.parentId === currentFolderId);
  const filteredItems = currentItems.filter(item => 
    item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Sort: Folders first, then files
  filteredItems.sort((a, b) => {
    if (a.isFolder && !b.isFolder) return -1;
    if (!a.isFolder && b.isFolder) return 1;
    return a.nombre.localeCompare(b.nombre);
  });

  return (
    <section id="documentos" className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            <span className="text-indigo-600 font-sans font-medium text-xl mr-2">03.</span>
            Documentos y Recursos
          </h2>
          <div className="h-[1px] bg-slate-200 flex-1 max-w-md" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div 
              className={`bg-slate-50 rounded-2xl p-8 border-2 border-dashed text-center transition-colors cursor-pointer group h-full flex flex-col justify-center ${
                isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:bg-indigo-50/50 hover:border-indigo-300'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                multiple 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileUpload}
              />
              <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm transition-transform ${isDragging ? 'scale-110' : 'group-hover:scale-110'}`}>
                <UploadCloud className={`w-8 h-8 ${isDragging ? 'text-indigo-600' : 'text-indigo-500'}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Subir Documento</h3>
              <p className="text-sm text-slate-500 mb-6">
                Arrastra y suelta tus archivos aquí o haz clic para explorar.
                {currentFolderId && <span className="block mt-2 text-indigo-600 font-medium">Se guardará en la carpeta actual</span>}
              </p>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors w-full pointer-events-none">
                Seleccionar Archivos
              </button>
              <p className="text-xs text-slate-400 mt-4">Soporta PDF, DOCX, XLSX (Max 10MB)</p>
            </div>
          </motion.div>

          {/* Documents Table */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col"
          >
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 mb-4 text-sm font-medium text-slate-600 overflow-x-auto pb-2">
              <button 
                onClick={() => setCurrentFolderId(null)} 
                className={`hover:text-indigo-600 transition-colors flex items-center gap-1 ${!currentFolderId ? 'text-indigo-600' : ''}`}
              >
                <Folder size={16} /> Inicio
              </button>
              {breadcrumbs.map(b => (
                <React.Fragment key={b.id}>
                  <ChevronRight size={16} className="text-slate-400 shrink-0" />
                  <button 
                    onClick={() => setCurrentFolderId(b.id)} 
                    className={`hover:text-indigo-600 transition-colors whitespace-nowrap ${currentFolderId === b.id ? 'text-indigo-600' : ''}`}
                  >
                    {b.nombre}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
              {/* Toolbar */}
              <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Buscar documentos..." 
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => setIsScheduleModalOpen(true)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
                  >
                    <Calendar className="w-4 h-4" /> Ver Horario
                  </button>
                  <button 
                    onClick={() => setIsCreatingFolder(true)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition-colors"
                  >
                    <FolderPlus className="w-4 h-4" /> Nueva Carpeta
                  </button>
                  <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    <Filter className="w-4 h-4" /> Filtrar
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto max-h-[500px] overflow-y-auto flex-1">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-slate-50 z-10">
                    <tr className="text-slate-500 text-sm uppercase tracking-wider border-b border-slate-200">
                      <th className="px-6 py-4 font-medium">Nombre</th>
                      <th className="px-6 py-4 font-medium hidden sm:table-cell">Categoría</th>
                      <th className="px-6 py-4 font-medium hidden md:table-cell">Fecha</th>
                      <th className="px-6 py-4 font-medium hidden sm:table-cell">Tamaño</th>
                      <th className="px-6 py-4 font-medium text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredItems.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                          {searchTerm ? 'No se encontraron resultados.' : 'Esta carpeta está vacía.'}
                        </td>
                      </tr>
                    ) : (
                      filteredItems.map((item) => (
                        <tr 
                          key={item.id} 
                          draggable={!item.isFolder}
                          onDragStart={(e) => !item.isFolder && handleItemDragStart(e, item)}
                          onDragEnd={() => setDraggedItemId(null)}
                          onDragOver={(e) => item.isFolder && handleItemDragOver(e, item)}
                          onDragLeave={(e) => item.isFolder && handleItemDragLeave(e, item)}
                          onDrop={(e) => item.isFolder && handleItemDrop(e, item)}
                          className={`hover:bg-slate-50/80 transition-colors group ${item.isFolder ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'} ${draggedItemId === item.id ? 'opacity-50' : ''} ${dragOverFolderId === item.id ? 'bg-indigo-50 border-2 border-indigo-400' : ''}`}
                          onClick={() => item.isFolder && setCurrentFolderId(item.id)}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                                {getIcon(item)}
                              </div>
                              <div>
                                {renamingItemId === item.id ? (
                                  <input
                                    type="text"
                                    value={renameValue}
                                    onChange={(e) => setRenameValue(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') handleRenameSubmit(item.id, e);
                                      if (e.key === 'Escape') setRenamingItemId(null);
                                    }}
                                    onBlur={(e) => handleRenameSubmit(item.id, e)}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                    className="px-2 py-1 border border-indigo-300 rounded text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full max-w-[200px] sm:max-w-[300px]"
                                  />
                                ) : (
                                  <p className={`font-medium max-w-[200px] sm:max-w-[300px] truncate ${item.isFolder ? 'text-indigo-600 group-hover:text-indigo-700' : 'text-slate-900'}`} title={item.nombre}>
                                    {item.nombre}
                                  </p>
                                )}
                                {!item.isFolder && <p className="text-xs text-slate-500 uppercase">{item.tipo}</p>}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 hidden sm:table-cell">
                            {!item.isFolder && item.category && (
                              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                                {item.category}
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500 hidden md:table-cell">{item.fecha}</td>
                          <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                            {item.isFolder ? formatSize(getFolderSize(item.id)) : (item.size || '--')}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              {item.isFolder && (
                                <button 
                                  onClick={(e) => handleRenameStart(item, e)}
                                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" 
                                  title="Renombrar"
                                >
                                  <Edit2 size={18} />
                                </button>
                              )}
                              {!item.isFolder && item.tipo === 'PDF' && (
                                <button 
                                  onClick={(e) => handleView(item, e)}
                                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" 
                                  title="Ver PDF"
                                >
                                  <Eye size={18} />
                                </button>
                              )}
                              {!item.isFolder && (
                                <button 
                                  onClick={(e) => { e.stopPropagation(); handleDownload(item); }}
                                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" 
                                  title="Descargar"
                                >
                                  <Download size={18} />
                                </button>
                              )}
                              <button 
                                onClick={(e) => handleDelete(item.id, e)}
                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                                title="Eliminar"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {pendingUploadFiles && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UploadCloud className="text-indigo-500" /> Guardar Archivos
                </h3>
                <button onClick={cancelUpload} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-slate-600 mb-3">
                  Has seleccionado {pendingUploadFiles.length} archivo(s). ¿Dónde deseas guardarlos?
                </p>
                
                <label className="block text-sm font-medium text-slate-700 mb-2">Carpeta de destino</label>
                <select 
                  value={uploadTargetFolderId || ''} 
                  onChange={(e) => setUploadTargetFolderId(e.target.value || null)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
                >
                  <option value="">Carpeta Principal (Inicio)</option>
                  {renderFolderOptions()}
                </select>
              </div>

              <div className="flex justify-end gap-3">
                <button 
                  onClick={cancelUpload} 
                  className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={confirmUpload} 
                  className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Guardar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Folder Modal */}
      <AnimatePresence>
        {isCreatingFolder && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FolderPlus className="text-indigo-500" /> Crear Nueva Carpeta
                </h3>
                <button onClick={() => setIsCreatingFolder(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              <input 
                type="text" 
                autoFocus
                placeholder="Ej. Informes Mensuales" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                value={newFolderName}
                onChange={e => setNewFolderName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCreateFolder()}
              />
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setIsCreatingFolder(false)} 
                  className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCreateFolder} 
                  disabled={!newFolderName.trim()}
                  className="px-5 py-2.5 text-sm font-medium bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Crear Carpeta
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Schedule Modal */}
      <AnimatePresence>
        {isScheduleModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Horario de Clases</h3>
                    <p className="text-sm text-slate-500">Semestre Académico 2026</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsScheduleModalOpen(false)} 
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                      <tr>
                        <th className="p-4 font-medium text-slate-500 border-b border-slate-200 w-32 text-left pl-6 bg-slate-50 rounded-tl-xl"><Clock size={16} className="inline mr-2" />Hora</th>
                        {dias.map((dia, index) => (
                          <th key={dia} className={`p-4 font-bold text-slate-700 border-b border-slate-200 text-left bg-slate-50 ${index === dias.length - 1 ? 'rounded-tr-xl' : ''}`}>{dia}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {horas.map(hora => (
                        <tr key={hora} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 font-mono text-slate-500 text-sm text-left pl-6 border-r border-slate-100 whitespace-nowrap bg-slate-50/30">{hora}</td>
                          {clases[hora as keyof typeof clases].map((clase, i) => (
                            <td key={i} className="p-2 text-left border-r border-slate-100 last:border-r-0 align-top w-[18%]">
                              {clase.type !== "free" ? (
                                <div className={`border rounded-xl p-3 text-sm shadow-sm transition-all ${clase.color}`}>
                                  <div className="font-bold mb-1.5 leading-tight">{clase.name}</div>
                                  {clase.type !== "break" && (
                                    <div className="flex items-start gap-1.5 text-xs opacity-80 mt-2 font-medium">
                                      <MapPin size={14} className="shrink-0 mt-0.5" /> 
                                      <span className="leading-tight">{clase.location}</span>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <span className="text-slate-300 text-sm block p-2 text-center">-</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={() => setIsScheduleModalOpen(false)}
                  className="px-6 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors shadow-md flex items-center gap-2"
                >
                  <X size={18} /> Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Viewer Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {viewingPdf && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/95 backdrop-blur-sm z-[99999] flex flex-col"
            >
              <div className="p-4 flex items-center justify-between bg-slate-900 text-white shadow-md">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setViewingPdf(null)}
                    className="px-4 py-2 hover:bg-slate-800 rounded-full transition-colors flex items-center gap-2 font-medium"
                  >
                    <ArrowLeft size={20} />
                    <span>Regresar</span>
                  </button>
                  <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>
                  <h3 className="font-medium truncate max-w-[200px] sm:max-w-md text-slate-300">
                    {viewingPdf.nombre}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleDownload(viewingPdf)}
                    className="p-2 hover:bg-slate-800 rounded-full transition-colors flex items-center gap-2 text-indigo-400 hover:text-indigo-300"
                    title="Descargar"
                  >
                    <span className="hidden sm:inline text-sm font-medium">Descargar</span>
                    <Download size={20} />
                  </button>
                  <button 
                    onClick={() => setViewingPdf(null)}
                    className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
                    title="Cerrar"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
              <div className="flex-1 w-full h-full p-2 sm:p-6 md:p-8 overflow-hidden flex flex-col items-center">
                {viewingPdf.url ? (
                  <div className="w-full h-full flex flex-col items-center bg-slate-800 rounded-xl overflow-hidden shadow-2xl relative">
                    {/* PDF Controls */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 bg-slate-900/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-6 shadow-xl border border-slate-700/50">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setScale(s => Math.max(0.5, s - 0.2))}
                          className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                          title="Alejar"
                        >
                          <ZoomOut size={18} />
                        </button>
                        <span className="text-sm font-medium text-slate-300 w-12 text-center">
                          {Math.round(scale * 100)}%
                        </span>
                        <button 
                          onClick={() => setScale(s => Math.min(3, s + 0.2))}
                          className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                          title="Acercar"
                        >
                          <ZoomIn size={18} />
                        </button>
                      </div>
                      
                      <div className="w-px h-6 bg-slate-700"></div>
                      
                      <div className="flex items-center gap-3">
                        <button 
                          disabled={pageNumber <= 1}
                          onClick={() => setPageNumber(p => p - 1)}
                          className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <ChevronRight size={18} className="rotate-180" />
                        </button>
                        <span className="text-sm font-medium text-slate-300">
                          {pageNumber} de {numPages || '--'}
                        </span>
                        <button 
                          disabled={pageNumber >= (numPages || 1)}
                          onClick={() => setPageNumber(p => p + 1)}
                          className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>

                    {/* PDF Document */}
                    <div className="flex-1 w-full overflow-auto flex justify-center p-4">
                      <Document
                        file={viewingPdf.url}
                        onLoadSuccess={onDocumentLoadSuccess}
                        loading={
                          <div className="flex flex-col items-center justify-center h-full text-slate-400">
                            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p>Cargando documento...</p>
                          </div>
                        }
                        error={
                          <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center max-w-md">
                            <FileText size={48} className="mb-4 text-slate-500" />
                            <p className="mb-4">No se pudo cargar el PDF. Es posible que el archivo esté corrupto o no sea válido.</p>
                            <button 
                              onClick={() => handleDownload(viewingPdf)}
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
                            >
                              Descargar en su lugar
                            </button>
                          </div>
                        }
                      >
                        <Page 
                          pageNumber={pageNumber} 
                          scale={scale} 
                          renderTextLayer={false}
                          renderAnnotationLayer={false}
                          className="shadow-lg"
                        />
                      </Document>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 rounded-xl">
                    <div className="text-center text-slate-400">
                      <FileText size={48} className="mx-auto mb-4 opacity-50" />
                      <p>Este es un archivo de demostración.</p>
                      <p className="text-sm mt-2">Sube un PDF real para poder previsualizarlo aquí.</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
