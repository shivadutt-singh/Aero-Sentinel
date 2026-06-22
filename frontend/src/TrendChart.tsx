import { useEffect, useState } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Loader2 } from 'lucide-react';

export default function TrendChart() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/get-historical-trends")
      .then((res) => { setData(res.data); setLoading(false); })
      .catch((err) => { console.error("Failed to load historical data", err); setLoading(false); });
  }, []);

  return (
    // Removed absolute and flex-1 so it doesn't cause resize loops
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100 shadow-sm">
            <Activity className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-stone-900">7-Day Risk Trajectory</h3>
            <p className="text-[10px] text-stone-500 font-medium">REAL-TIME AI ANALYSIS</p>
          </div>
        </div>
      </div>

      {/* Yahan height fixed kar di hai h-[260px] taaki Recharts blink na kare */}
      <div className="w-full mt-2 relative h-[260px]">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400">
             <Loader2 className="w-6 h-6 animate-spin mb-2 text-indigo-500" />
             <span className="text-xs font-medium">AI Compiling Data...</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIndore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorUjjain" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#78716c' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#78716c' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }} />
              <Area type="monotone" dataKey="Ujjain" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorUjjain)" />
              <Area type="monotone" dataKey="Indore" stroke="#e11d48" strokeWidth={2} fillOpacity={1} fill="url(#colorIndore)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}