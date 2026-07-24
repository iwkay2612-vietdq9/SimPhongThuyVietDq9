import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, FileSpreadsheet, Filter, Info } from 'lucide-react';
import HexagramModal from './HexagramModal';

const PAGE_SIZE = 50; // Tối đa 50 số 1 trang theo đúng yêu cầu bài toán

export default function ResultTable({ results, onExportExcel }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMenh, setFilterMenh] = useState('ALL');
  const [filterCatHung, setFilterCatHung] = useState('ALL');
  const [selectedQueItem, setSelectedQueItem] = useState(null);

  // Lọc dữ liệu theo tìm kiếm & bộ lọc
  const filteredResults = useMemo(() => {
    return results.filter(item => {
      if (!item.isValid) return false;

      // Tìm theo SĐT hoặc tên quẻ
      if (searchTerm.trim()) {
        const term = searchTerm.trim().toLowerCase();
        const matchesSdt = item.displayFormatted.toLowerCase().includes(term) || item.sc.includes(term);
        const matchesQue = item.queText.toLowerCase().includes(term);
        if (!matchesSdt && !matchesQue) return false;
      }

      // Lọc Mệnh
      if (filterMenh !== 'ALL' && String(item.menhCode) !== filterMenh) {
        return false;
      }

      // Lọc Cát Hung
      if (filterCatHung !== 'ALL' && String(item.chCode) !== filterCatHung) {
        return false;
      }

      return true;
    });
  }, [results, searchTerm, filterMenh, filterCatHung]);

  // Phân trang: tối đa 50 số 1 trang
  const totalItems = filteredResults.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  // Reset về trang 1 khi đổi bộ lọc
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterMenh, filterCatHung]);

  // Danh sách phần tử của trang hiện tại
  const currentPageItems = useMemo(() => {
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    return filteredResults.slice(startIdx, startIdx + PAGE_SIZE);
  }, [filteredResults, currentPage]);

  if (!results || results.length === 0) return null;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-4">
      
      {/* Top Toolbar: Search, Filters & Export Button */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo số điện thoại hoặc tên quẻ..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Lọc Mệnh */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={filterMenh}
              onChange={(e) => setFilterMenh(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-amber-300 font-medium focus:outline-none focus:border-amber-400"
            >
              <option value="ALL">Tất cả Mệnh</option>
              <option value="1">Mệnh Thủy</option>
              <option value="2">Mệnh Thổ</option>
              <option value="3">Mệnh Mộc</option>
              <option value="4">Mệnh Kim</option>
              <option value="5">Mệnh Hỏa</option>
            </select>
          </div>

          {/* Lọc Cát Hung */}
          <select
            value={filterCatHung}
            onChange={(e) => setFilterCatHung(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-amber-300 font-medium focus:outline-none focus:border-amber-400"
          >
            <option value="ALL">Tất cả Cát/Hung</option>
            <option value="1">Đại Cát</option>
            <option value="2">Cát</option>
            <option value="3">Bình Hòa</option>
            <option value="4">Hung (Yếu)</option>
          </select>

          {/* Nút Xuất Excel */}
          <button
            onClick={onExportExcel}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Xuất Excel</span>
          </button>
        </div>

      </div>

      {/* Main Table replicating user screenshot 100% */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            
            {/* Header: Dark Green background #006400, Yellow text #FFFF00 */}
            <thead>
              <tr className="bg-[#006400] text-[#FFFF00] font-bold text-center border-b-2 border-[#005000]">
                <th className="px-4 py-3.5 border-r border-[#005000] min-w-[200px] leading-snug">
                  DL SAU KHI TÁC<br />ĐÚNG ĐỊNH DẠNG
                </th>
                <th className="px-4 py-3.5 border-r border-[#005000] min-w-[110px] leading-snug">
                  MỆNH<br />SIM
                </th>
                <th className="px-4 py-3.5 border-r border-[#005000] min-w-[260px] leading-snug">
                  TÊN QUẺ<br />
                  <span className="text-[10px] text-amber-200 font-normal tracking-normal">(Nhấn để xem chi tiết)</span>
                </th>
                <th className="px-4 py-3.5 border-r border-[#005000] min-w-[140px] leading-snug">
                  CÁT -<br />HUNG QUẺ
                </th>
                <th className="px-4 py-3.5 min-w-[110px] leading-snug">
                  NĂNG<br />LƯỢNG
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {currentPageItems.length > 0 ? (
                currentPageItems.map((item, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-emerald-950/40 hover:brightness-105 transition-all text-center font-bold"
                  >
                    {/* Col 1: SĐT format as string, light yellow bg #FFFFDC */}
                    <td className="px-4 py-2.5 bg-[#FFFFDC] text-slate-900 border-r border-[#008000] font-mono text-base tracking-wide">
                      {item.displayFormatted}
                    </td>

                    {/* Col 2: Mệnh Sim */}
                    <td
                      className="px-4 py-2.5 border-r border-[#008000] text-sm"
                      style={{
                        backgroundColor: item.menhInfo.cssBg,
                        color: item.menhInfo.cssFg
                      }}
                    >
                      {item.menhText}
                    </td>

                    {/* Col 3: Tên Quẻ, light yellow bg #FFFFDC - Clickable to view details */}
                    <td className="px-3 py-2 bg-[#FFFFDC] text-slate-900 border-r border-[#008000] text-sm font-medium">
                      <button
                        onClick={() => setSelectedQueItem(item)}
                        className="group inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-amber-200/90 text-slate-900 font-bold transition-all focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer shadow-xs"
                        title="Nhấn để xem chi tiết ý nghĩa quẻ này"
                      >
                        <span className="group-hover:underline underline-offset-2 text-slate-900">{item.queText}</span>
                        <Info className="w-3.5 h-3.5 text-amber-800 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all shrink-0" />
                      </button>
                    </td>

                    {/* Col 4: Cát - Hung Quẻ */}
                    <td
                      className="px-4 py-2.5 border-r border-[#008000] text-sm"
                      style={{
                        backgroundColor: item.chInfo.cssBg,
                        color: item.chInfo.cssFg
                      }}
                    >
                      {item.chText}
                    </td>

                    {/* Col 5: Năng Lượng */}
                    <td
                      className="px-4 py-2.5 text-sm"
                      style={{
                        backgroundColor: item.nlInfo.cssBg,
                        color: item.nlInfo.cssFg
                      }}
                    >
                      {item.nlText}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 bg-slate-900/40">
                    Không tìm thấy số điện thoại nào phù hợp với bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination: Max 50 items per page */}
        <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
          
          {/* Info */}
          <div className="text-slate-400 font-medium">
            Hiển thị <span className="text-amber-300 font-bold">{currentPageItems.length}</span> / <span className="text-slate-200">{totalItems}</span> số hợp lệ (Tối đa <span className="text-emerald-400 font-semibold">50 số/trang</span>)
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-colors"
              title="Trang đầu"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-colors"
              title="Trang trước"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800 text-slate-300 font-medium">
              Trang <span className="text-amber-400 font-bold">{currentPage}</span> / {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-colors"
              title="Trang sau"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-200 transition-colors"
              title="Trang cuối"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Modal Chi tiết Quẻ khi người dùng nhấn vào Tên Quẻ */}
      {selectedQueItem && (
        <HexagramModal
          item={selectedQueItem}
          onClose={() => setSelectedQueItem(null)}
        />
      )}

    </div>
  );
}

