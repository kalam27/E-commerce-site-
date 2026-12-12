import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toastMessage } = useStore();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 bg-[#070B12] border border-[#38BDF8]/30 text-white py-3.5 px-5 rounded-[10px] shadow-[0_16px_40px_rgba(7,11,18,0.32)] text-[0.92rem] font-semibold flex items-center gap-2.5 transition-all duration-200 ${
        toastMessage
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
