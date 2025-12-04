import React from 'react';
import { ArrowDown, ArrowUp, AlertTriangle, AlertOctagon, Clock, ShieldAlert, Wifi, WifiOff } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subValue?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  type: 'score' | 'critical' | 'overdue' | 'vendor' | 'iot' | 'neutral';
  onClick?: () => void;
  className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, subValue, trend, trendValue, type, onClick, className = "" }) => {
  let icon;
  let colorClass = "text-[#1D1D1F]";
  
  switch (type) {
    case 'score':
      // Icon handling can be externalized or specific here
      break;
    case 'critical':
      icon = <AlertOctagon className="w-5 h-5 text-[#FF3B30] animate-pulse" />;
      colorClass = "text-[#FF3B30]";
      break;
    case 'overdue':
      icon = <Clock className="w-5 h-5 text-[#FF9500]" />;
      colorClass = "text-[#FF9500]";
      break;
    case 'iot':
      icon = <Wifi className="w-5 h-5 text-[#34C759]" />;
      colorClass = "text-[#34C759]";
      break;
    case 'vendor':
      icon = <AlertTriangle className="w-5 h-5 text-[#FF9500]" />;
      colorClass = "text-[#FF9500]";
      break;
    default:
      colorClass = "text-[#1D1D1F]";
  }

  // Visual override for specific dashboard needs
  if (type === 'score') {
     const scoreNum = typeof value === 'string' ? parseFloat(value) : value;
     if(scoreNum < 80) colorClass = "text-[#FF3B30]";
     else if(scoreNum < 90) colorClass = "text-[#FF9500]";
     else colorClass = "text-[#34C759]";
  }

  return (
    <div 
      className={`relative flex flex-col justify-between p-5 rounded-3xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 bg-white h-32 cursor-pointer hover:shadow-md transition-shadow overflow-hidden group ${className}`}
      onClick={onClick}
    >
      {type === 'critical' && <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/5 rounded-bl-full -mr-8 -mt-8" />}
      
      <div className="flex justify-between items-start z-10">
        <span className="text-[13px] font-semibold text-[#86868B] uppercase tracking-wider">{title}</span>
        {icon}
      </div>
      
      <div className="flex items-end justify-between z-10">
        <div className="flex flex-col">
          <span className={`text-3xl font-bold tracking-tight ${colorClass}`}>{value}</span>
          
          <div className="flex items-center gap-2 mt-1">
            {subValue && <span className="text-xs font-medium text-[#86868B]">{subValue}</span>}
            
            {trend && trendValue && (
              <div className={`flex items-center text-xs font-medium ${trend === 'down' ? 'text-[#FF3B30]' : 'text-[#34C759]'}`}>
                {trend === 'down' ? <ArrowDown className="w-3 h-3 mr-1" /> : <ArrowUp className="w-3 h-3 mr-1" />}
                {trendValue}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};