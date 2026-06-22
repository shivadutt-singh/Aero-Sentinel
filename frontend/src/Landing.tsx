import { ArrowRight, ShieldAlert, Satellite, Activity, Map, Database, Cpu, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

// 🚀 CUSTOM LOGO & BACKGROUND IMPORT
import customLogo from "./logo-removebg-preview.png";
import heroBg from "./bg.jpg";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-stone-900 font-sans selection:bg-emerald-900 selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-gradient-to-b from-black/70 to-transparent backdrop-blur-[2px]">
        
        {/* 🚀 FIXED: 'mt-3' add kiya hai taaki pura box upar se thoda niche khisak jaye */}
        <div className="flex items-center h-10 ml-12 mt-3">
          
          {/* translate-y-3 ko badha kar translate-y-5 kar diya hai */}
          <div 
            className="w-32 h-full bg-emerald-400 scale-[2.5] origin-left translate-y-5 drop-shadow-[0_0_12px_rgba(52,211,153,0.3)]"
            style={{
              WebkitMaskImage: `url(${customLogo})`,
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'left center',
              maskImage: `url(${customLogo})`,
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'left center'
            }}
          />
        </div>

        <button 
          onClick={() => navigate('/dashboard')}
          className="bg-white text-emerald-950 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-50 transition-colors shadow-lg flex items-center gap-2"
        >
          Launch Dashboard <ArrowRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[90vh] m-3 rounded-b-[2.5rem] rounded-t-3xl overflow-hidden shadow-2xl bg-black">
        
        {/* 🚀 LOCAL BACKGROUND IMAGE AISE USE KAREIN */}
        <img 
          src={heroBg} 
          alt="Aero-Sentinel Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Nayi image already dark aur perfect hai, isliye sirf halka sa black overlay diya hai text visible rakhne ke liye */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative h-full flex flex-col justify-center items-center text-center px-4 pt-20">
          <div className="absolute top-1/3 left-[15%] md:left-[25%] bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-emerald-800 flex items-center gap-2 shadow-xl animate-bounce" style={{ animationDuration: '3.5s' }}>
            <Satellite className="w-4 h-4" /> NASA FIRMS Linked
          </div>
          

          <p className="text-emerald-300 font-medium tracking-widest uppercase text-sm mb-6 drop-shadow-md border border-emerald-400/30 px-4 py-1.5 rounded-full bg-emerald-900/30 backdrop-blur-md">
            Green-Tech Hackathon 2026 • MPCST
          </p>
          <h1 className="text-6xl md:text-[5.5rem] font-medium text-white tracking-tight leading-[1.05] max-w-5xl drop-shadow-lg">
            Predictive AI for <br />
            <span className="italic font-light text-emerald-200">Cleaner Airsheds.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-emerald-50/90 max-w-3xl leading-relaxed font-light">
            Shifting biomass burning management in Madhya Pradesh from reactive damage control to pre-emptive ground action.
          </p>
        </div>
      </header>

      {/* The Core Problem & Solution Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto border-b border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="text-rose-600 font-bold tracking-widest uppercase text-xs mb-4">The Problem</div>
            <h2 className="text-4xl md:text-5xl font-medium leading-tight text-stone-900 mb-6">
              The cost of reacting <span className="font-light italic text-stone-500">too late.</span>
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              In the Malwa region, post-harvest crop residue burning (parali) leads to catastrophic drops in air quality. Currently, governmental action is entirely <strong>reactive</strong>. Local administration only intervenes <em>after</em> the fires have started, the smoke has spread, and the environmental damage is already done.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100">
             <div className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-4">The Solution</div>
            <h3 className="text-3xl font-medium text-emerald-950 mb-4">AI-Powered Foresight</h3>
            <p className="text-stone-600 leading-relaxed mb-6">
              Aero-Sentinel shifts the paradigm to prevention. We built an AI engine that forecasts exactly which villages or tehsils have the highest probability of burning biomass <em>tomorrow</em>. 
            </p>
             <p className="text-stone-600 leading-relaxed">
              By giving SDMs and local authorities a predictive heatmap, we enable them to deploy ground teams and enforce preventive measures <strong>before the match is struck.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* System Architecture Deep-Dive */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-4">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-medium text-emerald-950">System Architecture</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Phase 1 */}
          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Database className="w-24 h-24 text-emerald-900" />
            </div>
            <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-6 text-stone-700 shadow-sm border border-stone-100">
              <span className="font-bold">1</span>
            </div>
            <h4 className="text-xl font-medium text-stone-900 mb-3">Data Ingestion</h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              Our FastAPI backend automatically pulls live thermal anomaly data from the <strong>NASA FIRMS API</strong> and merges it with current weather data (humidity, wind shear) from the <strong>IMD API</strong>.
            </p>
          </div>

          {/* Phase 2 */}
          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 hover:shadow-md transition-shadow relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Cpu className="w-24 h-24 text-emerald-900" />
            </div>
            <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-6 text-stone-700 shadow-sm border border-stone-100">
              <span className="font-bold">2</span>
            </div>
            <h4 className="text-xl font-medium text-stone-900 mb-3">Agentic Processing</h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              The structured data is fed into an <strong>LLM Agent</strong> (Gemini/Llama). The AI analyzes soil moisture and historical fire patterns to calculate a 0-100% Risk Score for specific coordinates.
            </p>
          </div>

          {/* Phase 3 */}
           <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 hover:shadow-md transition-shadow relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Map className="w-24 h-24 text-emerald-900" />
            </div>
            <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-6 text-stone-700 shadow-sm border border-stone-100">
              <span className="font-bold">3</span>
            </div>
            <h4 className="text-xl font-medium text-stone-900 mb-3">Visualization</h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              The risk scores are piped into our <strong>React & Mapbox GL</strong> frontend, rendering a live, interactive heatmap dashboard for authorities to monitor the Malwa region.
            </p>
          </div>

          {/* Phase 4 */}
          <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200 hover:shadow-md transition-shadow relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <MessageSquare className="w-24 h-24 text-emerald-900" />
            </div>
            <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center mb-6 text-stone-700 shadow-sm border border-stone-100">
              <span className="font-bold">4</span>
            </div>
            <h4 className="text-xl font-medium text-stone-900 mb-3">Automated Alerts</h4>
            <p className="text-sm text-stone-600 leading-relaxed">
              If a region's risk score crosses 80%, a <strong>Node.js Microservice</strong> triggers the Twilio API, instantly dispatching SMS/WhatsApp alerts to local SDMs for preemptive deployment.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack & Team */}
      <section className="py-24 px-8 max-w-7xl mx-auto border-t border-stone-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="md:w-1/2">
             <h3 className="text-3xl font-medium text-emerald-950 mb-6">The Tech Stack</h3>
             <div className="flex flex-wrap gap-3">
               <span className="px-4 py-2 rounded-lg bg-stone-100 border border-stone-200 text-sm font-medium">React (Vite)</span>
               <span className="px-4 py-2 rounded-lg bg-stone-100 border border-stone-200 text-sm font-medium">FastAPI (Python)</span>
               <span className="px-4 py-2 rounded-lg bg-stone-100 border border-stone-200 text-sm font-medium">Node.js</span>
               <span className="px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">Mapbox GL</span>
               <span className="px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">NASA FIRMS API</span>
               <span className="px-4 py-2 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 text-sm font-medium">Gemini / NVIDIA NIM</span>
               <span className="px-4 py-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-sm font-medium">Twilio API</span>
             </div>
           </div>

           <div className="md:w-1/2 bg-stone-900 text-stone-100 p-8 rounded-3xl w-full">
              <h3 className="text-xl font-medium mb-6">Project Developed By</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-stone-800 pb-2">
                  <span className="font-semibold">Shiv</span>
                  <span className="text-sm text-stone-400">Team Lead & Full-Stack AI</span>
                </li>
                <li className="flex justify-between items-center border-b border-stone-800 pb-2">
                  <span className="font-semibold">Khushi</span>
                  <span className="text-sm text-stone-400">Product Strategy & UI</span>
                </li>
                <li className="flex justify-between items-center border-b border-stone-800 pb-2">
                  <span className="font-semibold">Koushal</span>
                  <span className="text-sm text-stone-400">Data Ops & APIs</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="font-semibold">Rudra</span>
                  <span className="text-sm text-stone-400">Research & QA</span>
                </li>
              </ul>
           </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="bg-emerald-900 text-emerald-50 py-24 rounded-t-[3rem] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
        <div className="relative z-10 flex flex-col items-center px-4">
          <h2 className="text-5xl md:text-7xl font-medium tracking-tight mb-8 drop-shadow-sm">
            Ready to view the <br/>
            <span className="font-light italic text-emerald-300">Live Heatmap?</span>
          </h2>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-white text-emerald-950 px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-100 transition-all shadow-xl hover:shadow-2xl flex items-center gap-3"
          >
             Enter Dashboard <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mt-24 border-t border-emerald-800/50 pt-12 px-8 flex justify-between items-end max-w-7xl mx-auto">
          <div className="text-6xl md:text-[8rem] font-bold tracking-tighter opacity-20 leading-none">
            AeroSentinel.
          </div>
          <div className="text-sm text-emerald-400 font-medium pb-4 text-right">
            Shri G.S. Institute of Technology & Science<br/>
            MPCST Green-Tech Hackathon 2026
          </div>
        </div>
      </footer>
    </div>
  );
}