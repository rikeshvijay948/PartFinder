export interface OBDFaultCode {
  code: string;
  title: string;
  system: 'Fuel & Air' | 'Ignition' | 'Emissions / BS6' | 'Turbo & Boost' | 'Speed & ABS';
  severity: 'critical' | 'moderate' | 'advisory';
  symptoms: string[];
  likelyCause: string;
  recommendedPart: string;
  partNumber: string;
  compatibleMake: string;
  compatibleModel: string;
  estimatedPartCost: number;
}

export const OBD_FAULT_DATABASE: OBDFaultCode[] = [
  {
    code: 'P0101',
    title: 'Mass Air Flow (MAF) Circuit Range / Performance',
    system: 'Fuel & Air',
    severity: 'moderate',
    symptoms: ['Black exhaust smoke under load', 'Sluggish pickup on inclines', 'Drop in diesel mileage'],
    likelyCause: 'Oil-fouled or failed hot-film Mass Air Flow sensor element.',
    recommendedPart: 'Bosch Mass Air Flow (MAF) Sensor Assembly',
    partNumber: '0281-002-987',
    compatibleMake: 'Tata',
    compatibleModel: 'Ace',
    estimatedPartCost: 2450,
  },
  {
    code: 'P0234',
    title: 'Turbocharger Overboost Condition',
    system: 'Turbo & Boost',
    severity: 'critical',
    symptoms: ['Check Engine Light flashing above 2500 RPM', 'Vehicle enters limp-home mode', 'Loud turbo whistle'],
    likelyCause: 'Seized turbo wastegate actuator or faulty boost pressure control solenoid.',
    recommendedPart: 'Turbo Boost Pressure Control Solenoid Valve',
    partNumber: '2525-0912-0041',
    compatibleMake: 'Mahindra',
    compatibleModel: 'Bolero Pickup',
    estimatedPartCost: 1850,
  },
  {
    code: 'P0300',
    title: 'Random / Multiple Cylinder Misfire Detected',
    system: 'Ignition',
    severity: 'critical',
    symptoms: ['Rough engine idling', 'Excessive vibration in cabin', 'Hard cold morning start'],
    likelyCause: 'Worn ignition coil pack or high-resistance spark / glow plugs.',
    recommendedPart: 'NGK Iridium Spark Plug & Ignition Coil Set',
    partNumber: '33400M75J00',
    compatibleMake: 'Maruti Suzuki',
    compatibleModel: 'Swift',
    estimatedPartCost: 1620,
  },
  {
    code: 'P0401',
    title: 'Exhaust Gas Recirculation (EGR) Flow Insufficient',
    system: 'Emissions / BS6',
    severity: 'moderate',
    symptoms: ['Rough idle after highway run', 'Higher engine coolant temp', 'BS6 emission warning'],
    likelyCause: 'Carbon-clogged EGR valve pintle failing to cycle open.',
    recommendedPart: 'Pierburg BS6 EGR Valve Assembly with Gasket',
    partNumber: '7022-EGR-4410',
    compatibleMake: 'Ashok Leyland',
    compatibleModel: 'Dost+',
    estimatedPartCost: 3950,
  },
  {
    code: 'P0340',
    title: 'Camshaft Position Sensor "A" Circuit Malfunction',
    system: 'Ignition',
    severity: 'critical',
    symptoms: ['Engine cranks but refuses to start', 'Sudden stall at traffic signal'],
    likelyCause: 'Thermal failure inside Hall-effect camshaft position sensor.',
    recommendedPart: 'Delphi Camshaft Position Sensor',
    partNumber: '2534-1410-0118',
    compatibleMake: 'Tata',
    compatibleModel: 'Ace',
    estimatedPartCost: 980,
  },
  {
    code: 'P0500',
    title: 'Vehicle Speed Sensor (VSS) "A" Malfunction',
    system: 'Speed & ABS',
    severity: 'advisory',
    symptoms: ['Speedometer needle stays at zero', 'Odometer stopped counting', 'ABS light illuminated'],
    likelyCause: 'Sheared plastic drive gear or damaged wiring on gearbox speed sensor.',
    recommendedPart: 'Gearbox Vehicle Speed Sensor (VSS)',
    partNumber: '34960M79F00',
    compatibleMake: 'Maruti Suzuki',
    compatibleModel: 'Super Carry',
    estimatedPartCost: 680,
  },
  {
    code: 'P0420',
    title: 'Catalyst System Efficiency Below Threshold (Bank 1)',
    system: 'Emissions / BS6',
    severity: 'moderate',
    symptoms: ['Persistent MIL warning light', 'Rotten egg smell from exhaust'],
    likelyCause: 'Degraded downstream Lambda O2 oxygen sensor giving sluggish voltage sweep.',
    recommendedPart: 'Bosch Planar Lambda Oxygen (O2) Sensor',
    partNumber: '0258-010-221',
    compatibleMake: 'Hyundai',
    compatibleModel: 'i20',
    estimatedPartCost: 2750,
  },
];

export const lookupOBDCode = (query: string): OBDFaultCode[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return OBD_FAULT_DATABASE;

  return OBD_FAULT_DATABASE.filter(
    (entry) =>
      entry.code.toLowerCase().includes(normalized) ||
      entry.title.toLowerCase().includes(normalized) ||
      entry.recommendedPart.toLowerCase().includes(normalized) ||
      entry.symptoms.some((s) => s.toLowerCase().includes(normalized))
  );
};

export const formatOBDDiagnosticWhatsAppMessage = (
  fault: OBDFaultCode,
  plateNumber: string
): string => {
  let msg = `*🔧 OBD-II DIAGNOSTIC SCAN REPORT - PARTFINDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*Vehicle:* ${fault.compatibleMake} ${fault.compatibleModel} (${plateNumber.toUpperCase()})\n`;
  msg += `*Fault Code:* ${fault.code} — ${fault.title}\n`;
  msg += `*System:* ${fault.system} | *Severity:* ${fault.severity.toUpperCase()}\n\n`;
  msg += `*Probable Root Cause:*\n${fault.likelyCause}\n\n`;
  msg += `*Recommended Replacement Part:*\n`;
  msg += `• *Part:* ${fault.recommendedPart}\n`;
  msg += `• *OEM Number:* ${fault.partNumber}\n`;
  msg += `• *Counter Est. Price:* ₹${fault.estimatedPartCost.toLocaleString()}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Scanned at Apex Auto Garage • Verified by PartFinder Salem._`;
  return msg;
};

export const shareOBDReportOnWhatsApp = (
  fault: OBDFaultCode,
  plateNumber: string
): void => {
  const text = encodeURIComponent(formatOBDDiagnosticWhatsAppMessage(fault, plateNumber));
  window.open(`https://wa.me/?text=${text}`, '_blank');
};
