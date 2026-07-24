import React, { useEffect } from 'react';
import { X, Sparkles, BookOpen, Lightbulb, ShieldAlert, CheckCircle2, Compass } from 'lucide-react';
import { getQueDetail } from '../utils/queDetails';

export default function HexagramModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const detail = getQueDetail(item.tq, item.hq);

  // Lật ngược danh sách hào để hiển thị từ Hào 6 (trên cùng) xuống Hào 1 (dưới cùng)
  const displayLines = [...detail.lines].reverse();

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-amber-300 tracking-wide">
                  Quẻ {item.queText}
                </h3>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-slate-800 border border-slate-700 text-slate-400">
                  Quẻ số {detail.idx}/64
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Sim SĐT: <span className="font-mono text-amber-200 font-bold">{item.displayFormatted}</span> • Mệnh <span className="font-semibold text-white">{item.menhText}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">

          {/* Badges & Status summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] uppercase tracking-wider text-slate-400">Mệnh Sim</span>
              <span 
                className="mt-1 px-3 py-0.5 rounded-md font-bold text-xs shadow-sm"
                style={{ backgroundColor: item.menhInfo.cssBg, color: item.menhInfo.cssFg }}
              >
                {item.menhText}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] uppercase tracking-wider text-slate-400">Cát - Hung Quẻ</span>
              <span 
                className="mt-1 px-3 py-0.5 rounded-md font-bold text-xs shadow-sm"
                style={{ backgroundColor: item.chInfo.cssBg, color: item.chInfo.cssFg }}
              >
                {item.chText}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] uppercase tracking-wider text-slate-400">Năng Lượng Quẻ</span>
              <span 
                className="mt-1 px-3 py-0.5 rounded-md font-bold text-xs shadow-sm"
                style={{ backgroundColor: item.nlInfo.cssBg, color: item.nlInfo.cssFg }}
              >
                {item.nlText}
              </span>
            </div>
          </div>

          {/* Hexagram Visual Lines & Quái Structure */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Visual Hào Lines */}
            <div className="md:col-span-5 flex flex-col items-center justify-center space-y-2 py-2 border-b md:border-b-0 md:border-r border-slate-800 pr-0 md:pr-4">
              <span className="text-xs font-semibold text-slate-400 mb-1">
                Tượng Hình 6 Hào Kinh Dịch
              </span>

              <div className="w-full max-w-[200px] space-y-2.5">
                {displayLines.map((line) => (
                  <div key={line.number} className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400 w-12 text-right shrink-0">
                      Hào {line.number}
                    </span>
                    <div className="flex-1 h-5 flex items-center justify-between">
                      {line.type === 1 ? (
                        // Hào Dương: vạch liền
                        <div className="w-full h-3.5 rounded-sm bg-gradient-to-r from-amber-500 to-amber-400 shadow-md shadow-amber-500/20 border border-amber-300/40" />
                      ) : (
                        // Hào Âm: vạch đứt
                        <div className="w-full h-3.5 flex justify-between">
                          <div className="w-[44%] h-full rounded-sm bg-gradient-to-r from-indigo-500 to-sky-400 shadow-md border border-indigo-300/40" />
                          <div className="w-[44%] h-full rounded-sm bg-gradient-to-r from-sky-400 to-indigo-500 shadow-md border border-indigo-300/40" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-[11px] text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-2 rounded-xs bg-amber-400 inline-block" /> Hào Dương (——)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-2 rounded-xs bg-indigo-400 inline-block" /> Hào Âm (- -)
                </span>
              </div>
            </div>

            {/* Quái details */}
            <div className="md:col-span-7 space-y-3">
              {/* Thượng Quái */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                    Thượng Quái (Quái Trên)
                  </span>
                  <div className="text-base font-bold text-slate-100 flex items-center gap-2 mt-0.5">
                    <span>{detail.thuongQuai.quai}</span>
                    <span className="text-sm font-normal text-slate-400">({detail.thuongQuai.tuong} - {detail.thuongQuai.name})</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-amber-300">{detail.thuongQuai.symbol}</span>
                  <span className="text-xs block text-slate-400">Hành {detail.thuongQuai.hanh}</span>
                </div>
              </div>

              {/* Hạ Quái */}
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider block">
                    Hạ Quái (Quái Dưới)
                  </span>
                  <div className="text-base font-bold text-slate-100 flex items-center gap-2 mt-0.5">
                    <span>{detail.haQuai.quai}</span>
                    <span className="text-sm font-normal text-slate-400">({detail.haQuai.tuong} - {detail.haQuai.name})</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-amber-300">{detail.haQuai.symbol}</span>
                  <span className="text-xs block text-slate-400">Hành {detail.haQuai.hanh}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Ý nghĩa Tượng Quẻ */}
          <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Ý Nghĩa Tượng Quẻ Kinh Dịch</span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {detail.yNghia}
            </p>
          </div>

          {/* Lời khuyên Phong Thủy Sim */}
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>Ứng Dụng & Lời Khuyên Phong Thủy Sim</span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {detail.loiKhuyen}
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            Đóng lại
          </button>
        </div>

      </div>
    </div>
  );
}
