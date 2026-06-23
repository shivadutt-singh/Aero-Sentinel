import ThreatPanel from "./ThreatPanel";

import TrendChart from "./TrendChart";

import { useEffect, useMemo, useState } from "react";

import axios from "axios";

import {

  Flame, ShieldAlert, ArrowLeft, Leaf, Satellite,

  Radio, LayoutDashboard, Activity, TerminalSquare,

  ChevronLeft, ChevronRight

} from "lucide-react";

import { useNavigate } from "react-router-dom";



import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";



import "./index.css";



delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({

  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',

  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',

  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',

});



type Zone = { lat: number; lng: number; risk_score: number; reason: string; };



function colorForScore(score = 0) {

  if (score >= 75) return "#e11d48";

  if (score >= 50) return "#f59e0b";

  if (score >= 25) return "#eab308";

  return "#10b981";

}



function MapCenterer({ center }: { center: { lat: number; lng: number; zoom: number } }) {

  const map = useMap();

  useEffect(() => { map.setView([center.lat, center.lng], center.zoom); }, [center, map]);

  return null;

}



export default function Dashboard() {

  const [zones, setZones] = useState<Zone[]>([]);

  const [loading, setLoading] = useState(true);

  const [initStage, setInitStage] = useState(0);

  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();



  const [activeTab, setActiveTab] = useState<'overview' | 'live' | 'analytics' | 'command'>('overview');

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);



  useEffect(() => {

    if (loading) {

      const stages = ["Establishing connection...", "Fetching telemetry...", "Running AI Agent...", "Rendering Heatmap..."];

      let i = 0;

      const interval = setInterval(() => { i++; if (i < stages.length) setInitStage(i); }, 600);

      return () => clearInterval(interval);

    }

  }, [loading]);



  useEffect(() => {

    let mounted = true;

    setLoading(true);

    setError(null);

    setTimeout(() => {

      axios.get("https://aero-backend-n5o6.onrender.com/api/get-risk-map")

        .then((res) => { if (mounted) setZones(res.data); })

        .catch((err) => { if (mounted) setError("Failed to load live AI data"); })

        .finally(() => mounted && setLoading(false));

    }, 1500);

    return () => { mounted = false; };

  }, []);



  const center = useMemo(() => {

    if (!zones.length) return { lat: 23.0225, lng: 75.7873, zoom: 6.5 };

    const avgLat = zones.reduce((s, z) => s + z.lat, 0) / zones.length;

    const avgLng = zones.reduce((s, z) => s + z.lng, 0) / zones.length;

    return { lat: avgLat, lng: avgLng, zoom: 7 };

  }, [zones]);



  if (loading) {

    return (

      <div className="h-screen w-full bg-[#F9F8F6] flex flex-col items-center justify-center text-emerald-950">

        <Satellite className="w-16 h-16 text-emerald-600 animate-bounce mb-8" />

        <h2 className="text-2xl font-medium tracking-widest mb-4">AERO-SENTINEL CORE</h2>

        <div className="w-64 h-1.5 bg-stone-200 rounded-full overflow-hidden mb-6">

          <div className="h-full bg-emerald-600 rounded-full transition-all" style={{ width: `${(initStage + 1) * 25}%` }} />

        </div>

      </div>

    );

  }



  // Dynamic Data Calculations

  const avgRisk = zones.length ? Math.round(zones.reduce((acc, z) => acc + z.risk_score, 0) / zones.length) : 0;

  const criticalZones = zones.filter(z => z.risk_score >= 75).length;

 

  // Dynamic AI Summary

  const highestRiskZone = zones.length > 0 ? zones.reduce((prev, current) => (prev.risk_score > current.risk_score) ? prev : current, zones[0]) : null;

  const dynamicSummary = highestRiskZone && highestRiskZone.risk_score >= 75

    ? `CRITICAL ALERT: Satellite telemetry merged with local wind data indicates severe anomaly in ${highestRiskZone.reason.split(':')[0]}. Ground teams advised to standby and check Command Center.`

    : `System indicates stable conditions. Average regional risk is ${avgRisk}%. Continuous monitoring active.`;



  return (

    <div id="dashboard-root" className="flex h-screen w-screen bg-stone-50 overflow-hidden font-sans">

     

      {/* SIDEBAR */}

      <aside className={`relative z-50 bg-white border-r border-stone-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)] flex flex-col transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-20' : 'w-72'}`}>

        <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className="absolute -right-3.5 top-8 bg-white border border-stone-200 rounded-full p-1.5 shadow-sm hover:bg-stone-50 hover:scale-110 transition-all z-50 text-stone-500">

          {isSidebarCollapsed ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}

        </button>



        <div className="p-5 border-b border-stone-100 flex flex-col gap-4">

          <button onClick={() => navigate('/')} className={`flex items-center gap-2 text-[10px] font-bold tracking-widest text-stone-400 hover:text-emerald-600 transition-colors uppercase ${isSidebarCollapsed ? 'justify-center' : ''}`}>

            <ArrowLeft className="w-4 h-4" /> {!isSidebarCollapsed && "Return"}

          </button>

         

          <div className={`flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center' : ''}`}>

            <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100 flex-shrink-0">

              <Leaf className="w-5 h-5 text-emerald-600" />

            </div>

            {!isSidebarCollapsed && (

              <div className="min-w-0">

                <h3 className="text-base font-bold tracking-tight text-emerald-950 truncate">Aero-Sentinel</h3>

                <div className="flex items-center gap-1.5 mt-0.5 text-[9px] text-rose-600 font-bold px-2 py-0.5 bg-rose-50 border border-rose-200 rounded-full w-fit">

                  <Radio className="w-2.5 h-2.5 animate-pulse" /> LIVE

                </div>

              </div>

            )}

          </div>

        </div>



        <nav className="flex-1 p-3 space-y-1.5 mt-2">

          <NavItem icon={<LayoutDashboard size={18}/>} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} collapsed={isSidebarCollapsed} />

          <NavItem icon={<Radio size={18}/>} label="Live Airshed" active={activeTab === 'live'} onClick={() => setActiveTab('live')} collapsed={isSidebarCollapsed} />

          <NavItem icon={<Activity size={18}/>} label="Analytics" active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} collapsed={isSidebarCollapsed} />

          <NavItem icon={<TerminalSquare size={18}/>} label="Command Center" active={activeTab === 'command'} onClick={() => setActiveTab('command')} collapsed={isSidebarCollapsed} />

        </nav>

      </aside>





      {/* MAIN CONTENT AREA */}

      <main className="flex-1 relative h-full bg-stone-50 flex flex-col">

       

        <div className="flex-1 overflow-y-auto w-full relative">

         

          {/* 1. OVERVIEW TAB */}

          {activeTab === 'overview' && (

            <div className="p-10 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

              <div>

                <h1 className="text-3xl font-bold text-stone-900">Dashboard Overview</h1>

                <p className="text-base text-stone-500 mt-1">Real-time status of all monitored sectors.</p>

              </div>

             

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-[0_2px_20px_rgba(0,0,0,0.03)] flex flex-col justify-center">

                  <h4 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-3">System Status</h4>

                  <div className="text-xl font-black text-emerald-600 flex items-center gap-2">

                    <ShieldAlert className="w-6 h-6" /> ALL SYSTEMS ONLINE

                  </div>

                </div>

                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">

                  <p className="text-xs font-bold text-stone-500 mb-2 uppercase tracking-widest">Average Risk</p>

                  <p className="text-5xl font-black text-stone-900">{avgRisk}%</p>

                </div>

                <div className="p-6 rounded-3xl bg-rose-50 border border-rose-100 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">

                  <p className="text-xs font-bold text-rose-500 mb-2 uppercase tracking-widest">Critical Zones</p>

                  <p className="text-5xl font-black text-rose-700">{criticalZones}</p>

                </div>

              </div>



              <div className="p-8 rounded-3xl bg-stone-900 text-stone-100 shadow-xl border border-stone-800">

                <h4 className="text-lg font-bold flex items-center gap-2 mb-4"><TerminalSquare className="w-5 h-5 text-emerald-400"/> Dynamic AI Summary</h4>

                <p className="text-sm leading-relaxed text-stone-400 font-medium">

                  {dynamicSummary}

                </p>

              </div>

            </div>

          )}



          {/* 2. LIVE AIRSHED TAB (MAP VIEW) */}

          {activeTab === 'live' && (

            <div className="w-full h-full relative animate-in fade-in duration-500">

              <MapContainer center={[center.lat, center.lng]} zoom={center.zoom} style={{ height: "100%", width: "100%", zIndex: 0 }} zoomControl={false}>

                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution='&copy; OSM &copy; CARTO' />

                <MapCenterer center={center} />

                {zones.map((z, idx) => {

                  const score = z.risk_score;

                  const color = colorForScore(score);

                  const CustomGlowIcon = L.divIcon({

                    className: "custom-leaflet-marker",

                    html: `<div style="width: 24px; height: 24px; border-radius: 50%; background: ${color}; box-shadow: 0 0 ${15 + (score/100)*25}px ${color}aa; border: 2px solid rgba(255,255,255,0.6); ${score >= 75 ? `animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;` : ''}"></div>`,

                    iconSize: [24, 24], iconAnchor: [12, 12]

                  });

                  const zoneName = z.reason.split(":")[0] || `Zone ${idx + 1}`;

                  return (

                    <Marker key={idx} position={[z.lat, z.lng]} icon={CustomGlowIcon}>

                      <Popup><strong style={{ color: '#064e3b' }}>{zoneName}</strong><br/><span style={{ color: '#52525b' }}>Risk: {score}%</span></Popup>

                    </Marker>

                  );

                })}

              </MapContainer>

              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(9,9,11,0.5)] z-10" />

             

              {/* RESTORED DETAILS: AI Reason added back to the UI */}

              <div className="absolute top-6 right-6 bottom-6 w-96 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-stone-200/80 z-20 flex flex-col overflow-hidden">

                <div className="p-5 border-b border-stone-100 bg-stone-50/50">

                  <h3 className="font-bold text-base text-stone-900">Active High-Risk Zones</h3>

                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">

                  {zones.map((z, idx) => {

                    const score = z.risk_score;

                    const color = colorForScore(score);

                    const nameParts = z.reason.split(":");

                    const zoneName = nameParts[0] || `Sector ${idx + 1}`;

                    const zoneDesc = nameParts.length > 1 ? nameParts[1].trim() : z.reason;



                    return (

                      <div key={idx} className="p-4 rounded-2xl border border-stone-100 bg-white shadow-sm flex gap-4 items-start">

                        <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: `${color}15`, border: `1px solid ${color}40` }}>

                          <Flame className="w-4 h-4" style={{ color }} />

                        </div>

                        <div className="min-w-0 flex-1">

                          <div className="flex justify-between items-center mb-2">

                            <span className="font-bold text-sm text-stone-900 truncate">{zoneName}</span>

                            <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ color: color, backgroundColor: `${color}15` }}>{score}%</span>

                          </div>

                          <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden mb-2"><div className="h-full rounded-full" style={{ width: `${score}%`, background: color }} /></div>

                          {/* Here is the missing detail */}

                          <div className="text-[11px] text-stone-500 leading-relaxed line-clamp-3">{zoneDesc}</div>

                        </div>

                      </div>

                    );

                  })}

                </div>

              </div>

            </div>

          )}



          {/* 3. ANALYTICS TAB */}

          {activeTab === 'analytics' && (

            <div className="p-10 max-w-5xl mx-auto h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

              <h1 className="text-3xl font-bold text-stone-900 mb-6">Real-Time AI Analysis</h1>

              <div className="flex-1 bg-white p-8 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-stone-200">

                <TrendChart />

              </div>

            </div>

          )}



          {/* 4. COMMAND CENTER TAB (Now receiving real data via 'zones' prop) */}

          {activeTab === 'command' && (

            <div className="p-10 max-w-4xl mx-auto h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

              <h1 className="text-3xl font-bold text-stone-900 mb-6">Command Center & Ticketing</h1>

              <div className="flex-1 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-stone-200 overflow-hidden relative">

                <ThreatPanel zones={zones} />

              </div>

            </div>

          )}

        </div>



        {/* ENTERPRISE FOOTER */}

        {activeTab !== 'live' && (

          <footer className="w-full bg-white border-t border-stone-200 py-4 px-8 flex items-center justify-between z-40 text-[10px] font-bold font-mono text-stone-400 uppercase tracking-widest">

             <span className="text-stone-500">&copy; 2026 Aero-Sentinel Core</span>

             <span className="flex items-center gap-2.5">

                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"/>

                SATELLITE TELEMETRY LINK: ACTIVE

             </span>

             <span>POWERED BY NVIDIA NIM & TWILIO</span>

          </footer>

        )}



      </main>

    </div>

  );

}



function NavItem({ icon, label, active, onClick, collapsed }: { icon: any, label: string, active: boolean, onClick: () => void, collapsed: boolean }) {

  return (

    <button

      onClick={onClick}

      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group

        ${active

          ? 'bg-stone-100 text-stone-900 font-bold shadow-sm border border-stone-200/50'

          : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700 font-medium border border-transparent'}

        ${collapsed ? 'justify-center' : 'justify-start'}

      `}

      title={collapsed ? label : undefined}

    >

      <div className={`${active ? 'text-emerald-600' : 'group-hover:text-stone-800'}`}>

        {icon}

      </div>

      {!collapsed && <span className="text-sm truncate">{label}</span>}

    </button>

  );

} 

