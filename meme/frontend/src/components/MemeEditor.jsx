import React, { useState, useRef, useEffect } from 'react';
import { useMeme } from '../context/MemeContext';
import { Download, Plus, Trash2, Upload, RefreshCw, Type } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

const PRESET_TEMPLATES = [
  { id: 'drake', name: 'Drake Hotline Bling', url: 'https://api.memegen.link/images/drake.png' },
  { id: 'boyfriend', name: 'Distracted Boyfriend', url: 'https://api.memegen.link/images/boyfriend.png' },
  { id: 'two_buttons', name: 'Two Buttons', url: 'https://api.memegen.link/images/two_buttons.png' },
  { id: 'change_my_mind', name: 'Change My Mind', url: 'https://api.memegen.link/images/change.png' },
  { id: 'doge', name: 'Doge', url: 'https://api.memegen.link/images/doge.png' },
];

export default function MemeEditor({ initialMemeUrl }) {
  const { showToast, incrementGenerated } = useMeme();
  const [imageUrl, setImageUrl] = useState(initialMemeUrl || PRESET_TEMPLATES[0].url);
  const [textItems, setTextItems] = useState([
    {
      id: 'top-text',
      text: 'TOP TEXT',
      x: 50,
      y: 10,
      fontSize: 32,
      color: '#ffffff',
      strokeColor: '#000000',
      bold: true,
      italic: false
    },
    {
      id: 'bottom-text',
      text: 'BOTTOM TEXT',
      x: 50,
      y: 85,
      fontSize: 32,
      color: '#ffffff',
      strokeColor: '#000000',
      bold: true,
      italic: false
    }
  ]);
  const [selectedItemId, setSelectedItemId] = useState('top-text');
  const [isExporting, setIsExporting] = useState(false);

  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const fileInputRef = useRef(null);

  // Dragging coordinates
  const dragInfo = useRef({
    itemId: null,
    startX: 0,
    startY: 0,
    startItemX: 0,
    startItemY: 0
  });

  // Sync initial URL
  useEffect(() => {
    if (initialMemeUrl) {
      setImageUrl(initialMemeUrl);
    }
  }, [initialMemeUrl]);

  const handleSelectPreset = (url) => {
    setImageUrl(url);
    showToast('Template loaded', 'success');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageUrl(event.target.result);
      showToast('Custom template uploaded!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleAddTextBox = () => {
    const newId = `text-${Date.now()}`;
    const newItem = {
      id: newId,
      text: 'NEW TEXT',
      x: 50,
      y: 50,
      fontSize: 24,
      color: '#ffffff',
      strokeColor: '#000000',
      bold: true,
      italic: false
    };
    setTextItems(prev => [...prev, newItem]);
    setSelectedItemId(newId);
    showToast('New text box added', 'info');
  };

  const handleDeleteTextBox = (id) => {
    setTextItems(prev => prev.filter(item => item.id !== id));
    if (selectedItemId === id) {
      setSelectedItemId(null);
    }
    showToast('Text box removed', 'info');
  };

  const updateSelectedField = (field, value) => {
    setTextItems(prev => prev.map(item => {
      if (item.id === selectedItemId) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const handlePointerDown = (e, item) => {
    e.stopPropagation();
    setSelectedItemId(item.id);

    const rect = containerRef.current.getBoundingClientRect();
    dragInfo.current = {
      itemId: item.id,
      startX: e.clientX,
      startY: e.clientY,
      startItemX: item.x,
      startItemY: item.y,
      containerRect: rect
    };

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = (e) => {
    const { itemId, startX, startY, startItemX, startItemY, containerRect } = dragInfo.current;
    if (!itemId) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    const dxPercent = (dx / containerRect.width) * 100;
    const dyPercent = (dy / containerRect.height) * 100;

    const newX = Math.max(0, Math.min(100, startItemX + dxPercent));
    const newY = Math.max(0, Math.min(100, startItemY + dyPercent));

    setTextItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, x: Math.round(newX), y: Math.round(newY) };
      }
      return item;
    }));
  };

  const handlePointerUp = () => {
    dragInfo.current = { itemId: null };
    document.removeEventListener('pointermove', handlePointerMove);
    document.removeEventListener('pointerup', handlePointerUp);
  };

  const handleReset = () => {
    setTextItems([
      { id: 'top-text', text: 'TOP TEXT', x: 50, y: 10, fontSize: 32, color: '#ffffff', strokeColor: '#000000', bold: true, italic: false },
      { id: 'bottom-text', text: 'BOTTOM TEXT', x: 50, y: 85, fontSize: 32, color: '#ffffff', strokeColor: '#000000', bold: true, italic: false }
    ]);
    setSelectedItemId('top-text');
    showToast('Editor reset', 'info');
  };

  const handleExport = () => {
    if (isExporting) return;
    setIsExporting(true);
    showToast('Exporting high-quality meme...', 'info');

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const displayWidth = imageRef.current.clientWidth;

      textItems.forEach(item => {
        const pixelX = (item.x / 100) * canvas.width;
        const pixelY = (item.y / 100) * canvas.height;

        const ratio = item.fontSize / displayWidth;
        const scaledFontSize = ratio * canvas.width;

        let fontStyle = '';
        if (item.italic) fontStyle += 'italic ';
        if (item.bold) fontStyle += 'bold ';
        ctx.font = `${fontStyle}${scaledFontSize}px Impact, Outfit, "Arial Black", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';

        const lines = item.text.split('\n');
        const lineHeight = scaledFontSize * 1.1;

        lines.forEach((line, index) => {
          const lineY = pixelY + index * lineHeight;

          ctx.strokeStyle = item.strokeColor;
          ctx.lineWidth = scaledFontSize / 7;
          ctx.lineJoin = 'round';
          ctx.strokeText(line, pixelX, lineY);

          ctx.fillStyle = item.color;
          ctx.fillText(line, pixelX, lineY);
        });
      });

      try {
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `memeverse-${Date.now()}.png`;
        link.href = dataUrl;
        link.click();

        incrementGenerated();

        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        showToast('Meme exported successfully!', 'success');
      } catch (err) {
        console.error(err);
        showToast('Export failed. CORS blocks might prevent downloading Reddit images directly.', 'error');
      } finally {
        setIsExporting(false);
      }
    };

    img.onerror = () => {
      showToast('Failed to load image for rendering.', 'error');
      setIsExporting(false);
    };
  };

  const selectedItem = textItems.find(item => item.id === selectedItemId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto px-4 select-none">
      {/* 1. Left Panel - Template Select & Settings (Figma Sidebar Style) */}
      <div className="lg:col-span-4 flex flex-col gap-6 glass-panel rounded-3xl p-5 border border-white/10 dark:border-white/5 shadow-2xl">
        
        {/* Preset Selector */}
        <div>
          <h3 className="text-xs font-mono font-bold text-slate-500 dark:text-dark-400 mb-3.5 flex items-center gap-2 uppercase tracking-wider">
            <RefreshCw className="w-4 h-4 text-brand-500" />
            Template Deck
          </h3>
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
            {PRESET_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                onClick={() => handleSelectPreset(tmpl.url)}
                className={`flex-shrink-0 group relative w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all ${
                  imageUrl === tmpl.url 
                    ? 'border-brand-500 scale-95 shadow-md shadow-brand-500/20' 
                    : 'border-slate-200 dark:border-white/10 hover:border-slate-400'
                }`}
              >
                <img src={tmpl.url} alt={tmpl.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold text-center px-1 truncate w-full">{tmpl.name}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-white/5 flex flex-col sm:flex-row gap-2.5">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current.click()}
              className="flex-1 py-3 px-4 rounded-full border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-dark-200 bg-white/40 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center gap-2 transition-all active:scale-[0.97]"
            >
              <Upload className="w-4 h-4" />
              Upload Local
            </button>
            <button
              onClick={handleReset}
              className="py-3 px-4 rounded-full border border-transparent text-xs font-bold text-slate-500 hover:text-rose-500 hover:bg-rose-500/5 transition-all flex items-center justify-center gap-2 active:scale-[0.97]"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Text Settings Box */}
        {selectedItem ? (
          <div className="border-t border-slate-200/50 dark:border-white/5 pt-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-mono font-bold text-slate-500 dark:text-dark-400 flex items-center gap-2 uppercase tracking-wider">
                <Type className="w-4 h-4 text-brand-500" />
                Text Styling
              </h3>
              {selectedItemId !== 'top-text' && selectedItemId !== 'bottom-text' && (
                <button
                  onClick={() => handleDeleteTextBox(selectedItemId)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                  title="Delete text box"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-wider mb-1.5">
                  Overlay Text
                </label>
                <textarea
                  value={selectedItem.text}
                  onChange={(e) => updateSelectedField('text', e.target.value)}
                  rows="2"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 dark:border-white/5 bg-white/40 dark:bg-white/5 text-slate-800 dark:text-dark-100 text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all"
                  placeholder="Enter text..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-wider mb-1.5">
                    Font Size ({selectedItem.fontSize}px)
                  </label>
                  <div className="pt-2">
                    <input
                      type="range"
                      min="10"
                      max="80"
                      value={selectedItem.fontSize}
                      onChange={(e) => updateSelectedField('fontSize', parseInt(e.target.value))}
                      className="custom-slider"
                    />
                  </div>
                </div>

                <div className="flex gap-2 items-end">
                  <button
                    onClick={() => updateSelectedField('bold', !selectedItem.bold)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      selectedItem.bold 
                        ? 'bg-brand-500 border-transparent text-white' 
                        : 'border-slate-200 dark:border-white/10 text-slate-650 dark:text-dark-300 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    B
                  </button>
                  <button
                    onClick={() => updateSelectedField('italic', !selectedItem.italic)}
                    className={`flex-1 py-2.5 rounded-xl text-xs italic font-bold border transition-all ${
                      selectedItem.italic 
                        ? 'bg-brand-500 border-transparent text-white' 
                        : 'border-slate-200 dark:border-white/10 text-slate-650 dark:text-dark-300 hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    I
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-wider mb-1.5">
                    Text Fill
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={selectedItem.color}
                      onChange={(e) => updateSelectedField('color', e.target.value)}
                      className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border border-slate-200 dark:border-white/10"
                    />
                    <span className="text-xs font-mono font-semibold">{selectedItem.color}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-wider mb-1.5">
                    Outline
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={selectedItem.strokeColor}
                      onChange={(e) => updateSelectedField('strokeColor', e.target.value)}
                      className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border border-slate-200 dark:border-white/10"
                    />
                    <span className="text-xs font-mono font-semibold">{selectedItem.strokeColor}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="border-t border-slate-200/50 dark:border-white/5 pt-4 text-center text-slate-400 dark:text-dark-500 text-xs font-bold uppercase tracking-wider">
            Click on any text overlay to customize styling parameters.
          </div>
        )}
      </div>

      {/* 2. Right Panel - Live Preview & Controls */}
      <div className="lg:col-span-8 flex flex-col gap-6 items-center w-full">
        {/* Relative Preview Sandbox */}
        <div 
          ref={containerRef}
          className="relative w-full rounded-3xl overflow-hidden border border-slate-200/50 dark:border-white/5 bg-checkerboard shadow-2xl flex items-center justify-center select-none"
          style={{ minHeight: '380px', maxHeight: '550px' }}
        >
          {/* Main Template Image */}
          <img
            ref={imageRef}
            src={imageUrl}
            alt="Meme Template"
            className="max-w-full max-h-[550px] object-contain pointer-events-none p-1"
          />

          {/* Draggable Text Overlays */}
          {textItems.map((item) => {
            const isSelected = item.id === selectedItemId;
            const lines = item.text.split('\n');
            
            return (
              <div
                key={item.id}
                onPointerDown={(e) => handlePointerDown(e, item)}
                className={`absolute cursor-move px-3 py-1.5 rounded-xl transition-all text-center leading-tight whitespace-nowrap active:cursor-grabbing select-none ${
                  isSelected 
                    ? 'ring-2 ring-brand-500 bg-black/10 dark:bg-white/10 shadow-lg' 
                    : 'hover:ring-1 hover:ring-dashed hover:ring-slate-400'
                }`}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {lines.map((line, idx) => (
                  <div
                    key={idx}
                    className="text-shadow font-extrabold uppercase tracking-wide break-words"
                    style={{
                      fontSize: `${item.fontSize}px`,
                      color: item.color,
                      textShadow: `-2px -2px 0 ${item.strokeColor}, 2px -2px 0 ${item.strokeColor}, -2px 2px 0 ${item.strokeColor}, 2px 2px 0 ${item.strokeColor}`,
                      fontFamily: 'Impact, Outfit, sans-serif',
                      fontStyle: item.italic ? 'italic' : 'normal',
                      fontWeight: item.bold ? '800' : 'normal',
                    }}
                  >
                    {line || ' '}
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="w-full flex flex-col sm:flex-row justify-between gap-4">
          <button
            onClick={handleAddTextBox}
            className="py-3.5 px-6 rounded-full border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 bg-white/40 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-all active:scale-[0.98]"
          >
            <Plus className="w-5 h-5 text-brand-500" />
            Add Custom Text
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex-1 py-3.5 px-6 rounded-full bg-gradient-to-r from-brand-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50"
          >
            <Download className="w-5 h-5" />
            {isExporting ? 'Compiling Canvas...' : 'Compile & Export'}
          </button>
        </div>
      </div>
    </div>
  );
}
