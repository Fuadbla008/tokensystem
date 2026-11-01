'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../../utils/supabase';
import TokenPrint from '../../../components/TokenPrint';
import { useRouter } from 'next/navigation';
import { Search, Printer, ArrowLeft, Loader2 } from 'lucide-react';

export default function History() {
  const [user, setUser] = useState<any>(null);
  const [searchId, setSearchId] = useState('');
  const [tokenData, setTokenData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const u = localStorage.getItem('user');
    if (!u) router.push('/login');
    else setUser(JSON.parse(u));
  }, [router]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId) return;
    setLoading(true);
    setTokenData(null);
    
    const { data, error } = await supabase
      .from('tokens')
      .select('*')
      .eq('token_id', searchId.trim())
      .single();

    if (error || !data) {
      alert('এই টোকেন আইডি দিয়ে কোনো টোকেন খুঁজে পাওয়া যায়নি!');
    } else {
      setTokenData(data);
    }
    setLoading(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 pb-12">
      {/* টপ নেভবার */}
      <nav className="bg-slate-800 shadow-md border-b border-slate-700 px-6 py-4 flex justify-between items-center no-print mb-8">
        <button onClick={() => router.push('/dashboard')} className="flex items-center gap-2 text-slate-300 hover:text-blue-400 font-medium transition-colors">
          <ArrowLeft size={20} /> ফিরে যান
        </button>
        <h1 className="text-xl font-bold text-white">টোকেন হিস্ট্রি</h1>
        <div className="text-sm font-medium text-slate-300 bg-slate-700 px-3 py-1.5 rounded-md border border-slate-600">👤 {user.name}</div>
      </nav>

      {/* সার্চ এরিয়া */}
      <div className="max-w-3xl mx-auto bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700 mb-8 no-print">
        <h2 className="text-center text-lg font-semibold text-slate-200 mb-6">টোকেন আইডি দিয়ে সার্চ করুন</h2>
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="যেমন: 202610314829" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full pl-12 p-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors disabled:bg-slate-600 flex justify-center items-center gap-2 shadow-lg shadow-blue-900/30">
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'সার্চ করুন'}
          </button>
        </form>
      </div>

      {/* রেজাল্ট */}
      {tokenData && (
        <div className="max-w-4xl mx-auto flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="w-full max-w-[420px] flex justify-end mb-4 no-print">
            <button onClick={() => window.print()} className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-lg shadow-emerald-900/30 hover:bg-emerald-500 transition-colors flex items-center gap-2">
              <Printer size={18} /> রি-প্রিন্ট করুন
            </button>
          </div>
          <div className="shadow-2xl shadow-black/50">
            <TokenPrint tokenData={tokenData} fontSize={13} />
          </div>
        </div>
      )}
    </div>
  );
}
