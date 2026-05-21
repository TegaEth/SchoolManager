import React from 'react';
import { BookOpen, Users, GraduationCap, Settings, HelpCircle, Plus, X } from 'lucide-react';

interface SidebarProps {
  activeTab: 'classes' | 'courses' | 'students';
  setActiveTab: (tab: 'classes' | 'courses' | 'students') => void;
  isOpen: boolean;
  onClose: () => void;
  onAddNew: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  onClose,
  onAddNew
}) => {
  const navItems = [
    { id: 'classes' as const, label: 'Classes', icon: GraduationCap },
    { id: 'courses' as const, label: 'Courses', icon: BookOpen },
    { id: 'students' as const, label: 'Students', icon: Users },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white px-6 py-8 border-r border-slate-100 justify-between">
      {/* Brand Header */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white shadow-sm">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">EduManager</h1>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-1">Academic Studio</p>
          </div>
          
          {/* Close button for mobile */}
          <button 
            onClick={onClose}
            className="ml-auto md:hidden p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="space-y-1.5 mt-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-black text-white shadow-md shadow-slate-900/10'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer buttons & Action */}
      <div className="space-y-6">
        <button
          onClick={() => {
            onAddNew();
            onClose();
          }}
          className="w-full flex items-center justify-center gap-2 bg-black hover:bg-slate-800 text-white font-semibold text-sm px-4 py-4 rounded-xl shadow-md active:scale-[0.98] transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          Add New Record
        </button>

        <div className="border-t border-slate-100 pt-6 space-y-4">
          <button className="w-full flex items-center gap-3 px-4 text-sm font-medium text-slate-400 hover:text-slate-800 transition">
            <Settings className="w-5 h-5 text-slate-300" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 text-sm font-medium text-slate-400 hover:text-slate-800 transition">
            <HelpCircle className="w-5 h-5 text-slate-300" />
            Help Center
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden md:flex md:w-68 flex-col flex-shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Slide Over) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop overlay */}
          <div 
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
          />
          {/* Drawer drawer content */}
          <div className="relative flex flex-col w-72 max-w-[80vw] h-full animate-slide-in shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
