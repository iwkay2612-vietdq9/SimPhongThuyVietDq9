import React from 'react';
import { Download, FileSpreadsheet, Sparkles, RefreshCw, Compass } from 'lucide-react';

export default function Header({ onDownloadTemplate, onExportExcel, hasResults, onReset }) {
  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/20 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 text-slate-950 font-bold shadow-lg shadow-amber-500/20 ring-2 ring-amber-400/30">
            <Compass className="w-6 h-6 animate-spin-slow text-slate-950" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent tracking-tight">
              Phần Mềm Phong Thủy Sim
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
              <span>Phân Tích Hàng Loạt</span>
              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
              <span className="text-amber-400/90">Kinh Dịch & Ngũ Hành</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Nút Tải File Mẫu */}
          <button
            onClick={onDownloadTemplate}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-slate-800/80 hover:bg-slate-700/90 text-amber-300 border border-amber-500/30 shadow-md hover:border-amber-400/60 transition-all duration-200 active:scale-95"
            title="Tải file mẫu Excel (.xlsx) chứa các SĐT mẫu"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Tải File Mẫu</span>
          </button>

          {/* Nút Xuất File Kết Quả */}
          {hasResults && (
            <>
              <button
                onClick={onExportExcel}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-lg shadow-emerald-600/20 border border-emerald-400/30 transition-all duration-200 active:scale-95 animate-pulse"
                title="Xuất kết quả phân tích thành file Excel chuẩn màu sắc"
              >
                <FileSpreadsheet className="w-4 h-4 text-white" />
                <span>Xuất File Kết Quả (.xlsx)</span>
              </button>

              <button
                onClick={onReset}
                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
                title="Làm mới / Nhập dữ liệu mới"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
