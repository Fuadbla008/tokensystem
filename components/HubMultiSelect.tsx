'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase'; // রিলেটিভ পাথ
import { MapPin, X } from 'lucide-react';

export default function HubMultiSelect({ label, selected, setSelected }: any) {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (search.length < 2) { setResults([]); return; }
    const delay = setTimeout(async () => {
      const { data } = await supabase.from('hubs').select('*').ilike('hub_name', `%${search}%`).limit(5);
      if (data) setResults(data);
    }, 300);
    return () => clearTimeout(delay);
  }, [search]);

  const addHub = (hub: any) => {
    if (!selected.find((s: any) => s.id === hub.id)) setSelected([...selected, hub]);
    setSearch(''); setResults([]);
  };

  const removeHub = (id: string) => setSelected(selected.filter((s: any) => s.id !== id));

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      <div className="relative">
        <MapPin className="absolute left-3 top-3 text-slate-400" size={18} />
        <input 
          type="text" 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm" 
          placeholder="হাবের নাম লিখে সার্চ করুন..." 
        />
      </div>
      
      {results.length > 0 && (
        <ul className="absolute z-50 w-full bg-white border border-slate-200 mt-1 rounded-lg shadow-xl max-h-48 overflow-y-auto">
          {results.map((hub) => (
            <li key={hub.id} onClick={() => addHub(hub)} className="px-4 py-2.5 hover:bg-blue-50 cursor-pointer text-sm text-slate-700 border-b border-slate-100 last:border-0 transition-colors flex justify-between">
              <span className="font-medium">{hub.hub_name}</span> 
              <span className="text-slate-400 text-xs">{hub.contact_number}</span>
            </li>
          ))}
        </ul>
      )}
      
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {selected.map((hub: any) => (
            <span key={hub.id} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-xs font-semibold flex items-center border border-blue-200">
              {hub.hub_name}
              <button type="button" onClick={() => removeHub(hub.id)} className="ml-2 text-blue-400 hover:text-red-500 transition-colors">
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}