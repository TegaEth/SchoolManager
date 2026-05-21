import React, { useState } from 'react';
import { Bell, Search, Menu, Plus } from 'lucide-react';

interface HeaderProps {
  activeTab: 'classes' | 'courses' | 'students';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onMenuToggle: () => void;
  onAddNew: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  searchQuery,
  setSearchQuery,
  onMenuToggle,
  onAddNew
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const getHeaderDetails = () => {
    switch (activeTab) {
      case 'classes':
        return {
          title: 'Manage Classes',
          placeholder: 'Search...',
          isBreadcrumb: false
        };
      case 'courses':
        return {
          title: 'ADMIN › COURSES',
          placeholder: 'Search system...',
          isBreadcrumb: true
        };
      case 'students':
        return {
          title: 'Students Directory',
          placeholder: 'Search anything...',
          isBreadcrumb: false
        };
    }
  };

  const details = getHeaderDetails();

  const mockNotifications = [
    { id: 1, text: 'Arjun Sharma enrolled in 3 new courses.', time: '5m ago' },
    { id: 2, text: 'Mrs. Sarah Jenkins updated Class Schedule.', time: '2h ago' },
    { id: 3, text: 'Enrollment capacity reached for Junior High 2.', time: '5h ago' }
  ];

  return (
    <header className="bg-white border-b border-slate-100 px-6 md:px-8 py-5 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        {/* Mobile Hamburger Toggler */}
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Title / Breadcrumb */}
        <div>
          {details.isBreadcrumb ? (
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
              {details.title}
            </span>
          ) : (
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-950 leading-tight">
              {details.title}
            </h2>
          )}
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="hidden lg:flex items-center w-full max-w-md mx-6 relative">
        <div className="absolute left-4 text-slate-400 pointer-events-none">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={details.placeholder}
          className="w-full bg-[#F1F5F9] text-slate-800 placeholder-slate-400 text-sm font-medium pl-11 pr-4 py-2.5 rounded-full border border-transparent focus:bg-white focus:border-slate-200 focus:outline-none transition-all duration-200"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Search button for medium screens */}
        <div className="lg:hidden relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-36 sm:w-48 bg-[#F1F5F9] text-slate-800 text-xs pl-8 pr-3 py-2 rounded-full focus:w-44 sm:focus:w-56 focus:bg-white focus:outline-none transition-all duration-200"
          />
          <div className="absolute left-2.5 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition relative"
          >
            <Bell className="w-5.5 h-5.5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 py-3 z-50 animate-scale-up">
              <div className="flex items-center justify-between px-4 pb-2 border-b border-slate-50">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Notifications</span>
                <span className="text-[10px] text-blue-500 font-semibold cursor-pointer">Mark all read</span>
              </div>
              <div className="divide-y divide-slate-50 max-h-60 overflow-y-auto">
                {mockNotifications.map((n) => (
                  <div key={n.id} className="p-4 hover:bg-slate-50/50 cursor-pointer transition">
                    <p className="text-xs text-slate-600 font-medium leading-relaxed">{n.text}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Profile/Button Area */}
        <div className="flex items-center gap-3">
          {activeTab === 'classes' && (
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-slate-100">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">Alex Rivera</p>
                <p className="text-[9px] font-semibold text-amber-600 uppercase tracking-widest mt-1">Administrator</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border border-slate-100"
              />
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-100">
              <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-extrabold text-sm border border-slate-100">
                AR
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <button
              onClick={onAddNew}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-md shadow-blue-600/15 active:scale-[0.98] transition-all duration-150"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
