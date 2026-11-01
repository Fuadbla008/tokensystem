'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { Search, UserCheck } from 'lucide-react';

export default function Autocomplete({ label, table, searchColumns, onSelect, displayFormat, resetKey }: any) {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [selectedName, setSelectedName] = useState('');

  // resetKey পরিবর্তন হলে ইনপুট এবং সিলেক্ট করা নাম ক্লিয়ার হবে
  useEffect(() => {
    setSelectedName('');
    setSearch('');
    setResults([]);
  }, [resetKey]);

  useEffect(() => {
    if (search.length < 2) { setResults([]); return; }
    const delay = setTimeout(async () => {
      const orQuery = searchColumns.map((col: string) => `${col}.ilike.%${search}%`).join(',');
      const { data } = await supabase.from(table).select('*').or(orQuery).limit(5);
      if (data) setResults(data);
    }, 300);
    return () => clearTimeout(delay);
  }, [search, table, searchColumns]);

  const handleSelect = (item: any) => {
    setSelectedName(displayFormat(item));
    onSelect(item);
    setSearch('');
    setResults([]);
  };

  const handleManualEntry = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && search.trim() !== '') {
      onSelect({ name: search.trim(), phone: '', driver_id: '' });
      setSelectedName(search.trim() + " (Manual)");
      setSearch('');
      setResults([]);
    }
  };

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      <div className="relative">
        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
        <input 
          type="text" 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleManualEntry}
          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm" 
          placeholder="নাম/ফোন/আইডি লিখুন (না থাকলে এন্টার)" 
        />
      </div>
      
      {results.length > 0 && (
        <ul className="absolute z-50 w-full bg-white border border-slate-200 mt-1 rounded-lg shadow-xl max-h-48 overflow-y-auto">
          {results.map((item, idx) => (
            <li key={idx} onClick={() => handleSelect(item)} className="px-4 py-2.5 hover:bg-blue-50 cursor-pointer text-slate-700 text-sm border-b border-slate-100 last:border-0 transition-colors">
              {displayFormat(item)}
            </li>
          ))}
        </ul>
      )}
      
      {selectedName && (
        <div className="text-emerald-700 text-xs mt-2 font-medium flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-200">
          <UserCheck size={14} /> {selectedName}
        </div>
      )}
    </div>
  );
}