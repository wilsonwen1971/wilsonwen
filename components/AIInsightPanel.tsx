import React from 'react';
import { Bot, X, Loader2, Sparkles } from 'lucide-react';

interface AIInsightPanelProps {
  isOpen: boolean;
  isLoading: boolean;
  content: string;
  onClose: () => void;
  onGenerate: () => void;
}

export const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ isOpen, isLoading, content, onClose, onGenerate }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-white/20 animate-in zoom-in-95 duration-200 ring-1 ring-black/5">
        <div className="bg-gradient-to-r from-[#0071e3] to-[#42a1ff] p-5 flex justify-between items-center text-white relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold text-lg tracking-tight">AI 风险决策简报</h3>
          </div>
          <button onClick={onClose} className="relative z-10 hover:bg-white/20 p-1 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 min-h-[200px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-8 text-[#0071e3]">
              <Loader2 className="w-8 h-8 animate-spin mb-3" />
              <p className="text-sm font-medium">正在分析实时风险数据...</p>
            </div>
          ) : (
            <div className="prose prose-sm prose-slate max-w-none">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <p className="whitespace-pre-wrap text-[#1D1D1F] leading-relaxed font-medium">
                  {content || "暂无分析结果，点击刷新按钮开始生成。"}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
          <button 
            onClick={onGenerate}
            disabled={isLoading}
            className="px-5 py-2.5 bg-[#1D1D1F] hover:bg-black text-white rounded-full text-sm font-medium transition-all flex items-center gap-2 disabled:opacity-50 active:scale-95 shadow-md"
          >
            {isLoading ? '处理中...' : '刷新分析'}
          </button>
        </div>
      </div>
    </div>
  );
};