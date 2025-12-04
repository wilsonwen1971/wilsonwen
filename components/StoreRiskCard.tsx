
import React, { useState } from 'react';
import { Store, Issue } from '../types';
import { ChevronRight, Send, AlertCircle, Clock, Construction, AlertTriangle, Wifi, MapPin, Camera } from 'lucide-react';

interface StoreRiskCardProps {
  store: Store;
  onAction: (action: string, storeId: string) => void;
}

export const StoreRiskCard: React.FC<StoreRiskCardProps> = ({ store, onAction }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getIssueStyle = (type: Issue['type']) => {
    switch (type) {
      case 'CRITICAL': return 'bg-red-50 text-red-600 border-red-100';
      case 'WARNING': return 'bg-orange-50 text-orange-600 border-orange-100';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case '清洁卫生': return 'bg-cyan-500';
      case '日常管理': return 'bg-blue-500';
      case '结构设施': return 'bg-purple-500';
      case '原料携入': return 'bg-emerald-500';
      default: return 'bg-gray-400';
    }
  };

  const getIssueIcon = (label: string, type: Issue['type']) => {
    if (label.includes('IoT')) return <Camera className="w-3 h-3 mr-1" />;
    if (label.includes('结构')) return <Construction className="w-3 h-3 mr-1" />;
    
    switch (type) {
      case 'CRITICAL': return <AlertCircle className="w-3 h-3 mr-1" />;
      case 'WARNING': return <AlertTriangle className="w-3 h-3 mr-1" />;
      default: return <AlertTriangle className="w-3 h-3 mr-1" />;
    }
  };

  return (
    <div className="group bg-white p-4 rounded-2xl hover:bg-[#F5F5F7] transition-colors border border-transparent hover:border-gray-200 cursor-pointer relative">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${store.rank <= 3 ? 'bg-[#FF3B30] text-white' : 'bg-gray-200 text-gray-600'}`}>
              No.{store.rank}
            </span>
            <h4 className="font-bold text-[#1D1D1F]">{store.name}</h4>
          </div>
          <p className="text-xs text-[#86868B] mt-0.5 flex items-center gap-1">
            <MapPin size={10} />
            {store.region} | 负责人: {store.manager}
          </p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold leading-none ${store.score < 60 ? 'text-[#FF3B30]' : 'text-[#FF9500]'}`}>
            {store.score}
          </div>
          <div className={`text-[10px] font-medium opacity-80 ${store.score < 60 ? 'text-[#FF3B30]' : 'text-[#FF9500]'}`}>
            {store.score < 60 ? '高风险' : '中风险'}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-3 relative">
        {store.issues.map((issue, index) => (
          <div
            key={index}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border cursor-help transition-transform hover:scale-105 ${getIssueStyle(issue.type)}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {getIssueIcon(issue.label, issue.type)}
            {issue.label}
            
            {/* Evidence Pop-up */}
            {hoveredIndex === index && (
              <div className="absolute left-0 bottom-full mb-2 z-50 bg-white p-2 rounded-xl shadow-xl border border-gray-200 w-64 animate-in fade-in zoom-in duration-200 pointer-events-none">
                <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-2">
                   <img 
                    src={issue.evidenceUrl} 
                    alt="Evidence" 
                    className="w-full h-full object-cover" 
                   />
                   <div className="absolute top-2 left-2 flex flex-col gap-1">
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold text-white uppercase ${issue.type === 'CRITICAL' ? 'bg-red-500' : 'bg-orange-400'}`}>
                        {issue.type}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold text-white ${getCategoryColor(issue.category)}`}>
                        {issue.category}
                      </span>
                   </div>
                   <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] px-2 py-1 truncate">
                     证据快照
                   </div>
                </div>
                <p className="text-xs font-medium text-[#1D1D1F] leading-snug">{issue.description}</p>
                <div className="mt-1 flex gap-1 items-center text-[10px] text-[#86868B]">
                    <Camera size={10} />
                    <span>点击查看高清原图</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Hover Action */}
      <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
         <button 
           onClick={(e) => {
               e.stopPropagation();
               onAction('push', store.id);
           }}
           className="bg-[#1D1D1F] text-white text-xs px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 hover:bg-black active:scale-95 transition-all"
         >
           <Send size={10} />
           催办整改 
         </button>
      </div>
    </div>
  );
};
