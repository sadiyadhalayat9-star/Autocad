import React, { useState } from 'react';
import { useAutoGuard } from '../context/AutoGuardContext';
import {
  History,
  Key,
  Lock,
  Unlock,
  ShieldCheck,
  AlertTriangle,
  Download,
  Search,
  Clock,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const HistoryScreen = () => {
  const { historyEvents } = useAutoGuard();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL | Lockout | Assistance | OTP | Unlock

  const getEventIcon = (eventType) => {
    if (eventType.includes('Unlock')) return <Unlock className="w-5 h-5 text-emerald-400" />;
    if (eventType.includes('OTP')) return <ShieldCheck className="w-5 h-5 text-cyan-400" />;
    if (eventType.includes('Assistance')) return <AlertTriangle className="w-5 h-5 text-amber-400" />;
    return <Key className="w-5 h-5 text-rose-400" />;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Success':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Active':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Alert':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const filteredEvents = historyEvents.filter((evt) => {
    const matchesSearch =
      evt.eventType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'ALL') return matchesSearch;
    return matchesSearch && evt.eventType.toLowerCase().includes(filterType.toLowerCase());
  });

  const exportCsv = () => {
    const headers = ['ID', 'Date', 'Time', 'Event Type', 'Status', 'Details', 'Location'];
    const rows = historyEvents.map((e) => [
      e.id,
      new Date(e.timestamp).toLocaleDateString(),
      new Date(e.timestamp).toLocaleTimeString(),
      `"${e.eventType}"`,
      `"${e.status}"`,
      `"${e.details.replace(/"/g, '""')}"`,
      `"${e.location.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AutoGuard_History_Log_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6 pb-24 md:pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-3xl p-5 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400">
              <History className="w-6 h-6" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              Event History & Audit Log
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Chronological audit log: Lockout Detected ➔ Assistance Requested ➔ OTP Verified ➔ Vehicle Unlocked
          </p>
        </div>

        <button
          onClick={exportCsv}
          className="px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-bold text-xs border border-cyan-500/30 transition-all flex items-center space-x-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search events, locations, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl py-2.5 pl-10 pr-4 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/80 p-1 rounded-2xl border border-slate-800 text-xs">
          {['ALL', 'Lockout', 'Assistance', 'OTP', 'Unlock'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                filterType === type
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

      </div>

      {/* Chronological Event Timeline */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <div className="glass-panel p-8 text-center rounded-3xl space-y-2 text-slate-400 text-xs">
            <Clock className="w-8 h-8 mx-auto text-slate-600" />
            <p>No matching history log events found.</p>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const dateObj = new Date(evt.timestamp);
            return (
              <div
                key={evt.id}
                className="glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 shrink-0 mt-0.5">
                    {getEventIcon(evt.eventType)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-extrabold text-sm text-white">{evt.eventType}</h3>
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full border ${getStatusBadge(evt.status)}`}>
                        {evt.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{evt.details}</p>
                    <p className="text-[11px] text-slate-500 font-mono">{evt.location}</p>
                  </div>
                </div>

                {/* MANDATORY DATE & TIME DISPLAY */}
                <div className="text-left sm:text-right shrink-0 border-t sm:border-t-0 border-slate-800/80 pt-2 sm:pt-0 w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    {dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
