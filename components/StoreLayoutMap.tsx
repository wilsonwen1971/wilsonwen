


import React, { useState } from 'react';
import { DevicePoint, FloorPlan } from '../types';
import { MousePointer2, Bug, SprayCan, Camera, AlertCircle, BatteryWarning, Wifi, MapPin } from 'lucide-react';
import { Store } from '../types';

interface StoreLayoutMapProps {
  layoutUrl?: string; // Kept for backward compat if single floor
  devices?: DevicePoint[]; // Kept for backward compat
  zones?: Store['layoutZones']; // Kept for backward compat
  floors?: FloorPlan[]; // New: Multi-floor support
}

export const StoreLayoutMap: React.FC<StoreLayoutMapProps> = ({ layoutUrl, devices = [], zones = [], floors }) => {
  const [activeFloorIndex, setActiveFloorIndex] = useState(0);

  // Determine current display data
  const hasFloors = floors && floors.length > 0;
  
  const currentDevices = hasFloors ? floors[activeFloorIndex].devicePoints : devices;
  const currentZones = hasFloors ? floors[activeFloorIndex].zones : zones;
  const currentLayoutType = hasFloors ? floors[activeFloorIndex].layoutType : 'BOH'; // Default to Back of House style
  
  const getDeviceIcon = (type: DevicePoint['type']) => {
    switch (type) {
      case 'Rodent': return <MousePointer2 size={12} />;
      case 'Insect': return <Bug size={12} />;
      case 'Spray': return <SprayCan size={12} />;
      case 'Camera': return <Camera size={12} />;
    }
  };

  const getStatusColor = (status: DevicePoint['status']) => {
    switch (status) {
      case 'Alert': return 'bg-red-500 border-red-200 text-white';
      case 'LowBattery': return 'bg-orange-400 border-orange-200 text-white';
      case 'Offline': return 'bg-gray-500 border-gray-300 text-white';
      default: return 'bg-green-500 border-green-200 text-white';
    }
  };

  const isFlashing = (status: DevicePoint['status']) => {
    return status === 'Alert' || status === 'LowBattery' || status === 'Offline';
  };

  return (
    <div className="flex flex-col gap-4">
      
      {/* Floor Tab Controls */}
      {hasFloors && (
        <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
          {floors.map((floor, index) => (
            <button
              key={floor.id}
              onClick={() => setActiveFloorIndex(index)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeFloorIndex === index 
                  ? 'bg-white shadow-sm text-[#1D1D1F]' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {floor.name}
            </button>
          ))}
        </div>
      )}

      <div className="relative w-full aspect-[21/9] bg-[#F8FAFC] rounded-2xl overflow-hidden border border-gray-200 group shadow-sm transition-all duration-300">
        
        {/* Schematic Background (Blueprint) */}
        <div className="absolute inset-0">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
             <defs>
                <pattern id="grid" width="2" height="4" patternUnits="userSpaceOnUse">
                   <path d="M 2 0 L 0 0 0 2" fill="none" stroke="#E2E8F0" strokeWidth="0.5"/>
                </pattern>
             </defs>
             
             {/* Background Grid */}
             <rect width="100%" height="100%" fill="url(#grid)" />

             {/* Render Layout based on Type */}
             {currentLayoutType === 'BOH' ? (
                // Back of House (Kitchen) Style Layout
                <>
                   {/* Kitchen Zone (Top Left) */}
                   <rect x="2" y="2" width="48" height="46" rx="1" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   <path d="M 40 48 L 46 48" stroke="white" strokeWidth="1" />
                   {/* Warehouse Zone (Top Right) */}
                   <rect x="52" y="2" width="46" height="46" rx="1" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   <path d="M 52 40 L 52 46" stroke="white" strokeWidth="1" />
                   {/* Dining/Corridor (Bottom) */}
                   <path d="M 2 52 L 65 52 L 65 98 L 2 98 Z" fill="white" stroke="#94A3B8" strokeWidth="0.5" strokeLinejoin="round" />
                   <path d="M 30 52 L 40 52" stroke="white" strokeWidth="1" />
                   {/* Utility (Bottom Right) */}
                   <rect x="67" y="52" width="31" height="46" rx="1" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   
                   {/* Fixed Labels */}
                   <text x="5" y="10" fontSize="3" fill="#CBD5E1" fontWeight="bold">OP AREA</text>
                   <text x="85" y="10" fontSize="3" fill="#CBD5E1" fontWeight="bold" textAnchor="end">STORAGE</text>
                </>
             ) : (
                // Front of House (Dining) Style Layout
                <>
                   {/* Main Hall */}
                   <rect x="5" y="5" width="60" height="90" rx="2" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   {/* Tables simulation */}
                   <circle cx="20" cy="25" r="5" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                   <circle cx="45" cy="25" r="5" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                   <circle cx="20" cy="50" r="5" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                   <circle cx="45" cy="50" r="5" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
                   
                   {/* VIP Rooms (Right Side) */}
                   <rect x="70" y="5" width="25" height="25" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   <rect x="70" y="35" width="25" height="25" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   <rect x="70" y="65" width="25" height="25" fill="white" stroke="#94A3B8" strokeWidth="0.5" />
                   
                   {/* Fixed Labels */}
                   <text x="35" y="90" fontSize="3" fill="#CBD5E1" fontWeight="bold" textAnchor="middle">DINING HALL</text>
                   <text x="82.5" y="18" fontSize="2.5" fill="#CBD5E1" fontWeight="bold" textAnchor="middle">VIP 1</text>
                   <text x="82.5" y="48" fontSize="2.5" fill="#CBD5E1" fontWeight="bold" textAnchor="middle">VIP 2</text>
                </>
             )}
          </svg>
        </div>

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-500 shadow-sm flex items-center gap-2 z-10">
          <MapPin size={12} />
          {hasFloors ? floors[activeFloorIndex].name : 'IoT 实时监测图'}
        </div>

        {/* Zone Labels (Regional Distribution) */}
        {currentZones && currentZones.length > 0 && currentZones.map((zone, idx) => (
           <div 
             key={idx}
             className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
             style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
           >
             <span className="text-sm font-black text-slate-300 uppercase tracking-[0.2em] whitespace-nowrap select-none">{zone.name}</span>
           </div>
        ))}

        {/* Device Points */}
        {currentDevices.map((device) => (
          <div
            key={device.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group/point z-10"
            style={{ left: `${device.x}%`, top: `${device.y}%` }}
          >
            {/* Pulse Effect for Critical/Warning */}
            {isFlashing(device.status) && (
              <div className={`absolute -inset-4 rounded-full opacity-50 animate-ping ${
                device.status === 'Alert' ? 'bg-red-500' : 'bg-orange-400'
              }`} />
            )}

            {/* Icon Marker */}
            <div className={`relative w-8 h-8 rounded-full flex items-center justify-center border-2 shadow-lg transition-transform hover:scale-125 z-10 ${getStatusColor(device.status)}`}>
              {getDeviceIcon(device.type)}
              
              {/* Status Badge Indicator */}
              <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm ring-1 ring-black/5">
                {device.status === 'Alert' && <AlertCircle size={8} className="text-red-500 fill-red-500" />}
                {device.status === 'LowBattery' && <BatteryWarning size={8} className="text-orange-500 fill-orange-500" />}
                {device.status === 'Offline' && <Wifi size={8} className="text-gray-400" />}
              </div>
            </div>

            {/* Visible Device ID Label */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white/90 border border-gray-100 px-1.5 py-0.5 rounded text-[8px] font-bold text-gray-600 shadow-sm whitespace-nowrap z-0">
               {device.id}
            </div>

            {/* Detailed Tooltip on Hover */}
            <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 opacity-0 group-hover/point:opacity-100 transition-opacity bg-black/90 text-white text-[10px] px-3 py-2 rounded-xl shadow-xl z-50 pointer-events-none backdrop-blur-sm w-48 text-center flex flex-col gap-1 ring-1 ring-white/10 animate-in zoom-in-95 duration-200">
               <div className="flex items-center justify-center gap-2 border-b border-white/20 pb-1 mb-1">
                  <span className="font-bold text-white">{device.id}</span>
                  <span className={`px-1 rounded text-[8px] ${isFlashing(device.status) ? 'bg-red-500' : 'bg-green-600'}`}>
                    {device.status}
                  </span>
               </div>
               {device.issueDescription ? (
                 <div className="text-red-200 font-medium leading-snug">
                   {device.issueDescription}
                 </div>
               ) : (
                 <div className="text-gray-400">运行正常</div>
               )}
               
               {/* Tooltip Arrow */}
               <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/90"></div>
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-xl border border-gray-200 shadow-sm flex gap-3 text-[10px] font-medium text-gray-600 z-10">
           <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div>在线</div>
           <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>告警</div>
           <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-400"></div>低电/异常</div>
        </div>
      </div>
    </div>
  );
};
