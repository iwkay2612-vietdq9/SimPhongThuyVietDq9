import React, { useState, useRef } from 'react';
import { Upload, FileUp, Sparkles, FileSpreadsheet, ListPlus, AlertCircle } from 'lucide-react';
import { parseUploadedFile, SAMPLE_PHONES } from '../utils/excelHandler';

export default function FileUpload({ onAnalyzePhones, isLoading }) {
  const [dragActive, setDragActive] = useState(false);
  const [manualText, setManualText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  // Handle Drag & Drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = async (file) => {
    if (!file) return;
    setErrorMsg('');
    try {
      const phones = await parseUploadedFile(file);
      onAnalyzePhones(phones);
    } catch (err) {
      setErrorMsg(err.message || 'Lỗi khi đọc file Excel!');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Nạp dữ liệu mẫu
  const handleLoadSample = () => {
    setErrorMsg('');
    onAnalyzePhones(SAMPLE_PHONES);
  };

  // Phân tích từ Text Input
  const handleManualSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const lines = manualText
      .split(/[\n,;\s]+/)
      .map(s => s.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      setErrorMsg('Vui lòng nhập ít nhất 1 số điện thoại!');
      return;
    }
    onAnalyzePhones(lines);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Cards container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Box 1: Up file Excel */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative cursor-pointer group rounded-2xl p-6 transition-all duration-300 flex flex-col items-center justify-center text-center border-2 border-dashed ${
            dragActive
              ? 'border-amber-400 bg-amber-500/10 scale-[1.01]'
              : 'border-slate-700/80 hover:border-amber-500/50 bg-slate-900/60 hover:bg-slate-900/90'
          } glass-card shadow-xl`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx, .xls, .csv"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 group-hover:bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-inner">
            <FileSpreadsheet className="w-7 h-7" />
          </div>

          <h3 className="text-lg font-bold text-slate-100 mb-1">
            Tải Lên File Excel (.xlsx, .xls)
          </h3>
          <p className="text-xs text-slate-400 mb-4 max-w-xs leading-relaxed">
            Kéo thả file Excel chứa danh sách số điện thoại hoặc click vào đây để chọn file từ máy tính.
          </p>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-slate-950 shadow-md group-hover:bg-amber-400 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              Chọn File Excel
            </span>
            
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleLoadSample();
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Thử Mẫu Số
            </button>
          </div>
        </div>

        {/* Box 2: Nhập số trực tiếp */}
        <div className="rounded-2xl p-6 bg-slate-900/60 border border-slate-800 glass-card flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center gap-2 mb-2 text-slate-200">
              <ListPlus className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold">Hoặc Nhập Trực Tiếp SĐT</h3>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Dán nhiều số điện thoại (mỗi số 1 dòng hoặc cách nhau bởi dấu phẩy, dấu cách).
            </p>

            <textarea
              rows={4}
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Ví dụ:&#10;0975249677&#10;0976558741&#10;0982534527"
              className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-slate-950/80 border border-slate-700/80 text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors resize-none"
            />
          </div>

          <div className="mt-3 flex justify-end">
            <button
              onClick={handleManualSubmit}
              disabled={isLoading || !manualText.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Phân Tích Ngay</span>
            </button>
          </div>
        </div>

      </div>

      {/* Notice / Error Message */}
      {errorMsg && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs sm:text-sm animate-fade-in">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
