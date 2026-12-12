export function HarobaLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconSize = size === 'sm' ? 'w-10 h-10' : 'w-11 h-11';
  const wordmarkSize = size === 'sm' ? 'text-[1.32rem]' : 'text-[1.5rem]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group">
      <span
        className={`${iconSize} rounded-[10px] bg-white border border-white/25 shadow-[0_3px_12px_rgba(14,165,233,0.28)] overflow-hidden inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
      >
        <img
          src="/assets/aistudio/Haroba_H_B_Tech_Logo_669f448f.png"
          alt="HAROBA HB Logo"
          className="w-full h-full object-contain scale-[1.18]"
        />
      </span>

      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display ${wordmarkSize} font-extrabold tracking-[0.08em] text-white uppercase`}
        >
          HAR<span className="text-[#38BDF8]">OBA</span>
        </span>
        <span className="text-[0.6rem] font-semibold tracking-[0.22em] text-[#94A3B8] uppercase mt-[2px]">
          Flagship Store
        </span>
      </span>
    </span>
  );
}
