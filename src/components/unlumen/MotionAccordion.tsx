import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  tag?: string;
}

interface MotionAccordionProps {
  items: AccordionItem[];
  className?: string;
}

/**
 * Unlumen UI Motion Accordion
 * Ultra-smooth spring expand/collapse with editorial typography and monospace indexing.
 */
export const MotionAccordion: React.FC<MotionAccordionProps> = ({ items, className = '' }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`divide-y divide-[#151413]/10 border-y border-[#151413]/10 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="group transition-colors">
            <button
              onClick={() => toggle(item.id)}
              className="w-full py-6 flex items-center justify-between text-left gap-6 cursor-pointer focus:outline-none"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs tracking-widest text-[#BFA175]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#151413] group-hover:text-[#581825] transition-colors">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-xs text-[#7F7972] font-sans mt-0.5 tracking-wider">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                {item.tag && (
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#151413]/5 text-[10px] uppercase tracking-widest text-[#151413]/70 font-mono">
                    {item.tag}
                  </span>
                )}
                <div
                  className={`w-9 h-9 rounded-full border border-[#151413]/15 flex items-center justify-center transition-transform duration-300 ${
                    isOpen ? 'bg-[#151413] text-[#FBF9F5] rotate-180' : 'bg-transparent text-[#151413]'
                  }`}
                >
                  {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </div>
            </button>

            {/* Expandable Content */}
            <div
              className={`grid transition-all duration-500 ease-out overflow-hidden ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0 pb-0'
              }`}
            >
              <div className="overflow-hidden pl-12 pr-6">
                <p className="text-sm sm:text-base font-light text-[#151413]/80 leading-relaxed max-w-3xl">
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

