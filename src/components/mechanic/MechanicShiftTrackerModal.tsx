import React, { useState } from 'react';
import {
  X,
  Users,
  Plus,
  Share2,
  Copy,
  Check,
  Award,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  MechanicShiftRecord,
  INITIAL_SHIFT_RECORDS,
  calculateMechanicIncentive,
  calculateShiftTotals,
  formatShiftHandoverWhatsAppMessage,
  shareShiftSummaryOnWhatsApp
} from '../../utils/mechanicPerformance';

interface MechanicShiftTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MechanicShiftTrackerModal: React.FC<MechanicShiftTrackerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [records, setRecords] = useState<MechanicShiftRecord[]>(INITIAL_SHIFT_RECORDS);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const totals = calculateShiftTotals(records);

  const logCompletedBayJob = (techId: string) => {
    setRecords(
      records.map((r) =>
        r.id === techId
          ? {
              ...r,
              jobsCompleted: r.jobsCompleted + 1,
              hoursBilled: Number((r.hoursBilled + 1.5).toFixed(1)),
              laborRevenue: r.laborRevenue + 550,
              partsSourcedValue: r.partsSourcedValue + 950,
            }
          : r
      )
    );
  };

  const toggleStatus = (techId: string) => {
    const order: MechanicShiftRecord['status'][] = ['on_bay', 'on_road_sos', 'break'];
    setRecords(
      records.map((r) => {
        if (r.id !== techId) return r;
        const nextStatus = order[(order.indexOf(r.status) + 1) % order.length];
        return { ...r, status: nextStatus };
      })
    );
  };

  const handleCopySummary = () => {
    const text = formatShiftHandoverWhatsAppMessage(records);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusStyles: Record<MechanicShiftRecord['status'], { label: string; cls: string }> = {
    on_bay: { label: 'On Bay', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
    on_road_sos: { label: 'Road SOS', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
    break: { label: 'Break', cls: 'bg-slate-700/50 text-slate-300 border-slate-600' },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-navy-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shadow-lg shadow-rose-500/10">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Technician Shift & Commission Tracker
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 uppercase tracking-wider">
                  Shift Log
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Track mechanic bay hours, spares throughput, labor payouts & daily shift handover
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

        {/* Summary Ribbon */}
        <div className="p-4 bg-navy-950/90 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-white font-mono">{totals.totalJobs}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Jobs Completed</div>
          </div>
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-sky-400 font-mono">{totals.totalHours}h</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Billed Bay Hours</div>
          </div>
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-emerald-400 font-mono">₹{totals.totalLabor.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Labor Billed</div>
          </div>
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-rose-400 font-mono">₹{totals.totalIncentives.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Tech Bonus Pool</div>
          </div>
        </div>

        {/* Technician Cards */}
        <div className="p-5 sm:p-6 space-y-3 max-h-[58vh] overflow-y-auto">
          {records.map((tech) => {
            const bonus = calculateMechanicIncentive(tech);
            const badge = statusStyles[tech.status];

            return (
              <div
                key={tech.id}
                className="p-4 rounded-2xl bg-navy-950/75 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{tech.name}</h4>
                    <span className="text-[10px] font-mono text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                      {tech.bayAssigned}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStatus(tech.id)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider cursor-pointer ${badge.cls}`}
                      title="Click to cycle shift status"
                    >
                      {badge.label}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">{tech.specialty}</p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-300">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <strong>{tech.jobsCompleted}</strong> Jobs
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-sky-400" />
                      <strong>{tech.hoursBilled}h</strong> Billed
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3 h-3 text-rose-400" />
                      Bonus: <strong className="text-rose-300 font-mono">₹{bonus}</strong> ({tech.incentiveRatePercent}%)
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                  <div className="text-left md:text-right text-xs">
                    <div className="font-mono font-bold text-white">Labor: ₹{tech.laborRevenue.toLocaleString()}</div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Spares: ₹{tech.partsSourcedValue.toLocaleString()}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
                    icon={<Plus className="w-3.5 h-3.5" />}
                    onClick={() => logCompletedBayJob(tech.id)}
                  >
                    Log Job
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            Active Shift Total Spares Volume:{' '}
            <strong className="text-white font-mono">₹{totals.totalPartsValue.toLocaleString()}</strong>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopySummary}
            >
              {copied ? 'Copied' : 'Copy Handover'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="text-xs font-bold bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
              icon={<Share2 className="w-3.5 h-3.5" />}
              onClick={() => shareShiftSummaryOnWhatsApp(records)}
            >
              WhatsApp Shift Handover
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
