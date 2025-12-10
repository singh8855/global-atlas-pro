import React, { useState } from 'react';
import { LayoutDashboard, Globe, Watch, Menu, X, Settings } from 'lucide-react';
import { ViewState } from './types';
import CountryExplorer from './components/CountryExplorer';
import Stopwatch from './components/Stopwatch';
import AdUnit from './components/AdUnit';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.COUNTRIES);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const NavItem: React.FC<{ target: ViewState; icon: React.ReactNode; label: string }> = ({ target, icon, label }) => (
    <button
      onClick={() => {
        setView(target);
        setSidebarOpen(false); // Close on mobile after click
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        view === target 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`}
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-gray-900 border-b border-gray-800 z-50 px-4 py-3 flex items-center justify-between">
        <div className="font-bold text-xl text-white tracking-tight">Global<span className="text-blue-500">Atlas</span></div>
        <button onClick={toggleSidebar} className="text-gray-300">
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col p-4">
          <div className="hidden lg:flex items-center gap-2 px-4 py-6 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Globe className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Global<span className="text-blue-500">Atlas</span></span>
          </div>

          <nav className="space-y-2 flex-1 pt-14 lg:pt-0">
            <NavItem target={ViewState.COUNTRIES} icon={<Globe className="w-5 h-5" />} label="Country Explorer" />
            <NavItem target={ViewState.STOPWATCH} icon={<Watch className="w-5 h-5" />} label="Time Center" />
            {/* Placeholder for future features */}
            <div className="pt-4 mt-4 border-t border-gray-800">
               <div className="px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Coming Soon</div>
               <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 cursor-not-allowed">
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Currency Converter</span>
               </button>
            </div>
          </nav>

          <div className="mt-auto space-y-4">
            <AdUnit size="square" className="w-full bg-gray-800/50 border-gray-700/50" />
            <div className="text-center text-xs text-gray-600 pb-4">
              v1.0.0 &copy; 2024 GlobalAtlas
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative w-full h-full pt-14 lg:pt-0">
        
        {/* Top Ad Banner (Desktop) */}
        <div className="hidden md:block w-full bg-gray-900 border-b border-gray-800 p-2">
           <div className="container mx-auto max-w-4xl">
              <AdUnit size="banner" className="h-20 bg-gray-800/50" />
           </div>
        </div>

        <div className="flex-1 overflow-hidden relative">
           {view === ViewState.COUNTRIES && <CountryExplorer />}
           {view === ViewState.STOPWATCH && <Stopwatch />}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;