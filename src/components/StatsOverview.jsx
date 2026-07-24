import React from 'react';
import { Award, ShieldCheck, Zap, Layers, Activity } from 'lucide-react';

export default function StatsOverview({ results }) {
  if (!results || results.length === 0) return null;

  const validItems = results.filter(i => i.isValid);
  const total = validItems.length;

  const countCatHung = {
    daiCat: validItems.filter(i => i.chCode === 1).length,
    cat: validItems.filter(i => i.chCode === 2).length,
    binhHoa: validItems.filter(i => i.chCode === 3).length,
    hung: validItems.filter(i => i.chCode === 4).length,
  };

  const countMenh = {
    thuy: validItems.filter(i => i.menhCode === 1).length,
    tho: validItems.filter(i => i.menhCode === 2).length,
    moc: validItems.filter(i => i.menhCode === 3).length,
    kim: validItems.filter(i => i.menhCode === 4).length,
    hoa: validItems.filter(i => i.menhCode === 5).length,
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 max-w-7xl mx-auto">
      
      {/* Total */}
      <div className="glass-panel rounded-xl p-3.5 border border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Tổng Số Đã Phân Tích</p>
          <p className="text-xl font-bold text-slate-100 font-heading">{total} <span className="text-xs font-normal text-slate-400">sim</span></p>
        </div>
      </div>

      {/* Đại Cát */}
      <div className="glass-panel rounded-xl p-3.5 border border-emerald-900/40 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Quẻ Đại Cát</p>
          <p className="text-xl font-bold text-emerald-400 font-heading">{countCatHung.daiCat}</p>
        </div>
      </div>

      {/* Cát */}
      <div className="glass-panel rounded-xl p-3.5 border border-green-900/40 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-300 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Quẻ Cát</p>
          <p className="text-xl font-bold text-green-300 font-heading">{countCatHung.cat}</p>
        </div>
      </div>

      {/* Bình Hòa */}
      <div className="glass-panel rounded-xl p-3.5 border border-amber-900/40 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-300 flex items-center justify-center shrink-0">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Bình Hòa</p>
          <p className="text-xl font-bold text-amber-300 font-heading">{countCatHung.binhHoa}</p>
        </div>
      </div>

      {/* Hung */}
      <div className="glass-panel rounded-xl p-3.5 border border-rose-900/40 flex items-center gap-3 col-span-2 sm:col-span-4 lg:col-span-1">
        <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Quẻ Hung (Yếu)</p>
          <p className="text-xl font-bold text-rose-400 font-heading">{countCatHung.hung}</p>
        </div>
      </div>

    </div>
  );
}
