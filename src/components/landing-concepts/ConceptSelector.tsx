import React, { useState } from 'react';
import { Eye, Sparkles, Compass, Clock, Droplets, Layers, ChevronDown, ChevronUp } from 'lucide-react';

export type LandingConceptType = 'morpho' | 'timelapse' | 'runway' | 'caustics' | 'deconstructor';

interface ConceptSelectorProps {
  currentConcept: LandingConceptType;
  onChangeConcept: (concept: LandingConceptType) => void;
}

const CONCEPTS: Array<{
  id: LandingConceptType;
  number: string;
  name: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'morpho',
    number: '01',
    name: 'Morpho 3D Scroll',
    tag: '4-Act Camera Spline & Rail',
    icon: Compass,
  },
  {
    id: 'timelapse',
    number: '02',
    name: 'Time-Lapse Bloom',
    tag: 'Living Bloom Lifecycle',
    icon: Clock,
  },
  {
    id: 'runway',
    number: '03',
    name: 'Couture Runway',
    tag: 'Spatial Obsidian Pedestals',
    icon: Sparkles,
  },
  {
    id: 'caustics',
    number: '04',
    name: 'Mineral Caustics',
    tag: 'Interactive Water Portal',
    icon: Droplets,
  },
  {
    id: 'deconstructor',
    number: '05',
    name: 'Stem Deconstructor',
    tag: 'Zero-Gravity Exploded View',
    icon: Layers,
  },
];

export const ConceptSelector: React.FC<ConceptSelectorProps> = ({
  currentConcept,
  onChangeConcept,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      aria-label="Design Concept Switcher"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[95vw] pointer-events-auto select-none"
    >
      <div className="p-1 sm:p-1.5 rounded-full bg-[#0B0D12]/90 backdrop-blur-2xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex items-center gap-1 font-mono text-xs">
        
        {/* Toggle / Minimize Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white/70 hover:text-white border border-white/10 text-[10px] uppercase tracking-widest transition-all"
          title="Toggle switcher view"
        >
          <Eye className="w-3.5 h-3.5 text-[#C5A880]" />
          <span className="hidden sm:inline">Concept:</span>
          <span className="text-[#C5A880] font-bold">
            {CONCEPTS.find((c) => c.id === currentConcept)?.number}
          </span>
          {isCollapsed ? <ChevronUp className="w-3 h-3 ml-0.5" /> : <ChevronDown className="w-3 h-3 ml-0.5" />}
        </button>

        {/* Expanded Concept Buttons */}
        {!isCollapsed && (
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
            {CONCEPTS.map((c) => {
              const isSelected = currentConcept === c.id;
              const Icon = c.icon;

              return (
                <button
                  key={c.id}
                  onClick={() => onChangeConcept(c.id)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full transition-all duration-300 whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#C5A880] text-[#080A0D] font-bold shadow-lg scale-102'
                      : 'text-white/70 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  <Icon className={`w-3 h-3 ${isSelected ? 'text-[#080A0D]' : 'text-[#C5A880]'}`} />
                  <span className={`text-[10px] ${isSelected ? 'text-[#080A0D]' : 'text-[#C5A880]'}`}>
                    {c.number}
                  </span>
                  <span className="font-serif text-xs font-medium hidden sm:inline">
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

      </div>
    </aside>
  );
};