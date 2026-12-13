import React, { useState } from 'react';
import {
  X,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Share2,
  Copy,
  Check,
  Search,
  Gauge
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  InspectionCheckItem,
  InspectionStatus,
  DEFAULT_INSPECTION_ITEMS,
  calculateVehicleHealthScore,
  calculateRecommendedPartsTotal,
  formatInspectionWhatsAppReport,
  shareInspectionOnWhatsApp
} from '../../utils/vehicleInspection';

interface VehicleInspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFindPart?: (partName: string, partNumber: string, make: string, model: string) => void;
}

export const VehicleInspectionModal: React.FC<VehicleInspectionModalProps> = ({
  isOpen,
  onClose,
  onFindPart,
}) => {
  const [plateNumber, setPlateNumber] = useState('TN 54 AB 2940');
  const [vehicle, setVehicle] = useState('Tata Ace 2019 Diesel');
  const [odometerKm, setOdometerKm] = useState<number>(68920);
  const [items, setItems] = useState<InspectionCheckItem[]>(DEFAULT_INSPECTION_ITEMS);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const healthScore = calculateVehicleHealthScore(items);
  const partsEstimate = calculateRecommendedPartsTotal(items);
  const urgentCount = items.filter((i) => i.status === 'replace_urgent').length;
  const attentionCount = items.filter((i) => i.status === 'attention').length;

  const updateItemStatus = (id: string, status: InspectionStatus) => {
    setItems(items.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const handleCopyReport = () => {
    const text = formatInspectionWhatsAppReport(plateNumber, vehicle, odometerKm, items);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-navy-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shadow-lg shadow-sky-500/10">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Multi-Point Vehicle Inspection Sheet
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 uppercase tracking-wider">
                  Health Check
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Inspect brakes, clutch, cooling, suspension & electricals and source failed spares nearby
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

        {/* Vehicle Info & Health Score Ribbon */}
        <div className="p-4 bg-navy-950/90 border-b border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
          <div className="md:col-span-3">
            <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Plate Number</label>
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono font-bold uppercase text-xs"
            />
          </div>
          <div className="md:col-span-4">
            <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Vehicle Model</label>
            <input
              type="text"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white text-xs"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1 flex items-center gap-1">
              <Gauge className="w-3 h-3 text-slate-400" />
              <span>Odometer (KM)</span>
            </label>
            <input
              type="number"
              value={odometerKm}
              onChange={(e) => setOdometerKm(Number(e.target.value))}
              className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono text-xs"
            />
          </div>
          <div className="md:col-span-3 p-2.5 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Health Score</div>
              <div className="text-[11px] text-slate-300">
                {urgentCount} urgent • {attentionCount} warn
              </div>
            </div>
            <div className={`text-xl font-black font-mono ${
              healthScore >= 80 ? 'text-emerald-400' : healthScore >= 60 ? 'text-amber-400' : 'text-red-400'
            }`}>
              {healthScore}%
            </div>
          </div>
        </div>

        {/* Checklist Body */}
        <div className="p-5 sm:p-6 space-y-3 max-h-[58vh] overflow-y-auto">
          {items.map((item) => {
            const borderClass =
              item.status === 'replace_urgent'
                ? 'border-red-500/40 bg-red-950/15'
                : item.status === 'attention'
                ? 'border-amber-500/40 bg-amber-950/15'
                : 'border-slate-800 bg-navy-950/70';

            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition-all space-y-2.5 ${borderClass}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-white mt-1.5">{item.checkpoint}</h4>
                  </div>

                  {/* Status Pills */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'ok')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-all ${
                        item.status === 'ok'
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                          : 'bg-navy-900 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Pass</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'attention')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-all ${
                        item.status === 'attention'
                          ? 'bg-amber-600 text-white border-amber-500 shadow'
                          : 'bg-navy-900 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      <AlertTriangle className="w-3 h-3" />
                      <span>Warn</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'replace_urgent')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-all ${
                        item.status === 'replace_urgent'
                          ? 'bg-red-600 text-white border-red-500 shadow'
                          : 'bg-navy-900 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      <AlertOctagon className="w-3 h-3" />
                      <span>Replace</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300">{item.notes}</p>

                {item.status !== 'ok' && item.recommendedPart && (
                  <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="text-slate-300">
                      <span className="text-slate-400">Recommended Spare: </span>
                      <strong className="text-white">{item.recommendedPart.name}</strong>
                      <span className="font-mono text-slate-400 ml-1.5">
                        ({item.recommendedPart.partNumber}) • ~₹{item.recommendedPart.estPrice}
                      </span>
                    </div>

                    {onFindPart && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-[11px] border-brand-500/30 text-brand-300 hover:bg-brand-500/10"
                        icon={<Search className="w-3 h-3" />}
                        onClick={() => {
                          onFindPart(
                            item.recommendedPart!.name,
                            item.recommendedPart!.partNumber,
                            item.recommendedPart!.make,
                            item.recommendedPart!.model
                          );
                          onClose();
                        }}
                      >
                        Find Part Nearby
                      </Button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Action Items Spare Estimate:{' '}
            <strong className="text-emerald-400 font-mono text-sm">
              ₹{partsEstimate.toLocaleString()}
            </strong>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopyReport}
            >
              {copied ? 'Copied' : 'Copy Report'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="text-xs font-bold bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
              icon={<Share2 className="w-3.5 h-3.5" />}
              onClick={() => shareInspectionOnWhatsApp(plateNumber, vehicle, odometerKm, items)}
            >
              WhatsApp Health Report
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
