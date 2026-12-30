import React from 'react';

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children: React.ReactNode;
}

export const ShimmerButton: React.FC<ShimmerButtonProps> = ({
  shimmerColor = '#BFA175',
  shimmerSize = '0.1em',
  shimmerDuration = '2.5s',
  borderRadius = '9999px',
  background = 'rgba(21, 20, 19, 1)',
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      style={
        {
          '--spread': '90deg',
          '--shimmer-color': shimmerColor,
          '--radius': borderRadius,
          '--speed': shimmerDuration,
          '--cut': shimmerSize,
          '--bg': background,
        } as React.CSSProperties
      }
      className={`group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-white/10 px-7 py-3.5 text-white [background:var(--bg)] [border-radius:var(--radius)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md ${className}`}
      {...props}
    >
      {/* Spark container */}
      <div className="-z-30 blur-[2px] absolute inset-0 overflow-visible [container-type:size]">
        {/* Spark */}
        <div className="absolute inset-0 h-[100cqh] animate-shimmer [aspect-ratio:1] [border-radius:0] [mask:none]">
          <div className="absolute inset-[-100%] w-auto rotate-0 animate-[spin_3s_linear_infinite] [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
        </div>
      </div>

      {/* Backdrop */}
      <div className="absolute inset-[1px] -z-20 rounded-[inherit] bg-[#151413] transition-colors group-hover:bg-[#22201E]" />

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] font-medium text-[#FBF9F5]">
        {children}
      </span>
    </button>
  );
};

