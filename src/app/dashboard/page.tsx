'use client';
import { useState, useEffect } from 'react';
import { supabase } from '../../../utils/supabase'; // রিলেটিভ পাথ
import Autocomplete from '../../../components/Autocomplete'; // রিলেটিভ পাথ
import HubMultiSelect from '../../../components/HubMultiSelect'; // রিলেটিভ পাথ
import TokenPrint from '../../../components/TokenPrint'; // রিলেটিভ পাথ
import { useRouter } from 'next/navigation';
import { Truck, LogOut, History, Printer, Settings2, Trash2, Search, MonitorPlay } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [driverData, setDriverData] = useState<any>({});
  const [helperData, setHelperData] = useState<any>({});
  const [collectHubs, setCollectHubs] = useState<any[]>([]);
  const [deliveryHubs, setDeliveryHubs] = useState<any[]>([]);
  const [fontSize, setFontSize] = useState(13);
  const [generatedToken, setGeneratedToken] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // ফিক্স: Date.now() এর বদলে 0 দিয়ে ইনিশিয়ালাইজ করা হলো
  const [resetKey, setResetKey] = useState(0);

  const [historySearchId, setHistorySearchId] = useState('');
  const [isSearchingHistory, setIsSearchingHistory] = useState(false);

  const router = useRouter();

  useEffect(() => {
    // localStorage এর বদলে sessionStorage
    const u = sessionStorage.getItem('user');
    if (!u) router.push('/login');
    else setUser(JSON.parse(u));
  }, [router]);


  const generateToken = async () => {
    if (!driverData.name) return alert('ড্রাইভারের নাম দিন!');
    setIsGenerating(true);

    const today = new Date();
    const dateStr = today.getFullYear().toString() + (today.getMonth() + 1).toString().padStart(2, '0') + today.getDate().toString().padStart(2, '0');
    const tokenId = dateStr + Math.floor(1000 + Math.random() * 9000).toString();

    const payload = {
      token_id: tokenId,
      driver_name: driverData.name, driver_phone: driverData.phone || '', driver_id: driverData.driver_id || '',
      helper_name: helperData.name || '', helper_phone: helperData.phone || '', helper_id: helperData.helper_id || '',
      collect_hubs: collectHubs, delivery_hubs: deliveryHubs,
      token_datetime: new Date().toISOString(),
      generated_by: user.name
    };

    const { error } = await supabase.from('tokens').insert([payload]);
    if (!error) {
      setGeneratedToken(payload);
      setTimeout(() => {
        window.print();
        setIsGenerating(false);
      }, 500);
    } else {
      alert('টোকেন সেভ করতে সমস্যা হয়েছে!');
      setIsGenerating(false);
    }
  };

  const clearForm = () => {
    setDriverData({});
    setHelperData({});
    setCollectHubs([]);
    setDeliveryHubs([]);
    setGeneratedToken(null);
    setHistorySearchId('');

    // ফিক্স: কাউন্টার হিসেবে ব্যবহার করা হলো
    setResetKey((prev) => prev + 1);
  };

  const searchHistory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!historySearchId) return;
    setIsSearchingHistory(true);

    const { data, error } = await supabase.from('tokens').select('*').eq('token_id', historySearchId.trim()).single();
    if (error || !data) alert('টোকেন খুঁজে পাওয়া যায়নি!');
    else setGeneratedToken(data);

    setIsSearchingHistory(false);
  };

  if (!user) return null;

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden font-sans">

      {/* টপ নেভবার */}
      <nav className="h-[60px] shrink-0 bg-white border-b border-slate-200 px-6 flex justify-between items-center shadow-sm z-10 no-print">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-1.5 rounded-md text-white"><Truck size={20} /></div>
          <h1 className="text-lg font-bold text-slate-800">Token System</h1>
          <h4 className="text-sm font-bold text-slate-800">Developed by Fuad - mdbarkatislamfuad@gmail.com</h4>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
            👤 {user.name}
          </span>
          <button onClick={() => {
            // sessionStorage ক্লিয়ার করে দেবে
            sessionStorage.removeItem('user');
            router.push('/login');
          }} className="text-red-500 hover:text-red-600 text-sm font-semibold flex items-center gap-1.5">
            <LogOut size={16} /> লগআউট
          </button>
        </div>
      </nav>

      {/* মেইন কন্টেন্ট এরিয়া */}
      <div className="flex-1 flex overflow-hidden max-w-[1600px] mx-auto w-full p-6 gap-6">

        {/* বাম প্যানেল (ফর্ম) */}
        <div className="w-[400px] shrink-0 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden no-print">
          <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 className="text-[15px] font-bold text-slate-800 flex items-center gap-2">
              <Settings2 size={18} className="text-blue-600" /> টোকেন ডিটেইলস
            </h2>
            <button onClick={clearForm} className="text-xs text-slate-500 hover:text-red-500 flex items-center gap-1 font-medium bg-white px-2 py-1 border border-slate-200 rounded">
              <Trash2 size={14} /> ক্লিয়ার
            </button>
          </div>

          <div className="p-5 overflow-y-auto space-y-5 flex-1">
            <Autocomplete
              label="ড্রাইভার সার্চ"
              table="drivers_helpers"
              searchColumns={['name', 'phone', 'driver_id']}
              onSelect={setDriverData}
              displayFormat={(item: any) => `${item.name} - ${item.phone || ''}`}
              resetKey={resetKey}
            />
            <Autocomplete
              label="হেল্পার সার্চ"
              table="drivers_helpers"
              searchColumns={['name', 'phone', 'driver_id']}
              onSelect={setHelperData}
              displayFormat={(item: any) => `${item.name} - ${item.phone || ''}`}
              resetKey={resetKey}
            />

            <div className="border-t border-slate-100 my-1"></div>

            <HubMultiSelect label="কলেস্ট হাব" selected={collectHubs} setSelected={setCollectHubs} />
            <HubMultiSelect label="ডেলিভারি হাব" selected={deliveryHubs} setSelected={setDeliveryHubs} />

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex justify-between">
                <span>টোকেন ফন্ট সাইজ</span>
                <span className="text-blue-600">{fontSize}px</span>
              </label>
              <input type="range" min="9" max="18" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-blue-600" />
            </div>

            <button onClick={generateToken} disabled={isGenerating} className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold text-[15px] hover:bg-blue-700 transition-all flex justify-center items-center gap-2 disabled:bg-slate-400">
              <Printer size={18} /> {isGenerating ? 'জেনারেট হচ্ছে...' : 'টোকেন জেনারেট ও প্রিন্ট'}
            </button>
          </div>
        </div>

        {/* ডান প্যানেল (প্রিভিউ এবং হিস্ট্রি) */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* হিস্ট্রি সার্চ বার */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-3 mb-4 flex items-center gap-4 shrink-0 no-print">
            <div className="bg-blue-50 text-blue-600 p-2 rounded-lg"><History size={20} /></div>
            <form onSubmit={searchHistory} className="flex-1 flex gap-3">
              <input
                type="text"
                placeholder="পুরনো টোকেন দেখতে টোকেন আইডি লিখুন..."
                value={historySearchId}
                onChange={(e) => setHistorySearchId(e.target.value)}
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" disabled={isSearchingHistory} className="bg-slate-800 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-900 transition-colors flex items-center gap-2">
                <Search size={16} /> সার্চ
              </button>
            </form>
          </div>

          {/* প্রিভিউ ক্যানভাস */}
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 relative overflow-hidden flex flex-col">
            <div className="absolute top-4 left-6 text-slate-400 font-bold flex items-center gap-2 text-xs uppercase tracking-widest pointer-events-none z-10">
              <MonitorPlay size={16} /> Live Preview
            </div>

            {/* প্রিন্ট বাটন (প্রিভিউ এরিয়ার উপরে) */}
            {generatedToken && (
              <div className="absolute top-4 right-6 z-10 no-print">
                <button
                  onClick={() => window.print()}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md shadow-emerald-200 hover:bg-emerald-700 transition-colors flex items-center gap-2"
                >
                  <Printer size={16} /> প্রিন্ট করুন
                </button>
              </div>
            )}

            {/* ডটেড ব্যাকগ্রাউন্ড গ্রিড */}
            <div className="flex-1 flex items-center justify-center p-8 overflow-auto mt-12"
              style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
              {generatedToken ? (
                <div className="shadow-2xl shadow-slate-300">
                  <TokenPrint tokenData={generatedToken} fontSize={fontSize} />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-400 bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-slate-200">
                  <Printer size={48} className="mb-3 text-slate-300" />
                  <p className="text-sm font-semibold">টোকেন জেনারেট করলে এখানে প্রিভিউ দেখা যাবে</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
