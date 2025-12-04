import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';
import { StructuralData } from '../types';

export interface RiskStageData {
  stage: string;
  high: number;
  medium: number;
  total?: number; // Calculated internally usually
  rawItems?: any[]; // For drilldown
}

interface RiskFunnelProps {
  data: RiskStageData[];
  onBarClick?: (data: RiskStageData) => void;
}

export const RiskFunnel: React.FC<RiskFunnelProps> = ({ data, onBarClick }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-1">
        <h4 className="text-sm font-semibold text-slate-700">风险解决进度概览</h4>
      </div>
      <div className="flex-1 min-h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            barSize={24}
          >
            <XAxis type="number" hide />
            <YAxis 
              dataKey="stage" 
              type="category" 
              width={85} 
              tick={{fontSize: 11, fill: '#64748b', fontWeight: 500}} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{fill: '#f1f5f9', radius: 4}}
              contentStyle={{backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px'}}
            />
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconSize={8}
              wrapperStyle={{ fontSize: '10px' }}
            />
            <Bar 
              dataKey="high" 
              name="高风险" 
              stackId="a" 
              fill="#FF3B30" 
              radius={[0, 0, 0, 0]} 
              onClick={(data) => onBarClick && onBarClick(data)}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            />
            <Bar 
              dataKey="medium" 
              name="中风险" 
              stackId="a" 
              fill="#FF9500" 
              radius={[0, 4, 4, 0]} 
              onClick={(data) => onBarClick && onBarClick(data)}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

interface StructuralIndexProps {
  data: StructuralData[];
}

export const StructuralIndex: React.FC<StructuralIndexProps> = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="h-full flex flex-col">
      <h4 className="text-sm font-semibold text-slate-700 mb-2 px-1">现存风险性质分布</h4>
      <div className="flex-1 min-h-[160px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={40}
              outerRadius={65}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="block text-2xl font-bold text-slate-700">{total}</span>
            <span className="text-[10px] text-slate-400">风险总数</span>
          </div>
        </div>
      </div>
       <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2 px-2">
          {data.map(d => (
            <div key={d.name} className="flex items-center gap-1.5 text-[10px] text-slate-600">
              <span className="w-2 h-2 rounded-full shrink-0" style={{backgroundColor: d.color}}></span>
              <span className="truncate flex-1">{d.name}</span>
              <span className="font-medium text-slate-400">{Math.round((d.value / total) * 100) || 0}%</span>
            </div>
          ))}
        </div>
    </div>
  );
};