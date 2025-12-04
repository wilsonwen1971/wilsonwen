
import React from 'react';
import { X, TrendingDown, TrendingUp, AlertCircle, Award } from 'lucide-react';
import { Store } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ScoreDetailModalProps {
  isOpen: boolean;
  store: Store | null;
  onClose: () => void;
}

export const ScoreDetailModal: React.FC<ScoreDetailModalProps> = ({ isOpen, store, onClose }) => {
  if (!isOpen || !store) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#F5F5F7] px-6 py-4 flex justify-between items-center border-b border-gray-200">
          <div>
            <h3 className="font-bold text-lg text-[#1D1D1F]">风险评分深度分析</h3>
            <p className="text-xs text-[#86868B] mt-0.5">{store.name} (当前: {store.score}分)</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 transition-colors">
            <X className="w-5 h-5 text-[#86868B]" />
          </button>
        </div>

        <div className="p-6 space-y-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
          
          {/* Trend Chart */}
          <section>
            <h4 className="text-sm font-bold text-[#1D1D1F] mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#0071e3]" /> 评分历史趋势 (近6个月)
            </h4>
            <div className="h-48 w-full bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={store.scoreHistory || []}>
                   <defs>
                      <linearGradient id="colorScoreModal" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#0071e3" stopOpacity={0.2}/>
                         <stop offset="95%" stopColor="#0071e3" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid vertical={false} stroke="#f0f0f0" />
                   <XAxis dataKey="month" tick={{fontSize: 12, fill: '#86868B'}} axisLine={false} tickLine={false} />
                   <YAxis domain={[0, 100]} hide />
                   <Tooltip 
                      contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} 
                      itemStyle={{color: '#0071e3', fontWeight: 'bold'}}
                   />
                   <Area type="monotone" dataKey="score" stroke="#0071e3" strokeWidth={3} fillOpacity={1} fill="url(#colorScoreModal)" />
                 </AreaChart>
               </ResponsiveContainer>
            </div>
          </section>

          {/* Breakdown Table */}
          <section>
             <h4 className="text-sm font-bold text-[#1D1D1F] mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-orange-500" /> 分数构成说明
            </h4>
            <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
               <table className="w-full text-sm text-left">
                  <thead className="bg-gray-100 text-xs text-gray-500 uppercase">
                     <tr>
                        <th className="px-4 py-3 font-medium">考核维度</th>
                        <th className="px-4 py-3 font-medium text-right">得分 / 满分</th>
                        <th className="px-4 py-3 font-medium">扣分原因 / 备注</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {store.scoreBreakdown ? store.scoreBreakdown.map((item, idx) => (
                        <tr key={idx} className="bg-white">
                           <td className="px-4 py-3 font-medium text-[#1D1D1F]">{item.category}</td>
                           <td className="px-4 py-3 text-right">
                              <span className={`font-bold ${item.score < item.max ? 'text-red-500' : 'text-green-600'}`}>
                                 {item.score}
                              </span>
                              <span className="text-gray-400 text-xs"> / {item.max}</span>
                           </td>
                           <td className="px-4 py-3 text-xs text-gray-500">
                              {item.reason ? (
                                 <span className="flex items-center gap-1">
                                    <AlertCircle size={12} className="text-red-400" /> {item.reason}
                                 </span>
                              ) : <span className="text-green-600">无扣分项</span>}
                           </td>
                        </tr>
                     )) : (
                        <tr><td colSpan={3} className="px-4 py-4 text-center text-gray-400 text-xs">暂无详细构成数据</td></tr>
                     )}
                  </tbody>
               </table>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
