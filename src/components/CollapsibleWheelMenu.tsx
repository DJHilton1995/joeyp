import React, { useState, useEffect } from 'react';
import { Shield, Lock, Terminal, Crosshair, BrainCircuit, Activity, Eye, Settings, MessageSquare, Menu, Sparkles } from 'lucide-react';

interface CollapsibleWheelMenuProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function CollapsibleWheelMenu({ activeTab, setActiveTab }: CollapsibleWheelMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Close the menu when a slice is clicked
  const handleSliceClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  const tabs = [
    { id: 'chat', label: 'Chat', icon: MessageSquare, angle: -90 },
    { id: 'code', label: 'Canvas', icon: Terminal, angle: -38 },
    { id: 'vault', label: 'Vault', icon: Lock, angle: 13 },
    { id: 'sentinel', label: 'Sentinel', icon: Shield, angle: 64 },
    { id: 'synthesis', label: 'Synthesis', icon: Sparkles, angle: 115 },
    { id: 'growth', label: 'Growth', icon: Activity, angle: 166 },
    { id: 'settings', label: 'Settings', icon: Settings, angle: 217 },
  ];

  return (
    <div className="relative z-50 flex items-center justify-center">
      {/* The Python's Eye Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-20 w-14 h-14 bg-gradient-to-br from-yellow-500 to-green-600 border-2 border-green-800 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden group shadow-lg shadow-green-500/20"
      >
        <div className={`absolute inset-0 bg-yellow-400/20 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`transition-all duration-700 ease-in-out transform shadow-[0_0_15px_rgba(0,0,0,0.8)] relative flex items-center justify-center ${
            isOpen 
            ? 'scale-100 bg-black w-10 h-10 rounded-full' 
            : 'scale-x-[0.15] w-8 h-12 bg-black rounded-full group-hover:scale-x-[0.3]'
        }`}>
           <div className={`absolute transition-all duration-500 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
             <Menu className="w-5 h-5 text-[#00ffff]" />
           </div>
        </div>
      </button>

      {/* The Slices */}
      <div 
        className={`absolute inset-0 pointer-events-none flex items-center justify-center transition-all duration-700 ease-out`}
      >
        {tabs.map((tab, idx) => {
          const radius = isOpen ? 100 : 0; // Distance from center
          // Convert angle to radians
          const rad = (tab.angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          return (
            <div
              key={tab.id}
              className={`absolute transition-all duration-500 will-change-transform flex flex-col items-center justify-center ${
                isOpen ? 'opacity-100 delay-[number] pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${isOpen ? 1 : 0.5})`,
                transitionDelay: isOpen ? `${idx * 40}ms` : '0ms'
              }}
            >
              <button
                onClick={() => handleSliceClick(tab.id)}
                className={`relative group w-12 h-12 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#00ffff]/20 border-[#00ffff] shadow-[0_0_15px_rgba(0,255,255,0.4)]'
                    : 'bg-stone-900 border-stone-700 hover:border-[#00ffff]/50 hover:bg-stone-800'
                }`}
                title={tab.label}
              >
                 <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-[#00ffff]' : 'text-slate-400 group-hover:text-slate-200'}`} />
                 <span className={`absolute -bottom-6 text-[9px] font-mono whitespace-nowrap bg-black px-1.5 rounded text-slate-300 transition-opacity ${isOpen ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'}`}>
                   {tab.label}
                 </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
