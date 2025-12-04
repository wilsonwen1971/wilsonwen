
import React, { useMemo } from 'react';
import { MOCK_STORES } from '../constants';

// Simplified China Map SVG Path for visual representation
const ChinaMapSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 800 600" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M280,180 L320,150 L360,160 L400,120 L450,130 L480,100 L520,110 L550,150 L580,180 L600,220 L580,260 L620,300 L600,350 L550,380 L520,420 L480,450 L420,480 L350,460 L300,420 L250,380 L200,350 L150,300 L180,250 L220,220 Z" 
      className="fill-white stroke-gray-300 shadow-sm" 
      strokeWidth="2"
    />
    <path d="M200,350 Q400,300 600,350" className="stroke-gray-200" strokeWidth="1" strokeDasharray="4 4" />
    <path d="M400,120 Q420,300 420,480" className="stroke-gray-200" strokeWidth="1" strokeDasharray="4 4" />
    <text x="450" y="200" className="fill-gray-300 text-sm font-bold pointer-events-none">华北区</text>
    <text x="500" y="320" className="fill-gray-300 text-sm font-bold pointer-events-none">华东区</text>
    <text x="300" y="350" className="fill-gray-300 text-sm font-bold pointer-events-none">华西区</text>
    <text x="420" y="420" className="fill-gray-300 text-sm font-bold pointer-events-none">华南区</text>
  </svg>
);

interface MapPoint {
  id: string;
  x: number;
  y: number;
  status: 'safe' | 'warning' | 'critical';
  storeName: string;
  region: string;
}

interface StoreMapBoardProps {
  onStoreClick: (storeId: string) => void;
}

export const StoreMapBoard: React.FC<StoreMapBoardProps> = ({ onStoreClick }) => {
  const mapPoints = useMemo(() => {
    const points: MapPoint[] = [];
    const regions = {
      '华北区': { x: 450, y: 200 },
      '华东区': { x: 520, y: 300 },
      '华南区': { x: 440, y: 440 },
      '华西区': { x: 280, y: 340 },
    };

    MOCK_STORES.forEach((store, index) => {
      const regionKey = Object.keys(regions).find(r => store.region.includes(r)) || '华东区';
      // @ts-ignore
      const center = regions[regionKey];
      const offsetX = (Math.sin(index * 12.3) * 60);
      const offsetY = (Math.cos(index * 12.3) * 40);

      let status: MapPoint['status'] = 'safe';
      if (store.score < 60) status = 'critical';
      else if (store.score < 80) status = 'warning';

      points.push({
        id: store.id,
        x: center.x + offsetX,
        y: center.y + offsetY,
        status,
        storeName: store.name,
        region: store.region
      });
    });

    return points;
  }, []);

  return (
    <div className="relative w-full h-[600px] bg-slate-50 rounded-3xl overflow-hidden shadow-inner border border-slate-200">
      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur p-3 rounded-xl shadow-sm border border-slate-200 text-xs space-y-2">
         <div className="font-bold text-slate-700 mb-1">图例说明</div>
         <div className="flex items-center gap-2">
           <span className="relative flex h-3 w-3">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
             <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
           </span>
           <span>高风险 (闪烁)</span>
         </div>
         <div className="flex items-center gap-2">
           <span className="w-3 h-3 bg-orange-400 rounded-full"></span>
           <span>预警</span>
         </div>
         <div className="flex items-center gap-2">
           <span className="w-3 h-3 bg-green-500 rounded-full"></span>
           <span>安全</span>
         </div>
      </div>

      <ChinaMapSVG className="w-full h-full opacity-60" />

      {mapPoints.map((point) => (
        <div
          key={point.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          style={{ left: point.x, top: point.y }}
          onClick={() => onStoreClick(point.id)}
        >
          {point.status === 'critical' && (
             <div className="absolute -inset-4 bg-red-500/20 rounded-full animate-pulse pointer-events-none" />
          )}
          <div className={`relative w-4 h-4 rounded-full border-2 border-white shadow-md transition-transform hover:scale-150
            ${point.status === 'critical' ? 'bg-red-500 animate-[bounce_1s_infinite]' : 
              point.status === 'warning' ? 'bg-orange-400' : 'bg-green-500'}
          `}/>
          <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none">
            {point.storeName}
          </div>
        </div>
      ))}
    </div>
  );
};
