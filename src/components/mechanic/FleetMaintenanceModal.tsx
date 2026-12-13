import React, { useState } from 'react';
import {
  X,
  CalendarClock,
  Truck,
  AlertTriangle,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  Search,
  Wrench
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  FleetVehicleSchedule,
  INITIAL_FLEET_SCHEDULES,
  getFleetServiceUrgency,
  calculateFleetSparesCost,
  formatFleetReminderWhatsAppMessage,
  shareFleetReminderOnWhatsApp
} from '../../utils/fleetMaintenance';

interface FleetMaintenanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSourcePart?: (partName: string, partNumber: string, make: string, model: string) => void;
}

export const FleetMaintenanceModal: React.FC<FleetMaintenanceModalProps> = ({
  isOpen,
  onClose,
  onSourcePart,
}) => {
  const [schedules, setSchedules] = useState<FleetVehicleSchedule[]>(INITIAL_FLEET_SCHEDULES);
  const [filterMode, setFilterMode] = useState<'all' | 'urgent'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const overdueCount = schedules.filter((s) => getFleetServiceUrgency(s) === 'overdue').length;
  const dueSoonCount = schedules.filter((s) => getFleetServiceUrgency(s) === 'due_soon').length;

  const visibleSchedules =
    filterMode === 'urgent'
      ? schedules.filter((s) => getFleetServiceUrgency(s) !== 'scheduled')
      : schedules;

  const handleMarkServiced = (id: string) => {
    setSchedules(
      schedules.map((s) =>
        s.id === id ? { ...s, nextServiceKm: s.currentKm + 10000 } : s
      )
    );
  };

  const handleCopyReminder = (entry: FleetVehicleSchedule) => {
    const text = formatFleetReminderWhatsAppMessage(entry);
    navigator.clipboard.writeText(text);
    setCopiedId(entry.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-navy-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400 shadow-lg shadow-violet-500/10">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Fleet Preventive Maintenance Scheduler
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30 uppercase tracking-wider">
                  Commercial PM
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Track commercial delivery vans due for 10k KM servicing, pre-order spares & notify owners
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

        {/* Metrics & Filter Ribbon */}
        <div className="p-4 bg-navy-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
              <span>{overdueCount} Overdue</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
              {dueSoonCount} Due Within 600 KM
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                filterMode === 'all'
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'bg-navy-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              All Fleet ({schedules.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('urgent')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                filterMode === 'urgent'
                  ? 'bg-amber-600 text-white border-amber-500'
                  : 'bg-navy-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              Due / Overdue ({overdueCount + dueSoonCount})
            </button>
          </div>
        </div>

        {/* Fleet List Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {visibleSchedules.map((entry) => {
            const urgency = getFleetServiceUrgency(entry);
            const remainingKm = entry.nextServiceKm - entry.currentKm;
            const sparesTotal = calculateFleetSparesCost(entry);

            const urgencyBadge =
              urgency === 'overdue'
                ? 'bg-red-500/20 text-red-300 border-red-500/40'
                : urgency === 'due_soon'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';

            return (
              <div
                key={entry.id}
                className="p-4 sm:p-5 rounded-2xl bg-navy-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold bg-blue-700 text-white px-2.5 py-1 rounded-lg border border-white/20">
                      IND • {entry.plateNumber}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{entry.vehicle}</h4>
                      <p className="text-[11px] text-slate-400">
                        Fleet: <strong className="text-slate-300">{entry.fleetOwner}</strong> • {entry.ownerPhone}
                      </p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider self-start sm:self-auto ${urgencyBadge}`}>
                    {remainingKm <= 0
                      ? `Overdue by ${Math.abs(remainingKm).toLocaleString()} KM`
                      : `Due in ${remainingKm.toLocaleString()} KM`}
                  </span>
                </div>

                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <Wrench className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>{entry.servicePackage}</span>
                  <span className="ml-auto font-mono text-[11px] text-slate-400">
                    {entry.currentKm.toLocaleString()} / {entry.nextServiceKm.toLocaleString()} KM
                  </span>
                </div>

                {/* Pre-checked Spares List */}
                <div className="p-3 rounded-xl bg-navy-900/90 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-bold uppercase tracking-wider">
                      Required Service Spares ({entry.requiredSpares.length})
                    </span>
                    <span className="font-mono font-bold text-emerald-400">
                      Est. Total: ₹{sparesTotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {entry.requiredSpares.map((part, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 p-2 rounded-lg bg-navy-950/70 border border-slate-800/80 text-[11px]"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{part.name}</div>
                          <div className="font-mono text-[10px] text-slate-400">
                            {part.partNumber} • ₹{part.estPrice}
                          </div>
                        </div>
                        {onSourcePart && (
                          <button
                            type="button"
                            onClick={() => {
                              onSourcePart(part.name, part.partNumber, entry.make, entry.model);
                              onClose();
                            }}
                            className="p-1.5 rounded-lg bg-brand-500/15 hover:bg-brand-500/30 text-brand-300 border border-brand-500/25 shrink-0"
                            title="Search Nearby Shops"
                          >
                            <Search className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleMarkServiced(entry.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Log 10k Service Done</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      icon={copiedId === entry.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      onClick={() => handleCopyReminder(entry)}
                    >
                      {copiedId === entry.id ? 'Copied' : 'Copy Alert'}
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="text-xs font-bold bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
                      icon={<Share2 className="w-3.5 h-3.5" />}
                      onClick={() => shareFleetReminderOnWhatsApp(entry)}
                    >
                      WhatsApp Fleet Owner
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-violet-400" />
            <span>Active Preventive Maintenance Contracts • Salem Logistics Corridor</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-semibold text-xs"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
