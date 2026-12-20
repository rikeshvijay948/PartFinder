import React, { useState } from 'react';
import {
  X,
  Gauge,
  Droplets,
  Wrench,
  Search,
  Share2,
  Copy,
  Check,
  ArrowRight
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  VehicleTechnicalSpec,
  VEHICLE_TECH_SPECS,
  searchTechSpecs,
  formatTechSpecWhatsAppMessage,
  shareTechSpecOnWhatsApp
} from '../../utils/torqueAndFluids';

interface TorqueFluidSpecsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSourceFluidPart?: (partName: string, partNumber: string, make: string, model: string) => void;
}

export const TorqueFluidSpecsModal: React.FC<TorqueFluidSpecsModalProps> = ({
  isOpen,
  onClose,
  onSourceFluidPart,
}) => {
  const [query, setQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState<VehicleTechnicalSpec>(VEHICLE_TECH_SPECS[0]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const filteredSpecs = searchTechSpecs(query);

  const handleCopy = () => {
    const text = formatTechSpecWhatsAppMessage(selectedSpec);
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
            <div className="w-10 h-10 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shadow-lg shadow-orange-500/10">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Torque Spec & Fluid Capacity Guide
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/30 uppercase tracking-wider">
                  Bay Data
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                OEM bolt tightening values (Nm), oil viscosity grades & sump refill volumes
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

        {/* Search & Quick Vehicle Selector */}
        <div className="p-4 bg-navy-950/80 border-b border-slate-800 space-y-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-500" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vehicle (Tata Ace, Bolero, Dost+) or fastener (cylinder head, glow plug)..."
              className="w-full pl-9 pr-4 py-2.5 bg-navy-900 border border-slate-700/80 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredSpecs.map((spec) => {
              const isSelected = selectedSpec.id === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => setSelectedSpec(spec)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    isSelected
                      ? 'bg-orange-600 text-white border-orange-500 shadow-md shadow-orange-600/25'
                      : 'bg-navy-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {spec.make} {spec.model}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Fluid Capacities Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-navy-950/80 border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-orange-400 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5" />
                <span>Engine Oil Capacity</span>
              </div>
              <div className="text-xl font-black text-white font-mono">
                {selectedSpec.engineOilCapacityLiters} Liters
              </div>
              <div className="text-[11px] text-slate-400">{selectedSpec.engineOilGrade}</div>
            </div>

            <div className="p-4 rounded-2xl bg-navy-950/80 border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5" />
                <span>Gearbox Oil</span>
              </div>
              <div className="text-xl font-black text-white font-mono">
                {selectedSpec.gearboxCapacityLiters} Liters
              </div>
              <div className="text-[11px] text-slate-400">{selectedSpec.gearboxOilGrade}</div>
            </div>

            <div className="p-4 rounded-2xl bg-navy-950/80 border border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5" />
                <span>Coolant Circuit</span>
              </div>
              <div className="text-xl font-black text-white font-mono">
                {selectedSpec.coolantCapacityLiters} Liters
              </div>
              <div className="text-[11px] text-slate-400">50:50 Ethylene Glycol Premix</div>
            </div>
          </div>

          {/* Torque Table */}
          <div className="rounded-2xl bg-navy-950/80 border border-slate-800 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-orange-400" />
                <span>Fastener Tightening Specifications — {selectedSpec.engineCode}</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">{selectedSpec.fuelType}</span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {selectedSpec.torqueSpecs.map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs hover:bg-navy-900/50 transition-colors"
                >
                  <div>
                    <div className="font-bold text-white">{item.component}</div>
                    <div className="text-[11px] text-slate-400">{item.sequenceNote}</div>
                  </div>
                  <span className="font-mono text-sm font-black text-orange-400 bg-orange-500/10 border border-orange-500/25 px-3 py-1 rounded-xl self-start sm:self-auto">
                    {item.torqueNm}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onSourceFluidPart && (
              <Button
                variant="primary"
                size="sm"
                className="text-xs font-bold shadow-lg shadow-brand-600/25"
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => {
                  onSourceFluidPart(
                    selectedSpec.recommendedOilPart.name,
                    selectedSpec.recommendedOilPart.partNumber,
                    selectedSpec.make,
                    selectedSpec.model
                  );
                  onClose();
                }}
              >
                Find Recommended Oil Nearby
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy Specs'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="text-xs font-bold bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
              icon={<Share2 className="w-3.5 h-3.5" />}
              onClick={() => shareTechSpecOnWhatsApp(selectedSpec)}
            >
              WhatsApp Bay Sheet
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
