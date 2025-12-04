
import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area, ComposedChart, Line, Legend
} from 'recharts';
import { 
  MapPin, ShieldAlert, CheckCircle2, MoreHorizontal, 
  Battery, Signal, SignalLow, WifiOff, 
  MousePointer2, Bug, Video, Calendar, Filter,
  ArrowUpRight, AlertTriangle, Check, X, ChevronDown, ChevronUp, ChevronRight, ArrowLeft, User, Phone,
  Clock, FileCheck, Archive, BookOpen, GraduationCap, PlayCircle, Award, ScanLine, Upload, Zap,
  SprayCan, Droplets, Sliders, BatteryCharging, FlaskConical, Download, Trash2, MessageSquareWarning, FileText,
  Eye, Share2, Send, XCircle, Siren, Users, HardHat, ClipboardCheck, Briefcase, Info, TrendingUp,
  Percent, Briefcase as VendorIcon
} from 'lucide-react';
import { MOCK_REGIONS, MOCK_VENDORS, MOCK_DEVICES, MOCK_ALERTS, MOCK_STORES, MOCK_COURSES, MOCK_MEDICINES } from '../constants';
import { Store, DeviceStat, Medicine } from '../types';
import { RiskDetailListModal, RiskDetailItem } from './RiskDetailListModal';
import { RectificationModal } from './RectificationModal';
import { DeviceControlModal } from './DeviceControlModal';
import { StoreMapBoard } from './StoreMapBoard'; // Import Map Component
import { StoreLayoutMap } from './StoreLayoutMap'; // Import Layout Map
import { ScoreDetailModal } from './ScoreDetailModal'; // Import Score Analysis

// --- Shared Components ---
const ModuleHeader = ({ title, action, onBack }: { title: string, action?: React.ReactNode, onBack?: () => void }) => (
  <div className="flex justify-between items-center mb-6">
    <div className="flex items-center gap-4">
      {onBack && (
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white rounded-full transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 text-gray-500 group-hover:text-black" />
        </button>
      )}
      <h2 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">{title}</h2>
    </div>
    {action}
  </div>
);

const Card: React.FC<{ children?: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = "", onClick }) => (
  <div onClick={onClick} className={`bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 p-6 ${className}`}>
    {children}
  </div>
);

const GuideAccordion = ({ title, icon, children, defaultOpen = false }: { title: string, icon?: React.ReactNode, children?: React.ReactNode, defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden mb-3 bg-white shadow-sm transition-all hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
           {icon}
           <span className="font-bold text-sm text-[#1D1D1F]">{title}</span>
        </div>
        {isOpen ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>
      {isOpen && (
        <div className="p-5 bg-white text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  )
}

// Custom Tooltip for Risk Trend Chart to ensure specific order
const CustomTrendTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    // Extract data based on dataKey to ensure order: High -> Medium -> Percentage
    const high = payload.find((p: any) => p.dataKey === 'high');
    const medium = payload.find((p: any) => p.dataKey === 'medium');
    const percentage = payload.find((p: any) => p.dataKey === 'percentage');

    return (
      <div className="bg-white/95 backdrop-blur-md p-3 border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-xl text-xs min-w-[150px]">
        <p className="font-bold text-slate-700 mb-2 border-b border-gray-100 pb-1">{label}</p>
        
        {high && (
          <div className="flex items-center justify-between gap-4 mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
              <span className="text-slate-500">高风险门店</span>
            </div>
            <span className="font-bold text-slate-700">{high.value}</span>
          </div>
        )}

        {medium && (
          <div className="flex items-center justify-between gap-4 mb-1.5">
             <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FB923C]" />
              <span className="text-slate-500">中风险门店</span>
            </div>
            <span className="font-bold text-slate-700">{medium.value}</span>
          </div>
        )}

        {percentage && (
          <div className="flex items-center justify-between gap-4">
             <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
              <span className="text-slate-500">高危占比</span>
            </div>
            <span className="font-bold text-slate-700">{percentage.value}%</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

// --- Translation Maps ---
const DEVICE_TYPE_MAP: Record<string, string> = {
  'Rodent': '智能捕鼠器',
  'Insect': '智能灭蝇灯',
  'Camera': '监控摄像头',
  'Spray': '智能喷雾设备'
};

const DEVICE_STATUS_MAP: Record<string, string> = {
  'Online': '在线',
  'Offline': '离线',
  'LowBattery': '低电量'
};

const VENDOR_STATUS_MAP: Record<string, string> = {
  'Excellent': '卓越',
  'Good': '良好',
  'Average': '达标',
  'Critical': '高危'
};

const REPORT_STATUS_MAP: Record<string, { label: string, color: string }> = {
  'NOT_STARTED': { label: '未跟进', color: 'bg-gray-100 text-gray-500' },
  'IN_PROGRESS': { label: '跟进中', color: 'bg-blue-100 text-blue-600' },
  'COMPLETED': { label: '已跟进', color: 'bg-green-100 text-green-600' },
  'CANCELLED': { label: '风险取消', color: 'bg-slate-100 text-slate-500' }
};

// --- Store Detail View ---
export const StoreDetailView = ({ store, onBack }: { store: Store, onBack: () => void }) => {
  const [expandedReportId, setExpandedReportId] = useState<string | null>(null);
  
  // Local state for Modals
  const [isRectifyOpen, setIsRectifyOpen] = useState(false);
  const [isScoreDetailOpen, setIsScoreDetailOpen] = useState(false); // Score Modal State
  const [rectifyTarget, setRectifyTarget] = useState<Store | null>(null);

  const toggleReport = (reportId: string) => {
    setExpandedReportId(prev => prev === reportId ? null : reportId);
  };

  const handleUrgeFinding = (e: React.MouseEvent, findingDesc: string) => {
    e.stopPropagation();
    // Pre-fill the modal
    setRectifyTarget(store);
    setIsRectifyOpen(true);
  };

  const handleCancelRisk = (e: React.MouseEvent, findingId: string) => {
    e.stopPropagation();
    alert('风险项已标记为取消 (逻辑演示)');
  };

  const handleRectifySubmit = (data: any) => {
    alert(`督办指令已发送，抄送：${data.recipients.join(', ')}`);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case '清洁卫生': return 'bg-cyan-500';
      case '日常管理': return 'bg-blue-500';
      case '结构设施': return 'bg-purple-500';
      case '原料携入': return 'bg-emerald-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="animate-in slide-in-from-right-8 duration-500 space-y-6 pb-10">
      <ModuleHeader title={store.name} onBack={onBack} />
      
      {/* Top Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Score Card - Clickable */}
        <Card 
          onClick={() => setIsScoreDetailOpen(true)}
          className="flex flex-col justify-between relative overflow-hidden cursor-pointer group hover:shadow-lg transition-all border-l-4 border-l-transparent hover:border-l-[#0071e3]"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-gray-50 rounded-bl-full -mr-10 -mt-10" />
          <div className="relative z-10">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
               当前风险评分 <Info size={12} />
            </h3>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-5xl font-bold tracking-tighter ${store.score < 60 ? 'text-[#FF3B30]' : 'text-[#FF9500]'}`}>
                {store.score}
              </span>
              <span className="text-sm text-gray-400">/ 100</span>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600">
               {store.score < 60 ? <AlertTriangle size={12} className="text-[#FF3B30]" /> : <CheckCircle2 size={12} className="text-[#FF9500]" />}
               {store.score < 60 ? '高风险门店' : '中度风险'}
            </div>
            <p className="absolute bottom-6 right-6 text-[10px] text-[#0071e3] font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
               点击查看分析 <ArrowUpRight size={10} />
            </p>
          </div>
        </Card>

        {/* Manager Info */}
        <Card className="flex flex-col justify-center gap-4">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F5F7] flex items-center justify-center text-gray-400">
                 <User size={24} />
              </div>
              <div>
                 <h4 className="font-bold text-[#1D1D1F]2">门店负责人</h4>
                 <p className="text-lg text-[#1D1D1F]">{store.manager}</p>
              </div>
           </div>
           <div className="w-full h-px bg-gray-100" />
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F5F7] flex items-center justify-center text-gray-400">
                 <ShieldAlert size={24} />
              </div>
              <div>
                 <h4 className="font-bold text-[#1D1D1F]">签约服务商</h4>
                 <p className="text-lg text-[#1D1D1F]">{store.vendorName}</p>
              </div>
           </div>
        </Card>

        {/* Stats */}
        <Card className="flex flex-col justify-center gap-2">
           <div className="flex justify-between items-center p-3 bg-red-50 rounded-xl">
             <span className="text-sm font-medium text-red-900">未解决隐患</span>
             <span className="text-xl font-bold text-red-600">{store.issues.length}</span>
           </div>
           <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
             <span className="text-sm font-medium text-blue-900">IoT 设备</span>
             <span className="text-xl font-bold text-blue-600">在线</span>
           </div>
           <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
             <span className="text-sm font-medium text-gray-900">上次服务</span>
             <span className="text-sm font-bold text-gray-600">2天前 (45分钟)</span>
           </div>
        </Card>
      </div>

      {/* Store Layout Map (New Section) */}
      <h3 className="text-lg font-bold text-[#1D1D1F] mt-8 mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5" />
        门店平面风险分布
      </h3>
      <StoreLayoutMap 
         layoutUrl={store.layoutUrl || "https://images.unsplash.com/photo-1599694537158-b6151759f213?q=80&w=800&auto=format&fit=crop"} 
         devices={store.devicePoints} 
         zones={store.layoutZones}
         floors={store.floors}
      />

      {/* Issues Gallery */}
      <h3 className="text-lg font-bold text-[#1D1D1F] mt-8 mb-4 flex items-center gap-2">
        <Video className="w-5 h-5" />
        风险现场快照
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {store.issues.map((issue, idx) => (
           <div key={idx} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-zoom-in">
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                 <img 
                   src={issue.evidenceUrl} 
                   alt={issue.label}
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
                 <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    {/* Severity Badge */}
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold text-white shadow-sm uppercase
                      ${issue.type === 'CRITICAL' ? 'bg-red-500' : 'bg-orange-400'}
                    `}>
                      {issue.type}
                    </span>
                    {/* Category Badge */}
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold text-white shadow-sm
                      ${getCategoryColor(issue.category)}
                    `}>
                      {issue.category}
                    </span>
                 </div>
              </div>
              <div className="p-5">
                 <h4 className="font-bold text-[#1D1D1F] mb-1">{issue.label}</h4>
                 <p className="text-xs text-gray-500 line-clamp-2">{issue.description}</p>
                 <div className="mt-4 flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-50 pt-3">
                    <span className="flex items-center gap-1"><Calendar size={12}/> {issue.timestamp || '未知时间'}</span>
                    <span className="text-[#0071e3] font-medium">查看详情</span>
                 </div>
              </div>
           </div>
         ))}
      </div>

      {/* Service Reports */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-[#1D1D1F] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          服务报告档案
        </h3>
        <Card className="p-0 overflow-hidden">
           <table className="w-full text-left text-sm">
             <thead>
               <tr className="bg-gray-50 text-gray-400 text-xs border-b border-gray-100">
                 <th className="py-4 pl-6 font-medium">服务日期 / 类型</th>
                 <th className="py-4 font-medium">服务技术员</th>
                 <th className="py-4 font-medium">遗留风险概况</th>
                 <th className="py-4 font-medium">跟进状态</th>
                 <th className="py-4 pr-6 font-medium text-right">操作</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-50">
               {store.reports && store.reports.length > 0 ? store.reports.map(report => (
                 <React.Fragment key={report.id}>
                   <tr 
                     className={`group hover:bg-gray-50/80 transition-colors cursor-pointer ${expandedReportId === report.id ? 'bg-gray-50' : ''}`}
                     onClick={() => toggleReport(report.id)}
                   >
                     <td className="py-4 pl-6">
                       <div className="font-bold text-[#1D1D1F] flex items-center gap-2">
                          {report.date}
                          {expandedReportId === report.id ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
                       </div>
                       <div className="text-xs text-gray-500 mt-0.5">{report.type}</div>
                     </td>
                     <td className="py-4 text-gray-600">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                             {report.technician.charAt(0)}
                          </div>
                          {report.technician}
                       </div>
                     </td>
                     <td className="py-4">
                       <div className="flex items-center gap-3">
                          {report.riskStats.high > 0 ? (
                             <div className="flex items-center gap-1 text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-md">
                                <AlertTriangle size={10} /> {report.riskStats.high} 高风险
                             </div>
                          ) : (
                             <div className="flex items-center gap-1 text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                                0 高风险
                             </div>
                          )}
                          {report.riskStats.medium > 0 ? (
                             <div className="flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md">
                                <AlertTriangle size={10} /> {report.riskStats.medium} 中风险
                             </div>
                          ) : (
                             <div className="flex items-center gap-1 text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                                0 中风险
                             </div>
                          )}
                       </div>
                     </td>
                     <td className="py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${REPORT_STATUS_MAP[report.followUpStatus]?.color || 'bg-gray-100'}`}>
                           {report.followUpStatus === 'COMPLETED' && <CheckCircle2 size={10} />}
                           {report.followUpStatus === 'NOT_STARTED' && <Clock size={10} />}
                           {REPORT_STATUS_MAP[report.followUpStatus]?.label || report.followUpStatus}
                        </span>
                     </td>
                     <td className="py-4 pr-6 text-right">
                       <div className="flex items-center justify-end gap-2 text-gray-400">
                          <button onClick={(e) => {e.stopPropagation()}} title="预览报告" className="p-2 hover:bg-white hover:text-[#0071e3] hover:shadow-sm rounded-full transition-all">
                             <Eye size={16} />
                          </button>
                          <button onClick={(e) => {e.stopPropagation()}} title="下载报告" className="p-2 hover:bg-white hover:text-[#0071e3] hover:shadow-sm rounded-full transition-all">
                             <Download size={16} />
                          </button>
                          <button onClick={(e) => {e.stopPropagation()}} title="转发" className="p-2 hover:bg-white hover:text-[#0071e3] hover:shadow-sm rounded-full transition-all">
                             <Share2 size={16} />
                          </button>
                       </div>
                     </td>
                   </tr>
                   {/* Expanded Details */}
                   {expandedReportId === report.id && (
                     <tr>
                       <td colSpan={5} className="bg-[#FAFAFA] px-6 py-4 border-b border-gray-100">
                          <div className="flex flex-col gap-3">
                             <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">风险点详情 ({report.findings?.length || 0})</h4>
                                {report.findings && report.findings.length === 0 && (
                                   <span className="text-xs text-green-600 font-medium">本报告无风险项</span>
                                )}
                             </div>
                             
                             {report.findings && report.findings.map((finding) => (
                               <div key={finding.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                                  <div className="flex items-center gap-3">
                                     <div className={`p-2 rounded-lg ${finding.riskLevel === 'High' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'}`}>
                                        <AlertTriangle size={16} />
                                     </div>
                                     <div>
                                        <p className="text-sm font-bold text-[#1D1D1F]">{finding.description}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">位置: {finding.location} • 状态: {finding.status}</p>
                                     </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                     <button 
                                       onClick={(e) => handleCancelRisk(e, finding.id)}
                                       className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                                     >
                                        <XCircle size={14} /> 取消风险
                                     </button>
                                     <button 
                                       onClick={(e) => handleUrgeFinding(e, finding.description)}
                                       className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-[#1D1D1F] hover:bg-black transition-colors shadow-sm active:scale-95"
                                     >
                                        <Send size={14} /> 督办整改
                                     </button>
                                  </div>
                               </div>
                             ))}
                          </div>
                       </td>
                     </tr>
                   )}
                 </React.Fragment>
               )) : (
                 <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-400 text-sm">暂无服务报告记录</td>
                 </tr>
               )}
             </tbody>
           </table>
        </Card>
      </div>

      <RectificationModal 
        isOpen={isRectifyOpen}
        store={rectifyTarget}
        onClose={() => setIsRectifyOpen(false)}
        onSubmit={handleRectifySubmit}
      />

      <ScoreDetailModal 
        isOpen={isScoreDetailOpen}
        store={store}
        onClose={() => setIsScoreDetailOpen(false)}
      />

    </div>
  )
}

// --- 1. REGIONS MODULE ---
// Initial Mock Data
const INITIAL_MOCK_REGION_TRENDS: Record<string, any[]> = {
  '华南区': Array.from({length: 12}).map((_, i) => ({
    month: `${i+1}月`,
    high: Math.floor(Math.random() * 20) + 5,
    medium: Math.floor(Math.random() * 30) + 15,
    percentage: Math.floor(Math.random() * 15) + 5
  })),
  '华东区': Array.from({length: 12}).map((_, i) => ({
    month: `${i+1}月`,
    high: Math.floor(Math.random() * 15) + 2,
    medium: Math.floor(Math.random() * 25) + 10,
    percentage: Math.floor(Math.random() * 10) + 3
  })),
  '华北区': Array.from({length: 12}).map((_, i) => ({
    month: `${i+1}月`,
    high: Math.floor(Math.random() * 12) + 3,
    medium: Math.floor(Math.random() * 20) + 12,
    percentage: Math.floor(Math.random() * 12) + 4
  })),
  '华西区': Array.from({length: 12}).map((_, i) => ({
    month: `${i+1}月`,
    high: Math.floor(Math.random() * 10) + 1,
    medium: Math.floor(Math.random() * 15) + 8,
    percentage: Math.floor(Math.random() * 8) + 2
  })),
};

export const RegionsView = () => {
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
  const [showAllStores, setShowAllStores] = useState(false);
  const [viewMode, setViewMode] = useState<'LIST' | 'MAP'>('LIST'); // State for toggle
  const [activeTrendRegion, setActiveTrendRegion] = useState('所有区域'); // Default to All

  // Computed Trend Data Including "All Regions"
  const regionTrendData = useMemo(() => {
     // Generate "All Regions" data by aggregating others
     const allRegionsData = Array.from({length: 12}).map((_, i) => {
        const month = `${i+1}月`;
        let totalHigh = 0;
        let totalMedium = 0;
        let totalPercentageSum = 0;
        let regionCount = 0;

        Object.keys(INITIAL_MOCK_REGION_TRENDS).forEach(key => {
           const regionMonthData = INITIAL_MOCK_REGION_TRENDS[key][i];
           totalHigh += regionMonthData.high;
           totalMedium += regionMonthData.medium;
           totalPercentageSum += regionMonthData.percentage;
           regionCount++;
        });

        return {
           month,
           high: totalHigh,
           medium: totalMedium,
           percentage: Math.round(totalPercentageSum / regionCount) // Average percentage
        };
     });

     return {
        '所有区域': allRegionsData,
        ...INITIAL_MOCK_REGION_TRENDS
     };
  }, []);

  const handleExpand = (regionName: string) => {
    if (expandedRegion === regionName) {
      setExpandedRegion(null);
    } else {
      setExpandedRegion(regionName);
      setShowAllStores(false); // Reset to showing only risk stores when opening a region
    }
  };

  const handleStoreClick = (storeId: string) => {
    const store = MOCK_STORES.find(s => s.id === storeId);
    if (store) setSelectedStore(store);
  }

  if (selectedStore) {
    return <StoreDetailView store={selectedStore} onBack={() => setSelectedStore(null)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <ModuleHeader 
        title="区域风险分布" 
        action={
          <div className="flex bg-gray-100 rounded-lg p-1">
             <button 
               onClick={() => setViewMode('MAP')}
               className={`px-3 py-1 rounded text-xs font-medium transition-all ${viewMode === 'MAP' ? 'bg-white shadow-sm text-[#1D1D1F]' : 'text-gray-500 hover:text-[#1D1D1F]'}`}
             >
               地图模式
             </button>
             <button 
               onClick={() => setViewMode('LIST')}
               className={`px-3 py-1 rounded text-xs font-medium transition-all ${viewMode === 'LIST' ? 'bg-white shadow-sm text-[#1D1D1F]' : 'text-gray-500 hover:text-[#1D1D1F]'}`}
             >
               列表模式
             </button>
          </div>
        }
      />
      
      {viewMode === 'LIST' ? (
        <>
          {/* Regional Risk Trend (New Replacement for Heatmap) - MOVED TO TOP */}
          <Card className="flex flex-col h-[500px]">
             <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-[#1D1D1F] text-lg flex items-center gap-2">
                     <TrendingUp className="w-5 h-5 text-[#0071e3]" />
                     区域风险趋势回顾 (12个月)
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                     高/中风险门店数量及高危门店占比趋势
                  </p>
                </div>
                
                {/* Region Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-xl">
                   {['所有区域', ...MOCK_REGIONS.map(r => r.name)].map(regionName => (
                      <button
                        key={regionName}
                        onClick={() => setActiveTrendRegion(regionName)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                           activeTrendRegion === regionName 
                           ? 'bg-white shadow-sm text-[#0071e3]' 
                           : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                         {regionName}
                      </button>
                   ))}
                </div>
             </div>

             {/* Composed Chart */}
             <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                   <ComposedChart data={regionTrendData[activeTrendRegion] || []} margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                      <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{fontSize: 12, fill: '#86868B'}} axisLine={false} tickLine={false} dy={10} />
                      
                      {/* Left Y Axis for Counts */}
                      <YAxis yAxisId="left" tick={{fontSize: 12, fill: '#86868B'}} axisLine={false} tickLine={false} label={{ value: '门店数', angle: -90, position: 'insideLeft', style: {textAnchor: 'middle', fill: '#86868B', fontSize: 10} }} />
                      
                      {/* Right Y Axis for Percentage */}
                      <YAxis yAxisId="right" orientation="right" tick={{fontSize: 12, fill: '#86868B'}} axisLine={false} tickLine={false} unit="%" />
                      
                      {/* Custom Tooltip */}
                      <Tooltip 
                         content={<CustomTrendTooltip />} 
                         cursor={{fill: '#f8fafc'}}
                      />
                      <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{fontSize: '12px'}} />
                      
                      {/* Stacked Bars for High/Medium Counts */}
                      <Bar yAxisId="left" dataKey="medium" name="中风险门店数" stackId="a" fill="#FB923C" radius={[0,0,0,0]} barSize={20} />
                      <Bar yAxisId="left" dataKey="high" name="高风险门店数" stackId="a" fill="#EF4444" radius={[4,4,0,0]} barSize={20} />
                      
                      {/* Line for High Risk Percentage */}
                      <Line yAxisId="right" type="monotone" dataKey="percentage" name="高危占比 (%)" stroke="#8B5CF6" strokeWidth={3} dot={{r: 4, fill: '#8B5CF6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                   </ComposedChart>
                </ResponsiveContainer>
             </div>
          </Card>

          {/* Region Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
             {MOCK_REGIONS.map(region => {
               const isExpanded = expandedRegion === region.name;
               
               // Logic: Sort by Score (Ascending) -> High Risk first
               // Then filter by score < 80 for "Risk Stores" list
               const allStores = MOCK_STORES
                  .filter(s => s.region.includes(region.name))
                  .sort((a, b) => a.score - b.score);
               
               // Calculate dynamic counts based on stores
               const highRiskCount = allStores.filter(s => s.score < 60).length;
               const mediumRiskCount = allStores.filter(s => s.score >= 60 && s.score < 80).length;
               const totalCount = allStores.length;
               const riskRatio = totalCount > 0 ? Math.round(((highRiskCount + mediumRiskCount) / totalCount) * 100) : 0;
               
               // Get Active Vendors
               const vendors = [...new Set(allStores.map(s => s.vendorName))];

               const riskStores = allStores.filter(s => s.score < 80);
               
               // Determine which list to show
               const displayStores = showAllStores ? allStores : riskStores;
               const hasMoreStores = allStores.length > riskStores.length;

               return (
                 <div 
                   key={region.name} 
                   className={`bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden transition-all duration-300 ease-in-out
                    ${isExpanded ? 'row-span-2 shadow-xl ring-1 ring-[#0071e3]/20' : 'hover:shadow-md'}
                   `}
                 >
                    {/* Header Section */}
                    <div 
                      className="p-6 cursor-pointer"
                      onClick={() => handleExpand(region.name)}
                    >
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-2 bg-gray-50 rounded-lg">
                            <MapPin className="w-5 h-5 text-gray-600" />
                         </div>
                         
                         <div className="flex gap-1.5">
                           {highRiskCount > 0 && (
                             <span className="px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded-full animate-pulse border border-red-200">
                               {highRiskCount} 高风险
                             </span>
                           )}
                           {mediumRiskCount > 0 && (
                             <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-[10px] font-bold rounded-full border border-orange-200">
                               {mediumRiskCount} 中风险
                             </span>
                           )}
                           {highRiskCount === 0 && mediumRiskCount === 0 && (
                              <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-bold rounded-full border border-green-200">
                               安全
                             </span>
                           )}
                         </div>
                      </div>
                      <div>
                         <h3 className="text-gray-500 text-xs font-medium uppercase tracking-wider">{region.name}</h3>
                         <div className="flex items-baseline gap-2 mt-1">
                            <span className={`text-3xl font-bold ${region.score < 80 ? 'text-red-600' : 'text-[#1D1D1F]'}`}>{region.score}</span>
                            <span className="text-xs text-gray-400">平均分</span>
                         </div>
                         <div className="mt-3 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${region.score < 80 ? 'bg-red-500' : 'bg-green-500'}`} 
                              style={{width: `${region.score}%`}}
                            />
                         </div>
                         
                         {/* Vendor & Ratio Info */}
                         <div className="mt-3 pt-3 border-t border-gray-50 space-y-2">
                             <div className="flex items-start gap-2 text-[10px] text-gray-500">
                                <VendorIcon size={12} className="shrink-0 mt-0.5" />
                                <span className="line-clamp-1">
                                  {vendors.length > 0 ? vendors.join(', ') : '暂无服务商'}
                                </span>
                             </div>
                             <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                <Percent size={12} className="shrink-0" />
                                <span>风险占比: <b className={riskRatio > 30 ? "text-red-500" : "text-gray-700"}>{riskRatio}%</b></span>
                             </div>
                         </div>

                         <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400">
                            <p>管理门店数: {totalCount}</p>
                            <div className="flex items-center gap-1 text-[#0071e3]">
                               {isExpanded ? '收起' : '展开列表'}
                               {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            </div>
                         </div>
                      </div>
                    </div>

                    {/* Collapsible List */}
                    <div className={`bg-gray-50 transition-all duration-300 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[600px] opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'}`}>
                       <div className="p-2 space-y-1">
                          {/* List Header Info */}
                          <div className="px-3 py-2 flex justify-between items-center text-[10px] text-gray-400 font-medium">
                             <span>{showAllStores ? '全部门店 (按风险排序)' : '仅显示高/中风险门店'}</span>
                             <span>共 {displayStores.length} 家</span>
                          </div>

                          {/* Store Items */}
                          <div className="overflow-y-auto max-h-80 custom-scrollbar space-y-1">
                            {displayStores.length > 0 ? displayStores.map((store, index) => (
                              <div 
                                key={store.id}
                                onClick={() => setSelectedStore(store)}
                                className="flex items-center justify-between p-3 rounded-xl bg-white border border-gray-100 hover:border-[#0071e3] cursor-pointer group transition-colors"
                              >
                                 <div className="flex items-center gap-3">
                                    {/* Rank Number */}
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0
                                       ${index < 3 ? 'bg-[#1D1D1F] text-white' : 'bg-gray-100 text-gray-500'}
                                    `}>
                                       {index + 1}
                                    </div>
                                    <div className="flex flex-col">
                                       <span className="text-xs font-bold text-[#1D1D1F] group-hover:text-[#0071e3] transition-colors">{store.name}</span>
                                       <span className="text-[10px] text-gray-400">{store.manager} | {store.vendorName}</span>
                                    </div>
                                 </div>
                                 <div className="flex items-center gap-2">
                                    <span className={`text-xs font-bold ${store.score < 60 ? 'text-red-500' : store.score < 80 ? 'text-orange-500' : 'text-green-600'}`}>
                                      {store.score}
                                    </span>
                                    <ChevronRight size={12} className="text-gray-300 group-hover:text-[#0071e3]" />
                                 </div>
                              </div>
                            )) : (
                              <div className="p-4 text-center text-xs text-gray-400">
                                 当前无风险门店
                              </div>
                            )}
                          </div>

                          {/* Toggle Button */}
                          {hasMoreStores && !showAllStores && (
                            <button 
                              onClick={() => setShowAllStores(true)}
                              className="w-full py-2.5 mt-2 text-xs font-medium text-[#0071e3] hover:bg-gray-200 rounded-lg transition-colors flex items-center justify-center gap-1"
                            >
                               查看全部门店清单 ({allStores.length})
                               <ChevronDown size={12} />
                            </button>
                          )}
                       </div>
                    </div>
                 </div>
               );
             })}
          </div>
        </>
      ) : (
         // Map Mode View
         <Card className="h-[700px] p-0 overflow-hidden relative">
            <StoreMapBoard onStoreClick={handleStoreClick} />
         </Card>
      )}
    </div>
  );
};

// --- 2. VENDORS MODULE ---
export const VendorsView = () => {
  const [selectedVendor, setSelectedVendor] = React.useState(MOCK_VENDORS[0]);

  return (
    <div className="h-full flex gap-6 animate-in slide-in-from-right-4 duration-500">
       {/* List Side */}
       <div className="w-1/3 flex flex-col gap-4">
          <ModuleHeader title="服务商绩效列表" />
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
             {MOCK_VENDORS.map(vendor => (
               <div 
                 key={vendor.rank}
                 onClick={() => setSelectedVendor(vendor)}
                 className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                   selectedVendor.rank === vendor.rank 
                   ? 'bg-white border-[#0071e3] shadow-md ring-1 ring-[#0071e3]/20' 
                   : 'bg-white border-gray-100 hover:border-gray-200'
                 }`}
               >
                 <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-[#1D1D1F]">{vendor.name}</h3>
                      <p className="text-xs text-gray-500">{vendor.region}</p>
                    </div>
                    <div className={`text-lg font-bold ${vendor.score < 60 ? 'text-red-500' : 'text-green-600'}`}>
                      {vendor.score}
                    </div>
                 </div>
                 <div className="mt-3 flex gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      vendor.status === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>{VENDOR_STATUS_MAP[vendor.status]}</span>
                 </div>
               </div>
             ))}
          </div>
       </div>

       {/* Detail Side */}
       <div className="w-2/3 flex flex-col gap-6">
          {/* Radar Chart Section */}
          <Card className="flex-1 flex flex-col">
             <div className="flex justify-between items-center mb-2">
               <div>
                  <h3 className="text-lg font-bold">{selectedVendor.name} 能力模型</h3>
                  <p className="text-xs text-gray-400">数据更新于: 今日 09:00</p>
               </div>
               {selectedVendor.status === 'Critical' && (
                  <button className="px-4 py-2 bg-red-600 text-white text-xs font-bold rounded-full shadow-lg hover:bg-red-700 transition-colors">
                    启动处罚评审
                  </button>
               )}
             </div>
             
             <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={selectedVendor.radarData}>
                    <PolarGrid stroke="#e5e5e5" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#86868B', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name={selectedVendor.name}
                      dataKey="A"
                      stroke={selectedVendor.score < 60 ? "#ef4444" : "#0071e3"}
                      fill={selectedVendor.score < 60 ? "#ef4444" : "#0071e3"}
                      fillOpacity={0.3}
                    />
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                  </RadarChart>
                </ResponsiveContainer>
             </div>
          </Card>

          {/* Anomaly Log */}
          <Card className="h-1/3">
             <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
               <ShieldAlert className="w-4 h-4 text-orange-500" />
               异常审计日志
             </h3>
             <div className="overflow-y-auto h-32 custom-scrollbar">
                {selectedVendor.auditLog && selectedVendor.auditLog.length > 0 ? (
                  <div className="space-y-2">
                    {selectedVendor.auditLog.map(log => (
                       <div key={log.id} className="flex items-center justify-between p-2 bg-red-50 rounded-lg border border-red-100">
                          <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                               {log.type === 'FLASH' ? '⚡️' : '👻'}
                             </div>
                             <div>
                               <p className="text-xs font-bold text-gray-800">{log.type === 'FLASH' ? '闪电侠 (服务过快)' : '幽灵签到 (GPS异常)'}</p>
                               <p className="text-[10px] text-gray-500">{log.time} • 技术员: {log.technician}</p>
                             </div>
                          </div>
                          <div className="text-xs font-medium text-red-600 bg-white px-2 py-1 rounded border border-red-100">
                             -20 分
                          </div>
                       </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400 text-xs italic">
                     本月未检测到异常。
                  </div>
                )}
             </div>
          </Card>
       </div>
    </div>
  );
};

// --- 3. DEVICES MODULE ---
export const DevicesView = () => {
  const [selectedDevice, setSelectedDevice] = useState<DeviceStat | null>(null);
  const [isControlModalOpen, setIsControlModalOpen] = useState(false);

  const handleOpenControl = (device: DeviceStat) => {
    setSelectedDevice(device);
    setIsControlModalOpen(true);
  };

  const handleSaveSettings = (deviceId: string, settings: any) => {
    // In a real app, this would make an API call.
    // Here we just log for demo or could update local state if we had it lifted.
    console.log(`Updated settings for ${deviceId}:`, settings);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <ModuleHeader title="IoT 资产健康度" />
      
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
         <Card className="flex flex-col justify-center items-center py-8">
            <div className="text-4xl font-bold text-[#1D1D1F]">1,248</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">设备总数</div>
         </Card>
         <Card className="flex flex-col justify-center items-center py-8">
            <div className="text-4xl font-bold text-green-500">96%</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">在线率</div>
         </Card>
         <Card className="flex flex-col justify-center items-center py-8 bg-[#1D1D1F] text-white">
            <div className="text-4xl font-bold">342</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">累计捕鼠 (本年)</div>
         </Card>
         <Card className="flex flex-col justify-center items-center py-8">
            <div className="text-4xl font-bold text-orange-500">12</div>
            <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">低电量</div>
         </Card>
      </div>

      {/* Device Grid */}
      <Card>
         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-[#1D1D1F]">设备状态列表</h3>
            <div className="flex gap-2">
               <button className="p-1.5 bg-gray-100 rounded hover:bg-gray-200"><Filter size={14} /></button>
            </div>
         </div>
         <table className="w-full text-left text-sm">
            <thead>
               <tr className="text-gray-400 text-xs border-b border-gray-100">
                  <th className="pb-3 font-medium">设备 ID</th>
                  <th className="pb-3 font-medium">类型</th>
                  <th className="pb-3 font-medium">位置</th>
                  <th className="pb-3 font-medium">状态</th>
                  <th className="pb-3 font-medium">关键指标</th>
                  <th className="pb-3 font-medium text-right">操作</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {MOCK_DEVICES.map(device => (
                  <tr key={device.id} className="group hover:bg-gray-50 transition-colors">
                     <td className="py-3 font-medium text-[#1D1D1F]">{device.id}</td>
                     <td className="py-3 flex items-center gap-2">
                        {device.type === 'Rodent' ? <MousePointer2 size={14} className="text-gray-500" /> : 
                         device.type === 'Insect' ? <Bug size={14} className="text-gray-500" /> : 
                         device.type === 'Camera' ? <Video size={14} className="text-gray-500" /> :
                         <SprayCan size={14} className="text-[#0071e3]" />}
                        {DEVICE_TYPE_MAP[device.type]}
                     </td>
                     <td className="py-3 text-gray-500">{device.location}</td>
                     <td className="py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                           device.status === 'Online' ? 'bg-green-100 text-green-700' : 
                           device.status === 'Offline' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                           {device.status === 'Online' ? <Signal size={10} /> : device.status === 'Offline' ? <WifiOff size={10} /> : <Battery size={10} />}
                           {DEVICE_STATUS_MAP[device.status]}
                        </span>
                     </td>
                     <td className="py-3 font-bold text-[#1D1D1F]">
                        {device.type === 'Spray' ? (
                          <div className="flex items-center gap-3">
                             <div className="flex items-center gap-1 text-xs font-normal text-gray-500" title="药罐余量">
                               <Droplets size={12} className="text-blue-500" />
                               <span className={device.tankLevel && device.tankLevel < 20 ? "text-red-500 font-bold" : ""}>{device.tankLevel}%</span>
                             </div>
                             <div className="flex items-center gap-1 text-xs font-normal text-gray-500" title="电池电量">
                               <BatteryCharging size={12} className="text-green-500" />
                               <span>{device.batteryLevel}%</span>
                             </div>
                          </div>
                        ) : (
                          <span>{device.catchCount} 次捕获</span>
                        )}
                     </td>
                     <td className="py-3 text-right">
                        {device.type === 'Spray' && (
                          <button 
                            onClick={() => handleOpenControl(device)}
                            className="text-[#0071e3] hover:bg-[#0071e3]/10 px-3 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1 ml-auto"
                          >
                             <Sliders size={12} />
                             参数调整
                          </button>
                        )}
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </Card>

      <DeviceControlModal 
        isOpen={isControlModalOpen}
        device={selectedDevice}
        onClose={() => setIsControlModalOpen(false)}
        onSave={handleSaveSettings}
      />
    </div>
  );
};

// --- 4. ALERTS MODULE ---
interface RiskCategoryData {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  highCount: number;
  mediumCount: number;
  items: RiskDetailItem[];
}

export const AlertsView = () => {
  // --- States ---
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [listModalTitle, setListModalTitle] = useState('');
  const [listItems, setListItems] = useState<RiskDetailItem[]>([]);

  const [rectifyModalOpen, setRectifyModalOpen] = useState(false);
  const [rectifyStore, setRectifyStore] = useState<Store | null>(null);

  // If a store is selected, render the detail view
  if (selectedStore) {
    return <StoreDetailView store={selectedStore} onBack={() => setSelectedStore(null)} />;
  }

  // --- Mock Data ---
  const riskCategories: RiskCategoryData[] = [
    {
      id: 'remaining',
      title: '目前剩余风险',
      icon: <AlertTriangle className="w-5 h-5 text-red-500" />,
      color: 'bg-red-500',
      highCount: 12,
      mediumCount: 45,
      items: MOCK_STORES.slice(0, 3).map(s => ({
        id: s.id, storeName: s.name, riskSummary: s.issues[0]?.description || '多项复合风险', level: s.score < 60 ? 'High' : 'Medium', status: 'Pending'
      }))
    },
    {
      id: 'rectifying',
      title: '正在整改风险',
      icon: <Clock className="w-5 h-5 text-orange-500" />,
      color: 'bg-orange-500',
      highCount: 8,
      mediumCount: 22,
      items: MOCK_STORES.slice(2, 4).map(s => ({
        id: s.id, storeName: s.name, riskSummary: '正在进行结构封堵施工，预计3天内完成', level: 'Medium', status: 'In Progress'
      }))
    },
    {
      id: 'completed',
      title: '已完成风险',
      icon: <FileCheck className="w-5 h-5 text-blue-500" />,
      color: 'bg-blue-500',
      highCount: 156,
      mediumCount: 289,
      items: [
        { id: 'c1', storeName: '上海徐家汇店', riskSummary: '鼠迹风险已彻底清除', level: 'High', status: 'Done' },
        { id: 'c2', storeName: '北京西单店', riskSummary: '后厨孔洞已封堵', level: 'Medium', status: 'Done' }
      ]
    },
    {
      id: 'closed',
      title: '勾销风险',
      icon: <Archive className="w-5 h-5 text-gray-500" />,
      color: 'bg-gray-500',
      highCount: 142,
      mediumCount: 265,
      items: [
         { id: 'v1', storeName: '广州塔店', riskSummary: 'PCO复核通过，风险解除', level: 'High', status: 'Verified' }
      ]
    }
  ];

  // --- Handlers ---
  const handleBarClick = (category: RiskCategoryData, level: 'High' | 'Medium') => {
    // Filter items if needed, or just show all for the category for now
    const filteredItems = category.items.filter(i => level === 'High' ? i.level === 'High' : i.level === 'Medium');
    const displayItems = filteredItems.length > 0 ? filteredItems : category.items; // Fallback to all if mock data is scarce
    
    // Fill with dummy data if needed for demo visualization
    if (displayItems.length < 5) {
       for(let i=0; i<5; i++) {
         displayItems.push({
           id: `dummy-${category.id}-${i}`,
           storeName: `演示门店 ${i+1}`,
           riskSummary: '例行巡检发现清洁度不达标',
           level: level,
           status: category.id
         });
       }
    }

    setListModalTitle(`${category.title} - ${level === 'High' ? '高风险' : '中风险'}清单`);
    setListItems(displayItems);
    setListModalOpen(true);
  };

  const handleUrge = (storeId: string) => {
    setListModalOpen(false);
    // Find store in mock data or create a temporary one for the modal
    const store = MOCK_STORES.find(s => s.id === storeId) || {
      id: storeId,
      name: '演示门店',
      region: '未知',
      manager: '未知',
      score: 55,
      vendorName: '未知',
      rank: 99,
      issues: [{ label: '待整改项', type: 'WARNING', description: '需立即跟进整改', evidenceUrl: '' }]
    } as Store;
    
    setRectifyStore(store);
    setTimeout(() => setRectifyModalOpen(true), 200);
  };

  const handleStoreClick = (storeId: string) => {
    const store = MOCK_STORES.find(s => s.id === storeId);
    if (store) {
      setListModalOpen(false);
      setSelectedStore(store);
    }
  };

  const handleRectifySubmit = (data: any) => {
    alert(`督办指令已发送给：${data.recipients.join(', ')}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <ModuleHeader title="风险闭环中心" />
       
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
          {riskCategories.map((category) => (
             <Card key={category.id} className="flex flex-col relative overflow-hidden group hover:border-gray-200 transition-colors">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-3">
                      <div className="p-3 bg-gray-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                         {category.icon}
                      </div>
                      <div>
                         <h3 className="text-lg font-bold text-[#1D1D1F]">{category.title}</h3>
                         <p className="text-xs text-gray-400 mt-1">
                           总计: {category.highCount + category.mediumCount} 项
                         </p>
                      </div>
                   </div>
                   <div className="bg-gray-50 p-2 rounded-full cursor-pointer hover:bg-gray-100">
                      <MoreHorizontal size={20} className="text-gray-400" />
                   </div>
                </div>

                {/* Data Bars */}
                <div className="flex-1 flex flex-col justify-center gap-8 px-4">
                   
                   {/* High Risk Bar */}
                   <div 
                     className="cursor-pointer group/bar"
                     onClick={() => handleBarClick(category, 'High')}
                   >
                      <div className="flex justify-between items-end mb-2">
                         <span className="text-sm font-semibold text-gray-600">高风险</span>
                         <span className="text-2xl font-bold text-[#1D1D1F] group-hover/bar:text-red-500 transition-colors">
                           {category.highCount}
                         </span>
                      </div>
                      <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                         <div 
                           className={`h-full ${category.color} opacity-80 group-hover/bar:opacity-100 transition-all duration-500 rounded-full`} 
                           style={{ width: `${(category.highCount / (category.highCount + category.mediumCount)) * 100}%` }}
                         />
                      </div>
                   </div>

                   {/* Medium Risk Bar */}
                   <div 
                     className="cursor-pointer group/bar"
                     onClick={() => handleBarClick(category, 'Medium')}
                   >
                      <div className="flex justify-between items-end mb-2">
                         <span className="text-sm font-semibold text-gray-600">中风险</span>
                         <span className="text-2xl font-bold text-[#1D1D1F] group-hover/bar:text-orange-500 transition-colors">
                           {category.mediumCount}
                         </span>
                      </div>
                      <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                         <div 
                           className={`h-full bg-orange-400 opacity-80 group-hover/bar:opacity-100 transition-all duration-500 rounded-full`} 
                           style={{ width: `${(category.mediumCount / (category.highCount + category.mediumCount)) * 100}%` }}
                         />
                      </div>
                   </div>

                </div>

                {/* Footer / Decorative */}
                <div className="mt-6 flex justify-end">
                   <span className="text-[10px] text-gray-300 font-medium px-2 py-1 bg-gray-50 rounded">
                      Click bars to view details
                   </span>
                </div>

             </Card>
          ))}
       </div>

       {/* Modals */}
       <RiskDetailListModal 
         isOpen={listModalOpen}
         title={listModalTitle}
         items={listItems}
         onClose={() => setListModalOpen(false)}
         onUrge={handleUrge}
         onStoreClick={handleStoreClick}
       />

       <RectificationModal 
         isOpen={rectifyModalOpen}
         store={rectifyStore}
         onClose={() => setRectifyModalOpen(false)}
         onSubmit={handleRectifySubmit}
       />
    </div>
  );
};

// --- 5. ANALYTICS MODULE ---
export const AnalyticsView = () => {
   const trendData = [
     { month: '1月', score: 82, incidents: 45 },
     { month: '2月', score: 84, incidents: 38 },
     { month: '3月', score: 83, incidents: 42 },
     { month: '4月', score: 88, incidents: 25 },
     { month: '5月', score: 91, incidents: 15 },
     { month: '6月', score: 92.5, incidents: 12 },
   ];

   return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <ModuleHeader title="安全绩效分析" />

       <div className="grid grid-cols-2 gap-6">
          <Card className="h-[400px]">
             <h3 className="font-bold text-[#1D1D1F] mb-4">风险评分走势 (近6个月)</h3>
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                   <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#0071e3" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="#0071e3" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#86868B', fontSize: 12}} />
                   <YAxis hide domain={[60, 100]} />
                   <CartesianGrid vertical={false} stroke="#E5E5E5" strokeDasharray="3 3" />
                   <Tooltip contentStyle={{borderRadius: '12px', border: 'none'}} />
                   <Area type="monotone" dataKey="score" stroke="#0071e3" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
             </ResponsiveContainer>
          </Card>

          <Card className="h-[400px]">
             <h3 className="font-bold text-[#1D1D1F] mb-4">异常事件数量趋势</h3>
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                   <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#86868B', fontSize: 12}} />
                   <YAxis hide />
                   <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none'}} />
                   <Bar dataKey="incidents" radius={[4, 4, 4, 4]} barSize={40}>
                     {trendData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.incidents > 30 ? '#FF3B30' : '#34C759'} />
                     ))}
                   </Bar>
                </BarChart>
             </ResponsiveContainer>
          </Card>
       </div>
    </div>
   );
}

// --- 6. MEDICINES MODULE ---
export const MedicinesView = () => {
  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES);

  const handleDelete = (id: string) => {
    if (confirm('确定要删除该药物吗？')) {
      setMedicines(prev => prev.filter(m => m.id !== id));
    }
  };

  const handleRequestCompletion = (medicine: Medicine) => {
    // In a real app, this would send a notification to the vendor
    alert(`已向服务商 [${medicine.vendor}] 发送通知：请尽快补全 [${medicine.name}] 的农药登记证及 MSDS 资料。`);
  };

  const handleDownload = (url: string) => {
    if (!url || url === '#') {
      alert('暂无文件可下载');
      return;
    }
    // Simulate download
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <ModuleHeader title="药物合规管理" />
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
         <Card className="flex flex-col justify-center items-center py-6">
            <div className="text-3xl font-bold text-[#1D1D1F]">{medicines.length}</div>
            <div className="text-xs text-gray-400 mt-1">许可药物总数</div>
         </Card>
         <Card className="flex flex-col justify-center items-center py-6">
            <div className="text-3xl font-bold text-red-500">
               {medicines.filter(m => m.status === 'Incomplete').length}
            </div>
            <div className="text-xs text-gray-400 mt-1">资料缺失 (需补全)</div>
         </Card>
      </div>

      <Card>
         <table className="w-full text-left text-sm">
            <thead>
               <tr className="text-gray-400 text-xs border-b border-gray-100">
                  <th className="pb-3 pl-2 font-medium">药物名称 / 有效成分</th>
                  <th className="pb-3 font-medium">登记证号 / MSDS</th>
                  <th className="pb-3 font-medium">使用区域</th>
                  <th className="pb-3 font-medium">服务商</th>
                  <th className="pb-3 font-medium">状态</th>
                  <th className="pb-3 pr-2 font-medium text-right">操作</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
               {medicines.map(med => (
                  <tr key={med.id} className="group hover:bg-gray-50 transition-colors">
                     <td className="py-4 pl-2">
                        <div className="font-bold text-[#1D1D1F]">{med.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{med.activeIngredient}</div>
                     </td>
                     <td className="py-4">
                        <div className="flex flex-col gap-1">
                           <div className="flex items-center gap-1.5">
                              <span className="text-[10px] text-gray-400 border border-gray-200 px-1 rounded">证</span>
                              {med.registrationNo ? (
                                 <span className="text-xs text-[#1D1D1F] font-mono">{med.registrationNo}</span>
                              ) : (
                                 <span className="text-xs text-red-500 font-medium">缺失</span>
                              )}
                           </div>
                           <div className="flex items-center gap-1.5">
                              <span className="text-[10px] text-gray-400 border border-gray-200 px-1 rounded">文</span>
                              {med.msdsUrl ? (
                                 <button 
                                   onClick={() => handleDownload(med.msdsUrl!)}
                                   className="text-xs text-[#0071e3] hover:underline flex items-center gap-0.5"
                                 >
                                    MSDS 下载 <Download size={10} />
                                 </button>
                              ) : (
                                 <span className="text-xs text-red-500 font-medium">缺失</span>
                              )}
                           </div>
                        </div>
                     </td>
                     <td className="py-4 text-gray-600">
                        <span className="bg-gray-100 px-2 py-1 rounded text-xs">{med.usageArea}</span>
                     </td>
                     <td className="py-4 text-gray-600 text-xs">
                        {med.vendor}
                     </td>
                     <td className="py-4">
                        {med.status === 'Compliant' ? (
                           <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                              <CheckCircle2 size={12} /> 合规
                           </span>
                        ) : (
                           <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                              <AlertTriangle size={12} /> 资料不全
                           </span>
                        )}
                     </td>
                     <td className="py-4 pr-2 text-right">
                        <div className="flex items-center justify-end gap-2">
                           {med.status === 'Incomplete' && (
                              <button 
                                onClick={() => handleRequestCompletion(med)}
                                className="p-2 text-orange-500 hover:bg-orange-50 rounded-full transition-colors"
                                title="通知服务商补全资料"
                              >
                                 <MessageSquareWarning size={16} />
                              </button>
                           )}
                           <button 
                             onClick={() => handleDelete(med.id)}
                             className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
                             title="删除"
                           >
                              <Trash2 size={16} />
                           </button>
                        </div>
                     </td>
                  </tr>
               ))}
            </tbody>
         </table>
      </Card>
    </div>
  );
};

// --- 7. LEARNING: User Guide ---
export const UserGuideView = () => {
   return (
      <div className="space-y-6 animate-in fade-in duration-500">
         <ModuleHeader title="系统使用指南" />
         
         {/* Top Section: Risk Standards & Workflow Guidelines */}
         <div className="mb-8">
            <h3 className="text-lg font-bold text-[#1D1D1F] mb-3 flex items-center gap-2">
               <Briefcase className="w-5 h-5 text-[#1D1D1F]" /> 
               管理标准与工作流程
            </h3>
            
            <GuideAccordion 
               title="门店风险等级定义 (Risk Levels)" 
               icon={<Siren className="w-4 h-4 text-red-500" />}
               defaultOpen={true}
            >
               <div className="flex gap-4">
                  <div className="flex-1 p-3 bg-red-50 rounded-lg border border-red-100">
                     <h4 className="font-bold text-red-700 mb-1 flex items-center gap-2">
                        <AlertTriangle size={14} /> 高风险门店 (High Risk)
                     </h4>
                     <p className="text-xs text-red-600 mb-2 font-mono">评分 &lt; 60 分</p>
                     <ul className="list-disc pl-4 text-xs text-gray-600 space-y-1">
                        <li>存在严重虫害活动迹象（如活鼠、蟑螂群聚）。</li>
                        <li>关键结构设施严重缺失（如孔洞 &gt; 1cm）。</li>
                        <li>服务商连续两次未按时服务或签到异常。</li>
                        <li><strong>行动：</strong>大区经理必须在24小时内介入督办。</li>
                     </ul>
                  </div>
                  <div className="flex-1 p-3 bg-orange-50 rounded-lg border border-orange-100">
                     <h4 className="font-bold text-orange-700 mb-1 flex items-center gap-2">
                        <AlertTriangle size={14} /> 中风险门店 (Medium Risk)
                     </h4>
                     <p className="text-xs text-orange-600 mb-2 font-mono">60 分 ≤ 评分 &lt; 80 分</p>
                     <ul className="list-disc pl-4 text-xs text-gray-600 space-y-1">
                        <li>清洁卫生状况较差，存在孳生隐患。</li>
                        <li>IoT 设备离线超过 48 小时。</li>
                        <li>存在未整改的历史遗留问题。</li>
                        <li><strong>行动：</strong>门店经理需在3日内完成整改反馈。</li>
                     </ul>
                  </div>
               </div>
            </GuideAccordion>

            <GuideAccordion title="风险点状态定义 (Issue Status)" icon={<ShieldAlert className="w-4 h-4 text-orange-500" />}>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <span className="inline-block px-2 py-1 rounded bg-red-100 text-red-600 text-xs font-bold mb-2">CRITICAL (高危)</span>
                     <p className="text-xs text-gray-600">直接威胁食品安全的问题，例如食品接触面发现虫害、农药违规使用。需立即停业整顿或局部封锁。</p>
                  </div>
                  <div>
                     <span className="inline-block px-2 py-1 rounded bg-orange-100 text-orange-600 text-xs font-bold mb-2">WARNING (警告)</span>
                     <p className="text-xs text-gray-600">合规性问题或潜在风险，例如灭蝇灯粘纸未及时更换、垃圾桶未加盖。需限期整改。</p>
                  </div>
               </div>
            </GuideAccordion>

            <GuideAccordion title="各部门职责与工作流 (Department Workflows)" icon={<Users className="w-4 h-4 text-blue-500" />}>
               <div className="space-y-4">
                  <div className="flex items-start gap-3">
                     <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <Award size={16} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#1D1D1F] text-xs">总部 QA (Headquarters)</h4>
                        <p className="text-xs text-gray-500 mt-1">
                           监控全局“食安指数”，定期审计服务商绩效。针对连续高风险门店发起“红牌警告”，并追踪整改闭环率。
                        </p>
                     </div>
                  </div>
                  <div className="w-full h-px bg-gray-100 ml-11" />
                  
                  <div className="flex items-start gap-3">
                     <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                        <Briefcase size={16} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#1D1D1F] text-xs">大区经理 (Regional Manager)</h4>
                        <p className="text-xs text-gray-500 mt-1">
                           每日查看“区域风险热力图”，重点关注红/黄预警门店。协调工程部与服务商资源，解决疑难结构问题。
                        </p>
                     </div>
                  </div>
                  <div className="w-full h-px bg-gray-100 ml-11" />

                  <div className="flex items-start gap-3">
                     <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                        <User size={16} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#1D1D1F] text-xs">门店经理 (Store Manager)</h4>
                        <p className="text-xs text-gray-500 mt-1">
                           陪同 PCO 进行现场服务，确认服务报告。负责店内清洁卫生（清洁度）改善，配合工程部进行设施维修。收到整改通知单后，需在规定时间内上传整改后照片。
                        </p>
                     </div>
                  </div>
                  <div className="w-full h-px bg-gray-100 ml-11" />

                  <div className="flex items-start gap-3">
                     <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0">
                        <HardHat size={16} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#1D1D1F] text-xs">工程部 (Engineering)</h4>
                        <p className="text-xs text-gray-500 mt-1">
                           接收“结构设施”类风险工单（如孔洞封堵、安装风幕机）。施工完成后，在系统中更新工单状态并附上修复照片。
                        </p>
                     </div>
                  </div>
                  <div className="w-full h-px bg-gray-100 ml-11" />

                  <div className="flex items-start gap-3">
                     <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                        <ClipboardCheck size={16} />
                     </div>
                     <div>
                        <h4 className="font-bold text-[#1D1D1F] text-xs">虫控服务商 (PCO Vendor)</h4>
                        <p className="text-xs text-gray-500 mt-1">
                           按计划执行例行/应急服务，规范签到。通过移动端如实记录风险点并上传照片（Critical/Warning）。协助门店进行虫害趋势分析。
                        </p>
                     </div>
                  </div>
               </div>
            </GuideAccordion>
         </div>

         {/* Original Cards Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
               <h3 className="text-lg font-bold text-[#1D1D1F] mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0071e3]" /> 快速入门
               </h3>
               <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  欢迎使用坤维智能食品安全指挥舱。本系统集成了实时风险监控、IoT设备管理及供应商审计功能。
               </p>
               <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-sm text-[#1D1D1F]">
                     <span className="bg-[#0071e3] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shrink-0 mt-0.5">1</span>
                     <span>在 <b>指挥舱概览</b> 查看全局 KPI 与高风险门店列表。</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#1D1D1F]">
                     <span className="bg-[#0071e3] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shrink-0 mt-0.5">2</span>
                     <span>进入 <b>门店风控</b> 点击大区卡片可展开查看具体门店详情。</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#1D1D1F]">
                     <span className="bg-[#0071e3] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shrink-0 mt-0.5">3</span>
                     <span><b>风险闭环中心</b> 用于追踪问题的整改状态，支持一键催办。</span>
                  </li>
               </ul>
            </Card>
            <Card>
               <h3 className="text-lg font-bold text-[#1D1D1F] mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-orange-500" /> 常见问题
               </h3>
               <div className="space-y-4">
                  <div>
                     <h4 className="text-sm font-bold mb-1">如何处理IoT离线报警？</h4>
                     <p className="text-xs text-gray-500">请优先检查门店电源连接，如电源正常，请联系供应商进行设备复位。</p>
                  </div>
                  <div>
                     <h4 className="text-sm font-bold mb-1">AI 识别不准确怎么办？</h4>
                     <p className="text-xs text-gray-500">可在具体风险记录中点击"反馈误报"，系统将自动优化模型算法。</p>
                  </div>
               </div>
            </Card>
         </div>
      </div>
   )
}

// --- 8. LEARNING: AI Identify ---
export const AIIdentifyView = () => {
   return (
      <div className="space-y-6 animate-in fade-in duration-500">
         <ModuleHeader title="昆虫 AI 智能识别" />
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[500px]">
            {/* Upload Area */}
            <Card className="flex flex-col items-center justify-center border-dashed border-2 border-gray-200 bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer group">
               <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-[#0071e3]" />
               </div>
               <h3 className="text-lg font-bold text-[#1D1D1F]">上传照片</h3>
               <p className="text-sm text-gray-400 mt-2 text-center max-w-xs">
                  拖拽或点击上传虫害照片，AI 将自动识别昆虫种类并提供防治建议。
               </p>
            </Card>

            {/* Result Placeholder */}
            <Card className="flex flex-col relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                     <Zap className="w-3 h-3" /> 模型就绪
                  </span>
               </div>
               <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                  <ScanLine className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-400">等待分析</h3>
                  <p className="text-xs text-gray-400 mt-1">请先在左侧上传图片</p>
               </div>
            </Card>
         </div>
      </div>
   )
}

// --- 9. LEARNING: Courses ---
export const CoursesView = () => {
   return (
      <div className="space-y-6 animate-in fade-in duration-500">
         <ModuleHeader title="虫控专业课程" />

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_COURSES.map(course => (
               <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all group flex flex-col h-full">
                  {/* Thumbnail */}
                  <div className="h-40 bg-gray-200 relative overflow-hidden">
                     <img 
                        src={course.coverUrl} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                     />
                     <div className="absolute top-3 left-3">
                        <span className="bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] font-medium border border-white/10">
                           {course.category}
                        </span>
                     </div>
                     <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                        <Clock size={10} /> {course.duration}
                     </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col">
                     <h3 className="font-bold text-[#1D1D1F] text-lg mb-2 line-clamp-2">{course.title}</h3>
                     
                     <div className="mt-auto space-y-4">
                        {/* Progress */}
                        <div>
                           <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-500">学习进度</span>
                              <span className="font-bold text-[#1D1D1F]">{course.progress}%</span>
                           </div>
                           <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                              <div 
                                 className="h-full bg-[#0071e3] rounded-full transition-all duration-1000"
                                 style={{ width: `${course.progress}%` }}
                              />
                           </div>
                        </div>

                        {/* Footer Status */}
                        <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                           {course.status === 'Completed' ? (
                              <div className="flex items-center gap-1.5 text-green-600">
                                 <Award size={16} />
                                 <div className="flex flex-col">
                                    <span className="text-[10px] font-bold uppercase">考试通过</span>
                                    {course.examScore && <span className="text-xs font-bold">{course.examScore} 分</span>}
                                 </div>
                              </div>
                           ) : course.status === 'In Progress' ? (
                              <div className="flex items-center gap-1.5 text-[#0071e3]">
                                 <PlayCircle size={16} />
                                 <span className="text-xs font-bold">继续学习</span>
                              </div>
                           ) : (
                              <div className="flex items-center gap-1.5 text-gray-400">
                                 <GraduationCap size={16} />
                                 <span className="text-xs font-bold">未开始</span>
                              </div>
                           )}
                           
                           {course.status !== 'Completed' && (
                              <button className="px-3 py-1 bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white rounded-full text-xs font-medium transition-colors">
                                 {course.status === 'Not Started' ? '开始' : '继续'}
                              </button>
                           )}
                        </div>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>
   )
}
