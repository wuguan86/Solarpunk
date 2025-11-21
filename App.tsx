
import React, { useState, useRef, useEffect } from 'react';
import { NAV_DATA } from './data';
import { 
  BrainCircuit, 
  Cloud, 
  Video, 
  Briefcase, 
  Bot, 
  Palette, 
  Film, 
  Wrench, 
  Eraser,
  UserSquare,
  Music,
  MapPin,
  FileVideo,
  Leaf,
  Sun,
  Tag
} from 'lucide-react';

// Icon mapping helper
const getIcon = (name: string, className: string) => {
  const icons: Record<string, React.ReactNode> = {
    BrainCircuit: <BrainCircuit className={className} />,
    Cloud: <Cloud className={className} />,
    Video: <Video className={className} />,
    Briefcase: <Briefcase className={className} />,
    Bot: <Bot className={className} />,
    Palette: <Palette className={className} />,
    Film: <Film className={className} />,
    Wrench: <Wrench className={className} />,
    Eraser: <Eraser className={className} />,
    UserSquare: <UserSquare className={className} />,
    Music: <Music className={className} />,
    MapPin: <MapPin className={className} />,
    FileVideo: <FileVideo className={className} />,
  };
  return icons[name] || <Leaf className={className} />;
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>(NAV_DATA.categories[0].id);
  
  const activeCategoryData = NAV_DATA.categories.find(c => c.id === activeCategory);
  const filteredItems = activeCategoryData?.items || [];

  const handleNavClick = (id: string) => {
    setActiveCategory(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col text-[#2c4f42]">
      {/* Header - Glassmorphism */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-emerald-100 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between relative">
           {/* Logo Area */}
           <div className="flex items-center gap-3 mb-0 md:mb-0">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-yellow-300 flex items-center justify-center text-white shadow-inner flex-shrink-0">
               <Sun className="w-6 h-6" />
             </div>
             <h1 className="text-xl md:text-2xl font-bold tracking-tight text-emerald-900 flex flex-col leading-none">
               <span>魔方视界</span>
               <span className="text-xs font-normal text-emerald-600 uppercase tracking-widest">Solarpunk Nav</span>
             </h1>
           </div>
        </div>

        {/* Wrapped Tabs */}
        <div className="w-full border-t border-emerald-50 bg-white/50">
          <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-5">
            <nav className="flex flex-wrap justify-start gap-3">
              {NAV_DATA.categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => handleNavClick(category.id)}
                    className={`
                      flex items-center gap-2.5 px-6 py-3 rounded-full font-medium text-base transition-all duration-300 border
                      ${isActive 
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-md shadow-emerald-200 scale-105' 
                        : 'bg-white/60 text-emerald-700 border-emerald-100 hover:bg-white hover:border-emerald-300 hover:shadow-sm'}
                    `}
                  >
                    {getIcon(category.iconName, isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-emerald-500/80")}
                    <span>{category.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 md:px-8 py-8">
         {activeCategoryData && (
           <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Category Header */}
              <div className="mb-8 flex items-end gap-4">
                <div className="relative">
                  <div className="absolute -inset-4 bg-yellow-200/30 rounded-full blur-xl"></div>
                  <h2 className="relative text-3xl md:text-4xl font-bold text-emerald-900 tracking-tight">
                    {activeCategoryData.title}
                  </h2>
                </div>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-emerald-200 to-transparent mb-2"></div>
                <span className="text-sm font-mono text-emerald-600/60 mb-1 flex-shrink-0">
                  {activeCategoryData.items.length} 个资源
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full"
                  >
                    <div className="h-full bg-white/60 backdrop-blur-sm border border-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] p-5 rounded-3xl transition-all duration-300 hover:shadow-[0_8px_20px_-4px_rgba(16,185,129,0.15)] hover:-translate-y-1 hover:bg-white relative overflow-hidden flex flex-col">
                       {/* Decorative gradient blob on hover */}
                       <div className="absolute -right-10 -top-10 w-24 h-24 bg-gradient-to-br from-emerald-100 to-yellow-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                       
                       <div className="flex justify-between items-start mb-3 relative z-10">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#e6f7f0] to-[#fcfde9] border border-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                            <span className="text-lg font-bold bg-gradient-to-br from-emerald-600 to-yellow-600 bg-clip-text text-transparent">
                              {item.text.charAt(0)}
                            </span>
                          </div>
                          <div className="text-emerald-300 group-hover:text-emerald-500 transition-colors">
                            <Leaf className="w-4 h-4 rotate-45" />
                          </div>
                       </div>
                       
                       <h3 className="text-base font-bold text-gray-800 mb-1 relative z-10 group-hover:text-emerald-800 transition-colors">
                         {item.text}
                       </h3>
                       <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 relative z-10 mb-3 flex-1">
                         {item.description || "暂无描述"}
                       </p>

                       {/* Price Tag Line */}
                       <div className="relative z-10 border-t border-emerald-50 pt-2 mt-auto">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50/50 text-emerald-700 text-[10px] font-medium border border-emerald-100/50 group-hover:bg-emerald-100/50 group-hover:border-emerald-200 transition-colors">
                            <Tag className="w-3 h-3" />
                            <span>{item.priceTag || "未知"}</span>
                          </div>
                       </div>
                    </div>
                  </a>
                ))}
              </div>
           </div>
         )}
      </main>
    </div>
  );
}
