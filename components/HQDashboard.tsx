
import React, { useState, useMemo } from 'react';
import { 
  ArrowRight,
  LayoutDashboard,
  Map as MapIcon,
} from 'lucide-react';
import { MOCK_KPI, MOCK_STORES, MOCK_VENDORS } from '../constants';
import { KPICard } from './KPICard';
import { StoreRiskCard } from './StoreRiskCard';
import { StoreDetailView } from './ModuleViews';
import { RectificationModal } from './RectificationModal';
import { RiskDetailListModal, RiskDetailItem } from './RiskDetailListModal'; 
import { RiskFunnel, StructuralIndex, RiskStageData } from './Charts';
import { VendorAudit } from './VendorAudit';
import { Store } from '../types';
import { StoreMapBoard } from './StoreMapBoard'; // Import shared component

// --- Main Dashboard Component ---

const HQDashboard: React.FC = () => {
  const [viewMode, setViewMode] = useState<'CHART' | 'MAP'>('CHART');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  
  // Rectification Modal State
  const [isRectifyModalOpen, setIsRectifyModalOpen] = useState(false);
  const [rectifyTarget, setRectifyTarget] = useState<Store | null>(null);

  // Drilldown List Modal State
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [listModalTitle, setListModalTitle] = useState('');
  const [listModalItems, setListModalItems] = useState<RiskDetailItem[]>([]);

  // Generate Mock Data for the 4 Stages
  const riskStatusData: RiskStageData[] = [
    { 
      stage: '目前剩余', 
      high: 12, 
      medium: 45, 
      rawItems: MOCK_STORES.slice(0, 3).map(s => ({
        id: s.id, storeName: s.name, riskSummary: s.issues[0]?.description || '多项风险', level: s.score < 60 ? 'High' : 'Medium', status: 'Pending'
      })) 
    },
    { 
      stage: '正在整改', 
      high: 8, 
      medium: 22,
      rawItems: MOCK_STORES.slice(2, 4).map(s => ({
        id: s.id, storeName: s.name, riskSummary: '正在进行结构封堵施工', level: 'Medium', status: 'In Progress'
      }))
    },
    { 
      stage: '已完成', 
      high: 156, 
      medium: 289,
      rawItems: [
        { id: '101', storeName: '北京西单店', riskSummary: '鼠迹风险已清除', level: 'High', status: 'Done' },
        { id: '102', storeName: '上海徐家汇店', riskSummary: '孔洞封堵完毕', level: 'Medium', status: 'Done' }
      ]
    },
    { 
      stage: '勾销风险', 
      high: 142, 
      medium: 265,
      rawItems: [
        { id: '201', storeName: '广州塔店', riskSummary: 'PCO复核通过', level: 'High', status: 'Verified' }
      ]
    },
  ];

  // Calculate Risk Category Distribution dynamically
  const riskCategoryData = useMemo(() => {
    const counts: Record<string, number> = {
      '日常管理': 0,
      '清洁卫生': 0,
      '结构设施': 0,
      '原料携入': 0
    };
    
    MOCK_STORES.forEach(store => {
      store.issues.forEach(issue => {
        if (counts[issue.category] !== undefined) {
           counts[issue.category]++;
        } else {
           // Fallback for any unknown categories
           counts[issue.category] = (counts[issue.category] || 0) + 1;
        }
      });
    });

    return [
      { name: '日常管理', value: counts['日常管理'], color: '#3B82F6' }, // blue-500
      { name: '清洁卫生', value: counts['清洁卫生'], color: '#06B6D4' }, // cyan-500
      { name: '结构设施', value: counts['结构设施'], color: '#A855F7' }, // purple-500
      { name: '原料携入', value: counts['原料携入'], color: '#10B981' }, // emerald-500
    ].filter(d => d.value > 0);
  }, []);

  // Handlers
  const handleStoreClick = (storeId: string) => {
    // If the click comes from the modal list, we need to close the modal first
    if (isListModalOpen) setIsListModalOpen(false);

    const store = MOCK_STORES.find(s => s.id === storeId);
    if (store) setSelectedStore(store);
  };

  const handleAction = (action: string, storeId: string) => {
    if (action === 'push') {
       openRectification(storeId);
    }
  };

  const openRectification = (storeId: string) => {
    const store = MOCK_STORES.find(s => s.id === storeId);
    if (store) {
      setRectifyTarget(store);
      setIsRectifyModalOpen(true);
    } else {
      // If store is not in MOCK_STORES (e.g. from the mock Completed list), we mock a target
      setRectifyTarget({
        id: storeId,
        name: `模拟门店 ${storeId}`,
        region: '未知',
        manager: '未知',
        score: 50,
        vendorName: '未知服务商',
        rank: 99,
        issues: [{ label: '历史遗留风险', type: 'WARNING', category: '日常管理', description: '风险整改不彻底', evidenceUrl: '' }]
      });
      setIsRectifyModalOpen(true);
    }
  };

  const handleChartBarClick = (data: RiskStageData) => {
    // Generate more mock items if the rawItems are few, just for visual fullness
    let items: RiskDetailItem[] = data.rawItems || [];
    
    // Fill up with dummy data if needed to look like the count
    if (items.length < (data.high + data.medium) && items.length < 10) {
      for(let i=0; i<5; i++) {
        items.push({
          id: `dummy-${i}`,
          storeName: `示例门店 ${i+1}`,
          riskSummary: '例行巡检发现清洁度不达标',
          level: i % 3 === 0 ? 'High' : 'Medium',
          status: data.stage
        });
      }
    }

    setListModalTitle(`${data.stage}清单`);
    setListModalItems(items);
    setIsListModalOpen(true);
  };

  const handleListModalUrge = (storeId: string) => {
    setIsListModalOpen(false); // Close list modal
    setTimeout(() => {
      openRectification(storeId); // Open rectify modal
    }, 200);
  };

  const handleRectifySubmit = (data: any) => {
    alert(`督办指令已发送给：${data.recipients.join(', ')}`);
  };

  // KPI Card Handlers
  const handleHighRiskClick = () => {
    const items: RiskDetailItem[] = MOCK_STORES
      .filter(s => s.score < 60)
      .map(s => ({
        id: s.id,
        storeName: s.name,
        riskSummary: s.issues.find(i => i.type === 'CRITICAL')?.description || s.issues[0]?.description || '综合评分低于60分',
        level: 'High',
        status: 'Critical'
      }));
    
    setListModalTitle('高风险门店清单');
    setListModalItems(items);
    setIsListModalOpen(true);
  };

  const handleIoTClick = () => {
    const items: RiskDetailItem[] = [];
    MOCK_STORES.forEach(s => {
      const abnormalDevices = s.devicePoints?.filter(d => d.status === 'Offline' || d.status === 'Alert' || d.status === 'LowBattery') || [];
      if (abnormalDevices.length > 0) {
        items.push({
          id: s.id,
          storeName: s.name,
          riskSummary: `${abnormalDevices.length} 台设备异常: ${abnormalDevices.map(d => `${d.type}(${d.status === 'Offline' ? '离线' : d.status === 'Alert' ? '报警' : '低电'})`).join(', ')}`,
          level: 'Medium',
          status: 'Abnormal'
        });
      }
    });

    setListModalTitle('IoT 设备异常门店清单');
    setListModalItems(items);
    setIsListModalOpen(true);
  };

  // If a store is selected, show detail view
  if (selectedStore) {
    return <StoreDetailView store={selectedStore} onBack={() => setSelectedStore(null)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* 1. KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard 
          title="全局食安指数" 
          value={MOCK_KPI.globalScore} 
          trend="down" 
          trendValue="1.5%" 
          type="score" 
        />
        <KPICard 
          title="高风险门店数" 
          value={MOCK_KPI.criticalCount} 
          subValue="需立即介入"
          type="critical" 
          onClick={handleHighRiskClick}
          className="cursor-pointer ring-1 ring-transparent hover:ring-[#FF3B30]/30 transition-all active:scale-[0.98]"
        />
        <KPICard 
          title="IoT 设备在线率" 
          value={`${MOCK_KPI.iotOnlineRate}%`} 
          subValue={`${MOCK_KPI.iotOfflineCount} 台离线`}
          type="iot" 
          onClick={handleIoTClick}
          className="cursor-pointer ring-1 ring-transparent hover:ring-[#34C759]/30 transition-all active:scale-[0.98]"
        />
        <KPICard 
          title="服务商预警" 
          value={MOCK_KPI.vendorAlerts} 
          subValue="本周新增异常"
          type="vendor" 
        />
      </div>

      {/* 2. View Switcher & Main Content */}
      <div className="bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 p-6 min-h-[600px]">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
             <h3 className="text-lg font-bold text-[#1D1D1F]">
               {viewMode === 'CHART' ? '实时风险监控' : '全国门店分布'}
             </h3>
             <span className="text-xs text-gray-400 font-medium px-2 py-0.5 bg-gray-100 rounded-full">Live</span>
          </div>
          
          <div className="flex bg-gray-100 p-1 rounded-xl">
             <button 
               onClick={() => setViewMode('CHART')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                 viewMode === 'CHART' ? 'bg-white shadow-sm text-[#1D1D1F]' : 'text-gray-500 hover:text-[#1D1D1F]'
               }`}
             >
               <LayoutDashboard size={16} />
               图表模式
             </button>
             <button 
               onClick={() => setViewMode('MAP')}
               className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                 viewMode === 'MAP' ? 'bg-white shadow-sm text-[#1D1D1F]' : 'text-gray-500 hover:text-[#1D1D1F]'
               }`}
             >
               <MapIcon size={16} />
               地图模式
             </button>
          </div>
        </div>

        {viewMode === 'CHART' ? (
          <div className="space-y-6">
             {/* Charts Row */}
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-64">
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                   {/* Updated Chart Component with Click Handler */}
                   <RiskFunnel data={riskStatusData} onBarClick={handleChartBarClick} />
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                   {/* Use the new Risk Category Data */}
                   <StructuralIndex data={riskCategoryData} />
                </div>
                <div className="bg-slate-50 rounded-2xl p-0 border border-slate-100 overflow-hidden">
                   <VendorAudit issues={MOCK_VENDORS.find(v => v.auditLog?.length)?.auditLog || []} />
                </div>
             </div>

             {/* Stores List */}
             <div>
                <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-[#1D1D1F]">重点关注门店</h3>
                   <button className="text-xs text-[#0071e3] font-medium flex items-center gap-1 hover:underline">
                      查看全部 <ArrowRight size={12} />
                   </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {MOCK_STORES.map(store => (
                      <div key={store.id} onClick={() => handleStoreClick(store.id)}>
                        <StoreRiskCard 
                          store={store} 
                          onAction={handleAction} 
                        />
                      </div>
                   ))}
                </div>
             </div>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in duration-300">
             <StoreMapBoard onStoreClick={handleStoreClick} />
          </div>
        )}
      </div>

      <RectificationModal 
        isOpen={isRectifyModalOpen}
        store={rectifyTarget}
        onClose={() => setIsRectifyModalOpen(false)}
        onSubmit={handleRectifySubmit}
      />

      <RiskDetailListModal 
        isOpen={isListModalOpen}
        title={listModalTitle}
        items={listModalItems}
        onClose={() => setIsListModalOpen(false)}
        onUrge={handleListModalUrge}
        onStoreClick={handleStoreClick}
      />
    </div>
  );
};

export default HQDashboard;
