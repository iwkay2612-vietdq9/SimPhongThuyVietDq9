import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import StatsOverview from './components/StatsOverview';
import ResultTable from './components/ResultTable';
import { phanTichSim } from './utils/phongThuy';
import { downloadSampleExcel, exportResultExcel, SAMPLE_PHONES } from './utils/excelHandler';
import { Sparkles, FileText, CheckCircle, ShieldAlert, Heart } from 'lucide-react';

export default function App() {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Phân tích danh sách số điện thoại
  const handleAnalyzePhones = (phones) => {
    setIsLoading(true);
    setTimeout(() => {
      const analyzed = phones.map(p => phanTichSim(p));
      setResults(analyzed);
      setIsLoading(false);
    }, 150);
  };

  // Tải file mẫu Excel
  const handleDownloadTemplate = () => {
    downloadSampleExcel();
  };

  // Xuất file Excel kết quả
  const handleExportExcel = () => {
    if (results.length === 0) return;
    exportResultExcel(results, "PhongThuy_KetQua.xlsx");
  };

  // Tự động phân tích dữ liệu mẫu lần đầu khởi chạy app
  useEffect(() => {
    handleAnalyzePhones(SAMPLE_PHONES);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      
      {/* Sticky Header */}
      <Header
        onDownloadTemplate={handleDownloadTemplate}
        onExportExcel={handleExportExcel}
        hasResults={results.length > 0}
        onReset={() => setResults([])}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Banner Intro / File Upload Section */}
        <section className="space-y-6">
          <FileUpload
            onAnalyzePhones={handleAnalyzePhones}
            isLoading={isLoading}
          />
        </section>

        {/* Loading Spinner */}
        {isLoading && (
          <div className="py-12 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-4 border-amber-500/20 border-t-amber-400 rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-amber-300">Đang phân tích số điện thoại theo Kinh Dịch & Ngũ Hành...</p>
          </div>
        )}

        {/* Statistics & Results Section */}
        {!isLoading && results.length > 0 && (
          <section className="space-y-6 animate-fade-in">
            {/* Stats Overview */}
            <StatsOverview results={results} />

            {/* Results Table */}
            <ResultTable
              results={results}
              onExportExcel={handleExportExcel}
            />
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 space-y-2">
          <p className="flex items-center justify-center gap-1.5 font-medium">
            <span>Phần Mềm Tra Cứu Sim Phong Thủy - Kinh Dịch & Ngũ Hành Âm Dương</span>
          </p>
          <p className="text-slate-600">
            Hỗ trợ import file Excel mẫu, phân tích tốc độ cao & xuất file kết quả chuẩn định dạng báo cáo.
          </p>
        </div>
      </footer>

    </div>
  );
}
