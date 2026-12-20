import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Search, 
  BookmarkCheck, 
  ShoppingBag, 
  Truck, 
  Clock, 
  LogOut, 
  Wrench, 
  X, 
  Store,
  Sparkles,
  Camera,
  Send,
  Car,
  QrCode,
  FileText,
  History,
  ShieldAlert,
  BadgeCheck,
  Layers,
  BookOpen,
  Cpu,
  Package,
  ClipboardCheck,
  CalendarClock,
  Gauge,
  Users
} from 'lucide-react';
import { AIPartIdentifierModal } from './AIPartIdentifierModal';
import { InstantPartRequestModal } from './InstantPartRequestModal';
import { NumberPlateLookupModal } from '../common/NumberPlateLookupModal';
import { PartAuthenticityScannerModal } from '../common/PartAuthenticityScannerModal';
import { JobCardEstimatorModal } from './JobCardEstimatorModal';
import { VehicleServiceLogbookModal } from './VehicleServiceLogbookModal';
import { EmergencyBreakdownModal } from './EmergencyBreakdownModal';
import { WarrantyClaimModal } from './WarrantyClaimModal';
import { WorkshopBayTrackerModal } from './WorkshopBayTrackerModal';
import { GarageKhataLedgerModal } from './GarageKhataLedgerModal';
import { OBDDiagnosticsModal } from './OBDDiagnosticsModal';
import { WorkshopInventoryModal } from './WorkshopInventoryModal';
import { VehicleInspectionModal } from './VehicleInspectionModal';
import { FleetMaintenanceModal } from './FleetMaintenanceModal';
import { TorqueFluidSpecsModal } from './TorqueFluidSpecsModal';
import { MechanicShiftTrackerModal } from './MechanicShiftTrackerModal';
import { VehicleRCDetails } from '../../utils/rcLookup';
import { PartVerificationResult } from '../../utils/authenticityScanner';
import { OBDFaultCode } from '../../utils/obdDiagnostics';

interface MechanicSidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const MechanicSidebar: React.FC<MechanicSidebarProps> = ({
  isOpenMobile,
  onCloseMobile,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isAiIdentifierOpen, setIsAiIdentifierOpen] = useState(false);
  const [isInstantRequestOpen, setIsInstantRequestOpen] = useState(false);
  const [isPlateModalOpen, setIsPlateModalOpen] = useState(false);
  const [isAuthenticityModalOpen, setIsAuthenticityModalOpen] = useState(false);
  const [isJobCardModalOpen, setIsJobCardModalOpen] = useState(false);
  const [isServiceLogbookOpen, setIsServiceLogbookOpen] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isWarrantyModalOpen, setIsWarrantyModalOpen] = useState(false);
  const [isBayModalOpen, setIsBayModalOpen] = useState(false);
  const [isKhataModalOpen, setIsKhataModalOpen] = useState(false);
  const [isOBDModalOpen, setIsOBDModalOpen] = useState(false);
  const [isInventoryModalOpen, setIsInventoryModalOpen] = useState(false);
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [isFleetModalOpen, setIsFleetModalOpen] = useState(false);
  const [isTorqueModalOpen, setIsTorqueModalOpen] = useState(false);
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);

  const handlePlateSelect = (rc: VehicleRCDetails, selectedPart?: string) => {
    const params = new URLSearchParams({
      make: rc.make,
      model: rc.model,
      year: rc.year,
      plate: rc.plateNumber,
      ...(selectedPart ? { part: selectedPart } : {})
    });
    navigate(`/find-part?${params.toString()}`);
    onCloseMobile();
  };

  const handleAuthenticityApply = (res: PartVerificationResult) => {
    const params = new URLSearchParams({
      make: res.compatibleMake || 'Tata',
      model: res.compatibleModel || 'Ace',
      part: res.partName,
      partNumber: res.partNumber,
    });
    navigate(`/find-part?${params.toString()}`);
    onCloseMobile();
  };

  const handleOBDPartSearch = (fault: OBDFaultCode) => {
    handlePartLookupRedirect(
      fault.recommendedPart,
      fault.partNumber,
      fault.compatibleMake,
      fault.compatibleModel
    );
  };

  const handlePartLookupRedirect = (
    partName: string,
    partNumber: string,
    make: string,
    model: string
  ) => {
    const params = new URLSearchParams({
      make,
      model,
      part: partName,
      partNumber,
    });
    navigate(`/find-part?${params.toString()}`);
    onCloseMobile();
  };

  const navItems = [
    { path: '/mechanic/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/find-part', label: 'Find a Part', icon: Search, highlight: true },
    { path: '/mechanic/reservations', label: 'My Reservations', icon: BookmarkCheck, badge: 'Active' },
    { path: '/mechanic/orders', label: 'Active Orders', icon: ShoppingBag },
    { path: '/track-order', label: 'Delivery Tracking', icon: Truck },
    { path: '/mechanic/orders?view=history', label: 'Order History', icon: Clock },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    onCloseMobile();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-navy-950 border-r border-slate-800/90 z-50 transition-transform duration-300 flex flex-col justify-between ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Top Logo */}
          <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
            <div 
              onClick={() => handleNavigate('/')} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-emerald-500 p-0.5 shadow-md">
                <div className="w-full h-full bg-navy-950 rounded-[10px] flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-brand-400 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold text-white tracking-tight">
                  Part<span className="text-brand-500">Finder</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Mechanic Portal
                </span>
              </div>
            </div>

            <button
              onClick={onCloseMobile}
              className="lg:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Workshop Card */}
          <div className="p-4 mx-3 my-3 rounded-2xl bg-navy-900/90 border border-slate-800/90">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold text-xs">
                {user?.name ? user.name.slice(0, 2).toUpperCase() : 'ME'}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-white truncate">{user?.name || 'Ramesh Kumar'}</div>
                <div className="text-[11px] text-slate-400 truncate">{user?.workshopName || 'Apex Auto Garage'}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-800 text-[10px] text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Verified Workshop • Salem Hub</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 space-y-1 mt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path.split('?')[0];

              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                      : item.highlight
                      ? 'text-brand-300 hover:text-white hover:bg-brand-600/20 bg-brand-600/10 border border-brand-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-navy-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-brand-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick AI & Instant Tools */}
          <div className="px-3 mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-1">
              Rapid Garage Tools
            </div>

            <button
              onClick={() => {
                setIsAiIdentifierOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-brand-300 hover:text-white bg-brand-600/10 hover:bg-brand-600/20 border border-brand-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Camera className="w-3.5 h-3.5 text-brand-400 group-hover:scale-110 transition-transform" />
                <span>AI Part Identifier</span>
              </div>
              <Sparkles className="w-3 h-3 text-brand-400" />
            </button>

            <button
              onClick={() => {
                setIsInstantRequestOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 hover:text-white bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Send className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
                <span>Instant Part Request</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold uppercase">
                Fast
              </span>
            </button>

            <button
              onClick={() => {
                setIsPlateModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Car className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Plate (RC) Decoder</span>
              </div>
              <span className="bg-blue-700 text-white font-mono text-[8px] px-1.5 py-0.5 rounded font-bold">
                IND
              </span>
            </button>

            <button
              onClick={() => {
                setIsAuthenticityModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-cyan-300 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <QrCode className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>OEM Part Verifier</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold uppercase">
                Holo
              </span>
            </button>

            <button
              onClick={() => {
                setIsJobCardModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-purple-300 hover:text-white bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-3.5 h-3.5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span>Digital Job Card</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold uppercase">
                Estimate
              </span>
            </button>

            <button
              onClick={() => {
                setIsServiceLogbookOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <History className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Service Logbook</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold uppercase">
                History
              </span>
            </button>

            <button
              onClick={() => {
                setIsEmergencyModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-red-300 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-3.5 h-3.5 text-red-400 group-hover:scale-110 transition-transform" />
                <span>Highway Breakdown SOS</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 font-bold uppercase">
                24x7
              </span>
            </button>

            <button
              onClick={() => {
                setIsWarrantyModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-cyan-300 hover:text-white bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Warranty & RMA Claims</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold uppercase">
                RMA
              </span>
            </button>

            <button
              onClick={() => {
                setIsBayModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-brand-300 hover:text-white bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-3.5 h-3.5 text-brand-400 group-hover:scale-110 transition-transform" />
                <span>Bay Queue Tracker</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-brand-500/20 text-brand-300 font-bold uppercase">
                Bays
              </span>
            </button>

            <button
              onClick={() => {
                setIsKhataModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-emerald-300 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Garage Counter Khata</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold uppercase">
                Khata
              </span>
            </button>

            <button
              onClick={() => {
                setIsOBDModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-indigo-300 hover:text-white bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Cpu className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span>OBD-II Code Decoder</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-bold uppercase">
                ECU
              </span>
            </button>

            <button
              onClick={() => {
                setIsInventoryModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-teal-300 hover:text-white bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-3.5 h-3.5 text-teal-400 group-hover:scale-110 transition-transform" />
                <span>Shelf Stock Monitor</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-teal-500/20 text-teal-300 font-bold uppercase">
                Stock
              </span>
            </button>

            <button
              onClick={() => {
                setIsInspectionModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-sky-300 hover:text-white bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="w-3.5 h-3.5 text-sky-400 group-hover:scale-110 transition-transform" />
                <span>Vehicle Health Check</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 font-bold uppercase">
                Sheet
              </span>
            </button>

            <button
              onClick={() => {
                setIsFleetModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-violet-300 hover:text-white bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <CalendarClock className="w-3.5 h-3.5 text-violet-400 group-hover:scale-110 transition-transform" />
                <span>Fleet PM Scheduler</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-violet-500/20 text-violet-300 font-bold uppercase">
                Fleet
              </span>
            </button>

            <button
              onClick={() => {
                setIsTorqueModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-orange-300 hover:text-white bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Gauge className="w-3.5 h-3.5 text-orange-400 group-hover:scale-110 transition-transform" />
                <span>Torque & Fluid Specs</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-orange-500/20 text-orange-300 font-bold uppercase">
                Nm
              </span>
            </button>

            <button
              onClick={() => {
                setIsShiftModalOpen(true);
                onCloseMobile();
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:text-white bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-3.5 h-3.5 text-rose-400 group-hover:scale-110 transition-transform" />
                <span>Tech Shift Tracker</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-bold uppercase">
                Shift
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-slate-800/80 space-y-1.5">
          <button
            onClick={() => handleNavigate('/')}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-navy-900 transition-colors"
          >
            <Store className="w-4 h-4 text-slate-500" />
            <span>Public Home</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* AI Part Identifier Modal */}
      <AIPartIdentifierModal
        isOpen={isAiIdentifierOpen}
        onClose={() => setIsAiIdentifierOpen(false)}
      />

      {/* Instant Part Request Modal */}
      <InstantPartRequestModal
        isOpen={isInstantRequestOpen}
        onClose={() => setIsInstantRequestOpen(false)}
      />

      {/* Vehicle Registration Number Plate (RC) Lookup Modal */}
      <NumberPlateLookupModal
        isOpen={isPlateModalOpen}
        onClose={() => setIsPlateModalOpen(false)}
        onSelectVehicle={handlePlateSelect}
      />

      {/* OEM Part Authenticity Scanner Modal */}
      <PartAuthenticityScannerModal
        isOpen={isAuthenticityModalOpen}
        onClose={() => setIsAuthenticityModalOpen(false)}
        onApplyPart={handleAuthenticityApply}
      />

      {/* Workshop Digital Job Card & Customer Cost Estimator Modal */}
      <JobCardEstimatorModal
        isOpen={isJobCardModalOpen}
        onClose={() => setIsJobCardModalOpen(false)}
      />

      {/* Vehicle Maintenance Logbook & Service History Modal */}
      <VehicleServiceLogbookModal
        isOpen={isServiceLogbookOpen}
        onClose={() => setIsServiceLogbookOpen(false)}
      />

      {/* Highway Breakdown SOS Modal */}
      <EmergencyBreakdownModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* Spare Parts Warranty & RMA Center Modal */}
      <WarrantyClaimModal
        isOpen={isWarrantyModalOpen}
        onClose={() => setIsWarrantyModalOpen(false)}
      />

      {/* Workshop Bay Queue & Progress Tracker Modal */}
      <WorkshopBayTrackerModal
        isOpen={isBayModalOpen}
        onClose={() => setIsBayModalOpen(false)}
      />

      {/* Garage Counter Khata & Credit Ledger Modal */}
      <GarageKhataLedgerModal
        isOpen={isKhataModalOpen}
        onClose={() => setIsKhataModalOpen(false)}
      />

      {/* OBD-II & BS6 Trouble Code Decoder Modal */}
      <OBDDiagnosticsModal
        isOpen={isOBDModalOpen}
        onClose={() => setIsOBDModalOpen(false)}
        onSearchPart={handleOBDPartSearch}
      />

      {/* Workshop Shelf Inventory & Reorder Monitor Modal */}
      <WorkshopInventoryModal
        isOpen={isInventoryModalOpen}
        onClose={() => setIsInventoryModalOpen(false)}
      />

      {/* Multi-Point Vehicle Inspection Sheet Modal */}
      <VehicleInspectionModal
        isOpen={isInspectionModalOpen}
        onClose={() => setIsInspectionModalOpen(false)}
        onFindPart={handlePartLookupRedirect}
      />

      {/* Fleet Preventive Maintenance Scheduler Modal */}
      <FleetMaintenanceModal
        isOpen={isFleetModalOpen}
        onClose={() => setIsFleetModalOpen(false)}
        onSourcePart={handlePartLookupRedirect}
      />

      {/* Torque Spec & Fluid Capacity Reference Modal */}
      <TorqueFluidSpecsModal
        isOpen={isTorqueModalOpen}
        onClose={() => setIsTorqueModalOpen(false)}
        onSourceFluidPart={handlePartLookupRedirect}
      />

      {/* Technician Shift & Commission Tracker Modal */}
      <MechanicShiftTrackerModal
        isOpen={isShiftModalOpen}
        onClose={() => setIsShiftModalOpen(false)}
      />
    </>
  );
};
