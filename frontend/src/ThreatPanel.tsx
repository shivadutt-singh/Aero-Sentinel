import { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Download, ShieldAlert } from 'lucide-react';
import generatePDF from 'react-to-pdf';

type Zone = { lat: number; lng: number; risk_score: number; reason: string; };

export default function ThreatPanel({ zones = [] }: { zones?: Zone[] }) {
  const [tickets, setTickets] = useState<any[]>([]);
  const [isExporting, setIsExporting] = useState(false);

  // REAL DATA CONNECTION: Creating tickets dynamically from high-risk zones
  useEffect(() => {
    if (zones.length > 0) {
      const generatedTickets = zones
        .filter(z => z.risk_score >= 70) // Sirf 70% se upar walo ka ticket banega
        .map((z, idx) => {
          const parts = z.reason.split(":");
          const name = parts[0];
          const desc = parts.length > 1 ? parts[1].trim() : z.reason;
          
          return {
            id: `TKT-${new Date().getFullYear()}${(idx+1).toString().padStart(3, '0')}`,
            location: name,
            risk: z.risk_score,
            action: 'Deploy Drone Unit & Ground Team Immediately',
            status: 'active',
            desc: desc
          };
        });
      setTickets(generatedTickets);
    }
  }, [zones]);

  const updateTicketStatus = (id: string, newStatus: string) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    const targetRef = document.getElementById('dashboard-root'); 
    if (targetRef) await generatePDF(() => targetRef, { filename: 'AeroSentinel_Intelligence_Report.pdf' });
    setTimeout(() => setIsExporting(false), 1000);
  };

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-white">
      <div className="p-5 border-b border-stone-100 flex items-center gap-3 bg-stone-50/50">
        <div className="p-2 rounded-lg bg-red-50 border border-red-100 shadow-sm">
          <ShieldAlert className="w-5 h-5 text-red-500" />
        </div>
        <div>
          <h2 className="text-base font-bold text-stone-900 tracking-wide">Command Center</h2>
          <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mt-0.5">Automated Action Ticketing</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
        {tickets.length === 0 ? (
          <div className="text-center text-stone-500 text-sm mt-10 font-medium">No active threats detected by AI.</div>
        ) : (
          tickets.map((ticket) => (
            <div key={ticket.id} className={`p-5 rounded-2xl border transition-all duration-300 ${
              ticket.status === 'active' 
                ? 'bg-white border-stone-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-red-300' 
                : 'bg-stone-50 border-stone-200 border-dashed opacity-60'
            }`}>
              
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold font-mono text-stone-400">{ticket.id}</span>
                {ticket.status === 'active' && (
                  <span className="flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200 uppercase tracking-widest">
                    <AlertTriangle className="w-3 h-3" /> CRITICAL ({ticket.risk}%)
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-stone-900 mb-1">{ticket.location}</h4>
              <p className="text-xs text-stone-500 leading-relaxed mb-3">{ticket.desc}</p>
              
              <div className="text-xs font-bold text-stone-700 bg-stone-100 px-3 py-2 rounded-lg mb-5 border border-stone-200/50">
                Action Req: <span className="text-red-600">{ticket.action}</span>
              </div>

              {ticket.status === 'active' ? (
                <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                  <button 
                    onClick={() => updateTicketStatus(ticket.id, 'resolved')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors shadow-sm"
                  >
                    <CheckCircle className="w-4 h-4" /> Mark Resolved
                  </button>
                  <button 
                    onClick={() => updateTicketStatus(ticket.id, 'false_alarm')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900 text-xs font-bold border border-stone-200 transition-colors shadow-sm"
                  >
                    <XCircle className="w-4 h-4" /> False Alarm
                  </button>
                </div>
              ) : (
                <div className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 pt-3 border-t border-stone-100 uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4" /> Marked as {ticket.status.replace('_', ' ')}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="p-5 border-t border-stone-200 bg-stone-50/50">
        <button 
          onClick={handleExportPDF}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-900 text-white font-bold text-sm transition-all hover:bg-stone-800 shadow-md"
        >
          {isExporting ? "Compiling Data..." : <><Download className="w-4 h-4" /> Export Intelligence Report</>}
        </button>
      </div>
    </div>
  );
}