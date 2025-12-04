
import React, { useState, useEffect } from 'react';
import { X, Sliders, Clock, CalendarClock, Save, Battery, Droplets } from 'lucide-react';
import { DeviceStat } from '../types';

interface DeviceControlModalProps {
  isOpen: boolean;
  device: DeviceStat | null;
  onClose: () => void;
  onSave: (deviceId: string, settings: any) => void;
}

export const DeviceControlModal: React.FC<DeviceControlModalProps> = ({ isOpen, device, onClose, onSave }) => {
  const [frequency, setFrequency] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  useEffect(() => {
    if (isOpen && device && device.settings) {
      setFrequency(device.settings.frequency);
      const times = device.settings.workTime.split(' - ');
      if (times.length === 2) {
        setStartTime(times[0].trim());
        setEndTime(times[1].trim());
      } else {
        setStartTime('09:00');
        setEndTime('21:00');
      }
    }
  }, [isOpen, device]);

  if (!isOpen || !device) return null;

  const handleSave = () => {
    onSave(device.id, {
      frequency,
      workTime: `${startTime} - ${endTime}`
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-white px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <div>
            <h3 className="font-bold text-lg text-[#1D1D1F] flex items-center gap-2">
              <Sliders className="w-5 h-5 text-[#0071e3]" />
              设备参数设置
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{device.id} - {device.location}</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Status Indicators */}
        <div className="px-6 py-4 flex gap-4 bg-gray-50/50 border-b border-gray-100">
           <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center">
              <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                 <Droplets size={12} /> 药罐余量
              </div>
              <div className={`text-xl font-bold ${device.tankLevel && device.tankLevel < 20 ? 'text-red-500' : 'text-[#1D1D1F]'}`}>
                 {device.tankLevel}%
              </div>
              <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                 <div className={`h-full ${device.tankLevel && device.tankLevel < 20 ? 'bg-red-500' : 'bg-blue-500'}`} style={{width: `${device.tankLevel}%`}} />
              </div>
           </div>
           <div className="flex-1 bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center">
              <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                 <Battery size={12} /> 电池电量
              </div>
              <div className={`text-xl font-bold ${device.batteryLevel && device.batteryLevel < 20 ? 'text-red-500' : 'text-green-600'}`}>
                 {device.batteryLevel}%
              </div>
              <div className="w-full h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                 <div className={`h-full ${device.batteryLevel && device.batteryLevel < 20 ? 'bg-red-500' : 'bg-green-500'}`} style={{width: `${device.batteryLevel}%`}} />
              </div>
           </div>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          
          {/* Frequency */}
          <div>
            <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 flex items-center gap-1">
              <CalendarClock className="w-3 h-3" /> 喷洒频率
            </label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all outline-none border"
            >
               <option value="每1小时">每 1 小时 / 次</option>
               <option value="每2小时">每 2 小时 / 次</option>
               <option value="每4小时">每 4 小时 / 次</option>
               <option value="每6小时">每 6 小时 / 次</option>
               <option value="每12小时">每 12 小时 / 次</option>
            </select>
          </div>

          {/* Working Time */}
          <div>
            <label className="text-xs font-semibold text-[#86868B] uppercase tracking-wider mb-2 flex items-center gap-1">
              <Clock className="w-3 h-3" /> 工作时段
            </label>
            <div className="flex items-center gap-2">
               <input
                 type="time"
                 value={startTime}
                 onChange={(e) => setStartTime(e.target.value)}
                 className="flex-1 px-3 py-2.5 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all outline-none text-center"
               />
               <span className="text-gray-400 font-medium">至</span>
               <input
                 type="time"
                 value={endTime}
                 onChange={(e) => setEndTime(e.target.value)}
                 className="flex-1 px-3 py-2.5 bg-[#F5F5F7] rounded-xl text-sm text-[#1D1D1F] border border-transparent focus:bg-white focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all outline-none text-center"
               />
            </div>
            <p className="text-[10px] text-gray-400 mt-2">
               设备将仅在设定时段内按照指定频率工作，非工作时段将进入休眠模式以节省电量。
            </p>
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
            onClick={handleSave}
            className="px-5 py-2 rounded-full text-sm font-medium text-white bg-[#1D1D1F] hover:bg-black flex items-center gap-2 shadow-lg active:scale-95 transition-all"
          >
            <Save size={14} />
            保存设置
          </button>
        </div>

      </div>
    </div>
  );
};
