import React, { useState, useEffect } from 'react';
import { X, Users, AlertTriangle, Calendar, Send, CheckSquare, Square } from 'lucide-react';
import { Store } from '../types';

interface RectificationModalProps {
  isOpen: boolean;
  store: Store | null;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const RECIPIENTS = [
  { id: 'region_mgr', label: '大区经理' },
  { id: 'store_mgr', label: '门店经理' },
  { id: 'pco_lead', label: 'PCO负责人' },
  { id: 'eng_dept', label: '工程部' },
];

export const RectificationModal: React.FC<RectificationModalProps> = ({ isOpen, store, onClose, onSubmit }) => {
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>(['store_mgr', 'pco_lead']);
  const [description, setDescription] = useState('');
  const [actionReq, setActionReq] = useState('立即开展全面消杀与结构封堵，并提交整改报告。');
  const [deadline, setDeadline] = useState('');

  // Reset form when store changes or modal opens
  useEffect(() => {
    if (isOpen && store) {
      const riskLabels = store.issues.map(i => i.label).join('、');
      setDescription(`监测到 ${store.name} 存在 ${riskLabels} 等风险问题，综合评分仅 ${store.score} 分，属于高风险状态。`);
      
      // Default deadline to 3 days later
      const date = new Date();
      date.setDate(date.getDate() + 3);
      setDeadline(date.toISOString().split('T')[0]);
    }
  }, [isOpen, store]);

  if (!isOpen || !store) return null;

  const toggleRecipient = (id: string) => {
    setSelectedRecipients(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    onSubmit({
      storeId: store.id,
      storeName: store.name,
      recipients: selectedRecipients.map(id => RECIPIENTS.find(r => r.id === id)?.label),
      description,
      actionReq,
      deadline
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#F5F5F7] px-6 py-4 flex justify-between items-center border-b border-gray-200">
          <div>
            <h3 className="font-bold text-lg text-[#1D1D1F] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#FF3B30]" />
              紧急整改督办单
            </h3>
            <p className="text-xs text-[#86868B] mt-0.5">针对: <span className="font-medium text-[#1D1D1F]">{store.name}</span></p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 transition-colors">
            <X className="w-5 h-5 text-[#86868B]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          
          {/* Recipients */}
          <div>
            <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 flex items-center gap-1">
              <Users className="w-3 h-3" /> 抄送对象
            </label>
            <div className="flex flex-wrap gap-2">
              {RECIPIENTS.map(r => {
                const isSelected = selectedRecipients.includes(r.id);
                return (
                  <button
                    key={r.id}
                    onClick={() => toggleRecipient(r.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                      isSelected 
                        ? 'bg-[#0071e3] text-white border-[#0071e3]' 
                        : 'bg-white text-[#1D1D1F] border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {isSelected ? <CheckSquare size={14} /> : <Square size={14} />}
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 block">
              风险简述
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all resize-none outline-none border"
              rows={3}
            />
          </div>

          {/* Action & Deadline Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 block">
                跟进要求
              </label>
              <input
                type="text"
                value={actionReq}
                onChange={(e) => setActionReq(e.target.value)}
                className="w-full px-3 py-2 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all outline-none"
              />
            </div>
            <div className="col-span-1">
              <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> 截止日期
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all outline-none"
              />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F5F5F7]/50 border-t border-gray-200 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-full text-sm font-medium text-[#1D1D1F] hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
          >
            取消
          </button>
          <button 
            onClick={handleSubmit}
            className="px-5 py-2 rounded-full text-sm font-medium text-white bg-[#1D1D1F] hover:bg-black flex items-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            <Send size={14} />
            发送督办指令
          </button>
        </div>

      </div>
    </div>
  );
};