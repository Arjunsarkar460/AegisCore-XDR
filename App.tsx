
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Search, 
  Activity, 
  BarChart3, 
  Network, 
  Settings, 
  LayoutDashboard, 
  AlertTriangle,
  FileCode,
  CheckCircle2,
  Lock,
  Zap,
  Cpu,
  Globe
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import AnalysisModule from './components/AnalysisModule';
import LiveMonitor from './components/LiveMonitor';
import NetworkMonitor from './components/NetworkMonitor';
import SettingsView from './components/SettingsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'scan' | 'live' | 'network' | 'settings'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scan', label: 'File Analysis', icon: Search },
    { id: 'live', label: 'Real-time Guard', icon: Activity },
    { id: 'network', label: 'Network SOC', icon: Network },
    { id: 'settings', label: 'Security Config', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-inter">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 border-r border-slate-800 transition-all duration-300 flex flex-col z-20`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg shadow-lg shadow-emerald-500/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          {isSidebarOpen && <span className="font-bold text-lg tracking-tight text-white">AEGIS<span className="text-emerald-500">SENTINEL</span></span>}
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-inner' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className={`bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50 ${!isSidebarOpen && 'hidden'}`}>
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-semibold text-slate-300">SYSTEM STATUS</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">AI Engine</span>
                <span className="text-emerald-400">READY</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-500">Service</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 border-b border-slate-800/50 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold capitalize text-white">{activeTab.replace('-', ' ')}</h2>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-medium animate-pulse">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              LIVE PROTECTION ACTIVE
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="text-right hidden md:block">
                <p className="text-sm font-semibold text-white">SOC Analyst #42</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Enterprise Access</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-0.5 shadow-lg shadow-emerald-500/10">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <span className="font-bold text-emerald-400">S4</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'scan' && <AnalysisModule />}
          {activeTab === 'live' && <LiveMonitor />}
          {activeTab === 'network' && <NetworkMonitor />}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
};

export default App;
