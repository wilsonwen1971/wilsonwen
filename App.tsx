
import React, { useState } from 'react';
import HQDashboard from './components/HQDashboard';
import { generateRiskSummary } from './services/geminiService';
import { MOCK_STORES } from './constants';
import { AIInsightPanel } from './components/AIInsightPanel';
import { AIChatPanel } from './components/AIChatPanel'; // Import new component
import { 
  RegionsView, VendorsView, DevicesView, AlertsView, AnalyticsView,
  UserGuideView, AIIdentifyView, CoursesView, MedicinesView
} from './components/ModuleViews';
import { 
  LayoutDashboard, 
  Users, 
  ShieldAlert, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Search,
  Bell,
  Box,
  Map,
  Bot,
  BookOpen,
  ScanLine,
  GraduationCap,
  MessageCircleQuestion,
  Sparkles,
  FlaskConical
} from 'lucide-react';

// Apple Logo Component (Eye with Bug)
const ConVisLogo: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 50C5 50 22 15 50 15C78 15 95 50 95 50C95 50 78 85 50 85C22 85 5 50 5 50Z" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="4"/>
    <path d="M50 36C54.4 36 58 39.6 58 44V56C58 60.4 54.4 64 50 64C45.6 64 42 60.4 42 56V44C42 39.6 45.6 36 50 36Z" fill="currentColor"/>
    <path d="M50 36C48 36 46 34 46 32C46 30 48 28 50 28C52 28 54 30 54 32C54 34 52 36 50 36Z" fill="currentColor"/>
    <path d="M46 30L40 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M54 30L60 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M42 44L34 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M42 50L32 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M42 56L34 60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M58 44L66 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M58 50L68 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M58 56L66 60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

const App: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  
  // AI Insight State
  const [showAI, setShowAI] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  // AI Chat State
  const [showChat, setShowChat] = useState(false);

  const handleGenerateAI = async () => {
    setLoadingAI(true);
    if (!showAI) setShowAI(true);
    
    try {
      const summary = await generateRiskSummary(MOCK_STORES);
      setAiContent(summary);
    } catch (e) {
      setAiContent("分析失败，请稍后重试。");
    } finally {
      setLoadingAI(false);
    }
  };

  const NavItem = ({ id, label, icon }: { id: string; label: string; icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ease-in-out font-medium text-[14px] mb-1
        ${activeTab === id 
          ? 'bg-[#E8E8ED] text-[#1D1D1F]' 
          : 'text-[#86868B] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]'}
        ${sidebarCollapsed ? 'justify-center w-full' : 'w-full'}
      `}
      title={sidebarCollapsed ? label : undefined}
    >
      <div className={`${activeTab === id ? 'text-[#0071e3]' : 'group-hover:text-[#1D1D1F]'} transition-colors`}>
        {React.cloneElement(icon as React.ReactElement<any>, { size: 20, strokeWidth: 2 })}
      </div>
      {!sidebarCollapsed && <span className="truncate">{label}</span>}
    </button>
  );

  const getHeaderTitle = () => {
    switch(activeTab) {
      case 'DASHBOARD': return '总部指挥舱概览';
      case 'REGIONS': return '门店风险分布';
      case 'VENDORS': return '服务商绩效审计';
      case 'DEVICES': return 'IoT 设备资产管理';
      case 'ALERTS': return '风险闭环中心';
      case 'MEDICINES': return '药物合规管理';
      case 'REPORTS': return '安全绩效分析';
      case 'GUIDE': return '使用指南';
      case 'AI_IDENTIFY': return '昆虫 AI 智能识别';
      case 'COURSES': return '虫控专业课程';
      default: return '坤维智能';
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F5F7] font-sans text-[#1D1D1F] selection:bg-[#0071e3]/20">
      
      {/* Sidebar */}
      <aside 
        className={`bg-[#FAFAFA]/90 backdrop-blur-xl border-r border-[#E5E5E5] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] z-50
        ${sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'}`}
      >
        {/* Logo Area */}
        <div className={`h-16 flex items-center px-4 ${sidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="text-[#1D1D1F] shrink-0 transition-transform duration-300 hover:scale-105">
            <ConVisLogo className="w-8 h-8" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col overflow-hidden transition-opacity duration-300">
              <span className="font-bold text-[15px] tracking-tight leading-none">坤维智能</span>
              <span className="text-[11px] text-[#86868B] font-medium mt-1">总部指挥舱</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 px-3 py-4 space-y-6 overflow-y-auto custom-scrollbar">
          <div>
            {!sidebarCollapsed && <div className="px-3 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-2">核心概览</div>}
            <nav>
              <NavItem id="DASHBOARD" label="指挥舱" icon={<LayoutDashboard />} />
              <NavItem id="REGIONS" label="门店风控" icon={<Map />} />
              <NavItem id="VENDORS" label="服务商审计" icon={<Users />} />
            </nav>
          </div>
          
          <div>
            {!sidebarCollapsed && <div className="px-3 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-2">执行管理</div>}
            <nav>
              <NavItem id="DEVICES" label="IoT 设备" icon={<Box />} />
              <NavItem id="MEDICINES" label="药物管理" icon={<FlaskConical />} />
              <NavItem id="ALERTS" label="风险闭环" icon={<ShieldAlert />} />
              <NavItem id="REPORTS" label="数据分析" icon={<BarChart3 />} />
            </nav>
          </div>

          <div>
            {!sidebarCollapsed && <div className="px-3 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider mb-2">学习赋能</div>}
            <nav>
              <NavItem id="GUIDE" label="使用指南" icon={<BookOpen />} />
              <NavItem id="AI_IDENTIFY" label="昆虫AI识别" icon={<ScanLine />} />
              <NavItem id="COURSES" label="虫控课程" icon={<GraduationCap />} />
            </nav>
          </div>
        </div>

        {/* User & Collapse */}
        <div className="p-3 border-t border-[#E5E5E5] bg-[#FAFAFA]">
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center p-2 rounded-lg text-[#86868B] hover:bg-[#E8E8ED] hover:text-[#1D1D1F] transition-colors"
          >
            {sidebarCollapsed ? <ChevronRight size={20} /> : (
              <div className="flex items-center gap-2 text-xs font-medium">
                <ChevronLeft size={16} />
                <span>收起菜单</span>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Sticky Header - Frosted Glass */}
        <header className="h-16 flex items-center justify-between px-8 bg-[#F5F5F7]/80 backdrop-blur-md border-b border-[#E5E5E5]/50 sticky top-0 z-40 shrink-0">
          <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F]">
            {getHeaderTitle()}
          </h2>
          
          <div className="flex items-center gap-4">
             {/* AI Ask Anytime Button */}
             <button 
                onClick={() => setShowChat(true)}
                className="flex items-center gap-2 text-[#1D1D1F] bg-white border border-[#E5E5E5] hover:bg-[#F5F5F7] hover:border-[#D1D1D6] px-3 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm active:scale-95"
             >
               <MessageCircleQuestion size={16} className="text-[#0071e3]" />
               <span>AI 随时问</span>
             </button>

             {/* AI Brief Button */}
             <button 
                onClick={handleGenerateAI}
                className="flex items-center gap-2 text-white bg-[#0071e3] hover:bg-[#0077ED] px-3 py-1.5 rounded-full text-xs font-semibold transition-all shadow-md active:scale-95"
             >
               <Sparkles size={14} />
               <span>AI 风险决策简报</span>
             </button>

             {/* Search Bar */}
             <div className="relative group hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B] group-focus-within:text-[#0071e3] transition-colors" />
                <input 
                  type="text" 
                  placeholder="搜索门店、设备或服务商..." 
                  className="bg-white pl-9 pr-4 py-1.5 rounded-full text-sm border border-[#E5E5E5] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 focus:border-[#0071e3] w-64 transition-all placeholder:text-[#86868B]"
                />
             </div>
             
             <div className="h-5 w-px bg-[#D1D1D6]"></div>
             
             <button className="relative p-2 rounded-full hover:bg-white hover:shadow-sm transition-all text-[#515154]">
               <Bell size={20} />
               <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF3B30] rounded-full border-2 border-[#F5F5F7]"></span>
             </button>
             
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0071e3] to-[#42a1ff] text-white flex items-center justify-center text-xs font-bold shadow-md cursor-pointer hover:shadow-lg transition-shadow">
                总部
             </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto">
             {activeTab === 'DASHBOARD' && <HQDashboard />}
             {activeTab === 'REGIONS' && <RegionsView />}
             {activeTab === 'VENDORS' && <VendorsView />}
             {activeTab === 'DEVICES' && <DevicesView />}
             {activeTab === 'MEDICINES' && <MedicinesView />}
             {activeTab === 'ALERTS' && <AlertsView />}
             {activeTab === 'REPORTS' && <AnalyticsView />}
             {activeTab === 'GUIDE' && <UserGuideView />}
             {activeTab === 'AI_IDENTIFY' && <AIIdentifyView />}
             {activeTab === 'COURSES' && <CoursesView />}
          </div>
        </div>
      </main>

      {/* Panels */}
      <AIInsightPanel 
        isOpen={showAI} 
        isLoading={loadingAI} 
        content={aiContent} 
        onClose={() => setShowAI(false)}
        onGenerate={handleGenerateAI}
      />

      <AIChatPanel
        isOpen={showChat}
        onClose={() => setShowChat(false)}
      />
    </div>
  );
};

export default App;
