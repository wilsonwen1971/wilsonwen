
import React from 'react';
import { X, AlertTriangle, Send, CheckCircle2 } from 'lucide-react';
import { Store } from '../types';

export interface RiskDetailItem {
  id: string;
  storeName: string;
  riskSummary: string;
  level: 'High' | 'Medium';
  status: string;
}

interface RiskDetailListModalProps {
  isOpen: boolean;
  title: string;
  items: RiskDetailItem[];
  onClose: () => void;
  onUrge: (storeId: string) => void;
  onStoreClick?: (storeId: string) => void;
}

export const RiskDetailListModal: React.FC<RiskDetailListModalProps> = ({ isOpen, title, items, onClose, onUrge, onStoreClick }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#F5F5F7] px-6 py-4 flex justify-between items-center border-b border-gray-200 shrink-0">
          <div>
            <h3 className="font-bold text-lg text-[#1D1D1F] flex items-center gap-2">
              <span className="w-2 h-6 bg-[#0071e3] rounded-full"></span>
              {title}
            </h3>
            <p className="text-xs text-[#86868B] mt-0.5 ml-4">共 {items.length} 条记录</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 transition-colors">
            <X className="w-5 h-5 text-[#86868B]" />
          </button>
        </div>

        {/* List Content */}
        <div className="overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 hover:shadow-md transition-all group">
                <div className="flex justify-between items-start">
                  <div 
                    className={`flex-1 ${onStoreClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onStoreClick && onStoreClick(item.id)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-bold text-[#1D1D1F] ${onStoreClick ? 'group-hover:text-[#0071e3] transition-colors' : ''}`}>
                        {item.storeName}
                      </h4>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        item.level === 'High' 
                          ? 'bg-red-100 text-red-600' 
                          : 'bg-orange-100 text-orange-600'
                      }`}>
                        {item.level === 'High' ? '高风险' : '中风险'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">{item.riskSummary}</p>
                  </div>
                  
                  <div className="ml-4 flex items-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onUrge(item.id);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 hover:bg-[#1D1D1F] hover:text-white text-[#1D1D1F] text-xs font-medium rounded-full transition-all active:scale-95"
                    >
                      <Send size={12} />
                      催办督办
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-40 flex flex-col items-center justify-center text-gray-400">
              <CheckCircle2 size={32} className="mb-2 opacity-20" />
              <p className="text-sm">该分类下暂无风险记录</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F5F5F7]/50 border-t border-gray-200 text-center text-xs text-gray-400 shrink-0">
           显示前 50 条记录
        </div>
      </div>
    </div>
  );
};
