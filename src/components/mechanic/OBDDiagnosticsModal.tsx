import React, { useState } from 'react';
import {
  X,
  Cpu,
  Search,
  AlertTriangle,
  Wrench,
  Share2,
  Copy,
  Check,
  ArrowRight,
  Activity
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  OBDFaultCode,
  OBD_FAULT_DATABASE,
  lookupOBDCode,
  formatOBDDiagnosticWhatsAppMessage,
  shareOBDReportOnWhatsApp
} from '../../utils/obdDiagnostics';

interface OBDDiagnosticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearchPart?: (fault: OBDFaultCode) => void;
}

export const OBDDiagnosticsModal: React.FC<OBDDiagnosticsModalProps> = ({
  isOpen,
  onClose,
  onSearchPart,
}) => {
  const [query, setQuery] = useState('');
  const [plateNumber, setPlateNumber] = useState('TN 54 AB 2940');
  const [selectedFault, setSelectedFault] = useState<OBDFaultCode>(OBD_FAULT_DATABASE[0]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filteredCodes = lookupOBDCode(query);

  const handleCopyReport = () => {
    const text = formatOBDDiagnosticWhatsAppMessage(selectedFault, plateNumber);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const severityColors: Record<OBDFaultCode['severity'], string> = {
    critical: 'bg-red-500/15 text-red-400 border-red-500/30',
    moderate: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    advisory: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-navy-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/10">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  OBD-II & BS6 Trouble Code Decoder
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                  ECU Diagnostics
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Decode P-codes from scanner tools directly into verified OEM spare part numbers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Vehicle Plate Bar */}
        <div className="p-4 sm:p-5 bg-navy-950/70 border-b border-slate-800 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-500" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code (P0101, P0300) or symptom (smoke, misfire, stall)..."
              className="w-full pl-9 pr-4 py-2.5 bg-navy-900 border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="sm:w-52">
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
              placeholder="Plate: TN 54 AB 2940"
              className="w-full px-3.5 py-2.5 bg-navy-900 border border-slate-700/80 rounded-xl text-xs sm:text-sm font-mono font-bold text-white uppercase tracking-wider focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 max-h-[62vh] overflow-y-auto">

          {/* Left Column: Fault Code List */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Matching Trouble Codes ({filteredCodes.length})
            </div>

            {filteredCodes.length === 0 ? (
              <div className="p-6 text-center rounded-2xl bg-navy-950/60 border border-slate-800 text-xs text-slate-400">
                No fault codes matched "{query}". Try P0101, P0234, P0300, or EGR.
              </div>
            ) : (
              <div className="space-y-2">
                {filteredCodes.map((item) => {
                  const isSelected = selectedFault.code === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setSelectedFault(item)}
                      className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'bg-indigo-500/15 border-indigo-500/50 shadow-lg shadow-indigo-500/10'
                          : 'bg-navy-950/70 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-black text-indigo-300 bg-indigo-500/15 px-2 py-0.5 rounded border border-indigo-500/25">
                          {item.code}
                        </span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase ${severityColors[item.severity]}`}>
                          {item.severity}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-white mt-2 line-clamp-1">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {item.system} • {item.recommendedPart}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Selected Diagnostic Detail & Part Action */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-2xl bg-navy-950/85 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-black text-white bg-indigo-600 px-3 py-1 rounded-xl shadow">
                    {selectedFault.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    {selectedFault.system}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${severityColors[selectedFault.severity]}`}>
                  {selectedFault.severity} Fault
                </span>
              </div>

              <h4 className="text-base font-black text-white leading-snug">
                {selectedFault.title}
              </h4>

              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Observed Symptoms</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {selectedFault.symptoms.map((sym, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-900/90 border border-slate-800 text-xs space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Root Cause Analysis
                </div>
                <p className="text-slate-200 leading-relaxed">{selectedFault.likelyCause}</p>
              </div>

              {/* Mapped OEM Replacement Part Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/50 via-navy-900 to-navy-950 border border-indigo-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Recommended OEM Replacement Part</span>
                  </span>
                  <span className="font-mono text-sm font-black text-emerald-400">
                    ~₹{selectedFault.estimatedPartCost.toLocaleString()}
                  </span>
                </div>

                <div>
                  <div className="text-sm font-bold text-white">{selectedFault.recommendedPart}</div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                    OEM #: {selectedFault.partNumber} • Fitment: {selectedFault.compatibleMake} {selectedFault.compatibleModel}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-1">
                  {onSearchPart && (
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1 text-xs font-bold shadow-lg shadow-brand-600/25"
                      icon={<ArrowRight className="w-3.5 h-3.5" />}
                      onClick={() => {
                        onSearchPart(selectedFault);
                        onClose();
                      }}
                    >
                      Find This Part Nearby
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs font-semibold border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"
                    icon={<Share2 className="w-3.5 h-3.5" />}
                    onClick={() => shareOBDReportOnWhatsApp(selectedFault, plateNumber)}
                  >
                    WhatsApp Scan Report
                  </Button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-indigo-400" />
            <span>Supports SAE J1979 & BS6 Indian Commercial ECU Trouble Codes.</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopyReport}
            >
              {copied ? 'Copied' : 'Copy Scan Text'}
            </Button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white font-semibold text-xs px-2"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
