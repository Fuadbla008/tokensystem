import React from 'react';
import QRCode from 'react-qr-code';

export default function TokenPrint({ tokenData, fontSize = 13 }: { tokenData: any, fontSize?: number }) {
  if (!tokenData) return null;

  return (
    <div 
      className="token-print-container bg-white text-black border-2 border-black mx-auto relative overflow-hidden"
      style={{ width: '400px', fontSize: `${fontSize}px`, fontFamily: "'Hind Siliguri', sans-serif", padding: '16px', lineHeight: '1.4' }}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none z-0">
        <span className="text-7xl font-bold transform -rotate-45">TOKEN</span>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start border-b-2 border-black pb-2 mb-3">
          <div>
            <div className="text-[1.4em] font-bold">Token: {tokenData.token_id}</div>
            <div className="text-[0.85em] mt-1 font-medium bg-gray-100 inline-block px-2 py-0.5 border border-gray-300 rounded">
              জেনারেটর: {tokenData.generated_by}
            </div>
          </div>
          <div className="bg-white p-1 border border-black rounded">
            <QRCode value={tokenData.token_id} size={50} />
          </div>
        </div>

        <div className="space-y-1 mb-3">
          <div className="flex"><span className="font-bold w-[130px] shrink-0">গাড়ীর নাম্বার :</span><span className="border-b border-dotted border-black flex-1 h-5"></span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">ড্রাইভার নাম :</span><span>{tokenData.driver_name}</span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">ড্রাইভার মোবাইল :</span><span>{tokenData.driver_phone}</span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">হেল্পার নাম :</span><span>{tokenData.helper_name}</span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">হেল্পার মোবাইল :</span><span>{tokenData.helper_phone}</span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">ট্রিপ নাম্বার :</span><span className="border-b border-dotted border-black flex-1 h-5"></span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">কালেক্ট হাব :</span><span className="flex-1">{tokenData.collect_hubs?.map((h:any) => h.hub_name).join(', ') || 'N/A'}</span></div>
          <div className="flex"><span className="font-bold w-[130px] shrink-0">ডেলিভারি হাব :</span><span className="flex-1">{tokenData.delivery_hubs?.map((h:any) => h.hub_name).join(', ') || 'N/A'}</span></div>
          {/* তারিখ ইংরেজি ফরম্যাটে */}
          <div className="flex"><span className="font-bold w-[130px] shrink-0">তারিখ ও সময় :</span><span>{new Date(tokenData.token_datetime).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</span></div>
        </div>

        <div className="mt-3 border-t-2 border-black pt-2">
          <table className="w-full border-collapse text-center border border-black text-[0.9em]">
            <tbody>
              <tr className="border-b border-black">
                <td className="border-r border-black p-1">দোস্ত প্লাস</td>
                <td className="border-r border-black p-1">দোস্ত লিঃ/এক্স ২</td>
                <td className="border-r border-black p-1">টাটা ৪০৭</td>
                <td className="border-r border-black p-1">পার্টনার</td>
                <td className="p-1">১৭ ফিট</td>
              </tr>
              <tr>
                <td className="border-r border-black p-1">ট্যাক্স টোকেন</td>
                <td className="border-r border-black p-1">রুট পারমিট</td>
                <td className="border-r border-black p-1">ফিটনেস</td>
                <td className="border-r border-black p-1">রেজিঃ</td>
                <td className="p-1">এআইঃ</td>
              </tr>
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-1 mt-2 text-[0.9em]">
            <span>☐ হেড গ্লাসঃ ভালো</span><span>☐ হেড গ্লাসঃ ফাটা</span>
            <span>☐ ফ্যানঃ আছে</span><span>☐ ফ্যানঃ নাই</span>
          </div>
          
          <div className="flex flex-wrap gap-x-2 gap-y-1 mt-2 text-[0.9em] border-t border-dashed border-gray-400 pt-2">
            <span>☐ জগ</span> <span>☐ লক</span> <span>☐ রেঞ্জ</span> 
            <span>☐ পাইপ</span> <span>☐ লিভার</span> <span>☐ স্পেয়ার চাকা</span> 
            <span>☐ ফগ লাইট</span> <span>☐ সার্ভিস বুক</span> <span>☐ নাম্বার প্লেট</span>
          </div>
        </div>

        <div className="flex justify-between mt-8 pt-2 border-t border-dotted border-gray-500 text-[0.9em] font-bold">
          <span>তেল ডিপোর স্বাক্ষর</span>
          <span>ইনচার্জ স্বাক্ষর</span>
        </div>
      </div>
    </div>
  );
}