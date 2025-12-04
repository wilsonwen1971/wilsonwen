import React from 'react';
import { VendorIssue } from '../types';
import { Zap, MapPin, Copy } from 'lucide-react';

interface VendorAuditProps {
  issues: VendorIssue[];
}

export const VendorAudit: React.FC<VendorAuditProps> = ({ issues }) => {
  const getIcon = (type: VendorIssue['type']) => {
    switch(type) {
      case 'FLASH': return <Zap className="w-4 h-4 text-amber-500" />;
      case 'GHOST': return <MapPin className="w-4 h-4 text-red-500" />;
      case 'COPYPASTE': return <Copy className="w-4 h-4 text-blue-500" />;
    }
  };

  const getTypeLabel = (type: VendorIssue['type']) => {
    switch(type) {
      case 'FLASH': return '闪电侠 (过快)';
      case 'GHOST': return '幽灵签到 (GPS)';
      case 'COPYPASTE': return '复制粘贴 (报告)';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 h-full flex flex-col">
      <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-lg">
        <h3 className="font-semibold text-slate-700 flex items-center gap-2">
          <span className="text-base">🛡️ 服务商合规审计</span>
        </h3>
        <span className="text-xs text-red-500 font-medium px-2 py-0.5 bg-red-50 rounded-full border border-red-100">
          异常 {issues.length}
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {issues.map((issue) => (
          <div key={issue.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
            <div className="mt-0.5 bg-white p-1.5 rounded-full border border-slate-100 shadow-sm">
              {getIcon(issue.type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-700">{getTypeLabel(issue.type)}</span>
                <span className="text-[10px] text-slate-400">{issue.time}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2">{issue.details}</p>
              <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-500">
                <span className="px-1.5 py-0.5 bg-slate-200 rounded text-slate-700 font-medium">{issue.vendor}</span>
                <span>技术员: {issue.technician}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-3 border-t border-slate-100 bg-slate-50 rounded-b-lg">
        <div className="text-xs text-slate-500 font-medium mb-2">返工率黑榜 Top 3</div>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] font-bold">1</span>
            <span>安洁-王强 (15%)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-4 h-4 rounded-full bg-orange-500 text-white flex items-center justify-center text-[10px] font-bold">2</span>
            <span>卫邦-张伟 (12%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};