'use client';
import { useState } from 'react';
import { supabase } from '../../../utils/supabase'; // রিলেটিভ পাথ
import { useRouter } from 'next/navigation';
import { Truck, Lock, Mail, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.from('app_users').select('*').eq('email', email).eq('password', password).single();

    if (error || !data) {
      alert('ভুল ইমেইল বা পাসওয়ার্ড!');
      setLoading(false);
    } else {
      // localStorage এর বদলে sessionStorage
      sessionStorage.setItem('user', JSON.stringify(data));
      router.push('/dashboard');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 w-full max-w-[400px]">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="bg-blue-600 p-3 rounded-xl text-white mb-4 shadow-lg shadow-blue-200"><Truck size={32} /></div>
          <h2 className="text-2xl font-extrabold text-slate-800">Token System</h2>
          <h4 className="text-sm font-extrabold text-slate-800">Developed by Fuad - mdbarkatislamfuad@gmail.com</h4>
          <p className="text-slate-500 text-sm mt-1">আপনার অ্যাকাউন্টে লগইন করুন</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">ইমেইল</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
              <input type="email" placeholder="admin@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
              <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm" required />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full mt-2 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 flex justify-center items-center disabled:bg-slate-400">
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'লগইন করুন'}
          </button>
        </div>
      </form>
    </div>
  );
}
