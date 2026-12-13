export type InspectionStatus = 'ok' | 'attention' | 'replace_urgent';

export interface InspectionCheckItem {
  id: string;
  category: 'Brakes & Hydraulics' | 'Clutch & Gearbox' | 'Engine & Cooling' | 'Tyres & Suspension' | 'Electrical & Battery';
  checkpoint: string;
  status: InspectionStatus;
  notes: string;
  recommendedPart?: {
    name: string;
    partNumber: string;
    make: string;
    model: string;
    estPrice: number;
  };
}

export const DEFAULT_INSPECTION_ITEMS: InspectionCheckItem[] = [
  {
    id: 'chk-1',
    category: 'Brakes & Hydraulics',
    checkpoint: 'Front Disc Brake Pad Friction Thickness (>3mm)',
    status: 'replace_urgent',
    notes: 'Left pad down to 1.8mm; scoring risk on rotor.',
    recommendedPart: {
      name: 'Front Disc Brake Pads (Set)',
      partNumber: '0060-BP-8812',
      make: 'Tata',
      model: 'Ace',
      estPrice: 780,
    },
  },
  {
    id: 'chk-2',
    category: 'Brakes & Hydraulics',
    checkpoint: 'Brake Fluid Moisture & Level (DOT 4)',
    status: 'attention',
    notes: 'Fluid dark brown; flush recommended at this service.',
    recommendedPart: {
      name: 'Bosch DOT 4 Heavy-Duty Brake Fluid (500ml)',
      partNumber: 'BF-DOT4-500',
      make: 'Tata',
      model: 'Ace',
      estPrice: 260,
    },
  },
  {
    id: 'chk-3',
    category: 'Clutch & Gearbox',
    checkpoint: 'Clutch Release Bearing Play & Pedal Travel',
    status: 'replace_urgent',
    notes: 'Audible chirping when clutch pedal is depressed.',
    recommendedPart: {
      name: 'Clutch Release Bearing',
      partNumber: '31210-87703',
      make: 'Tata',
      model: 'Ace',
      estPrice: 850,
    },
  },
  {
    id: 'chk-4',
    category: 'Engine & Cooling',
    checkpoint: 'Radiator Upper Hose & Coolant Pressure Test',
    status: 'ok',
    notes: 'No seepage at hose clamps; cap holding 1.1 bar.',
  },
  {
    id: 'chk-5',
    category: 'Engine & Cooling',
    checkpoint: 'Engine Oil Viscosity & Spin-On Filter Seal',
    status: 'ok',
    notes: 'Clean film; zero sump gasket weeping.',
  },
  {
    id: 'chk-6',
    category: 'Tyres & Suspension',
    checkpoint: 'Front Lower Arm Bushes & Shock Absorber Leaks',
    status: 'attention',
    notes: 'Minor rubber cracking on LH lower arm bush.',
    recommendedPart: {
      name: 'Front Lower Control Arm Bush Kit',
      partNumber: '2525-3210-0088',
      make: 'Tata',
      model: 'Ace',
      estPrice: 440,
    },
  },
  {
    id: 'chk-7',
    category: 'Electrical & Battery',
    checkpoint: 'Alternator Charging Voltage (13.8V–14.4V)',
    status: 'ok',
    notes: 'Measured 14.1V at idle with headlamps ON.',
  },
];

export const calculateVehicleHealthScore = (items: InspectionCheckItem[]): number => {
  if (items.length === 0) return 100;
  const totalPoints = items.reduce((sum, item) => {
    if (item.status === 'ok') return sum + 100;
    if (item.status === 'attention') return sum + 60;
    return sum + 15;
  }, 0);
  return Math.round(totalPoints / items.length);
};

export const calculateRecommendedPartsTotal = (items: InspectionCheckItem[]): number =>
  items
    .filter((i) => i.status !== 'ok' && i.recommendedPart)
    .reduce((sum, i) => sum + (i.recommendedPart?.estPrice || 0), 0);

export const formatInspectionWhatsAppReport = (
  plateNumber: string,
  vehicle: string,
  odometerKm: number,
  items: InspectionCheckItem[]
): string => {
  const score = calculateVehicleHealthScore(items);
  const urgentItems = items.filter((i) => i.status === 'replace_urgent');
  const attentionItems = items.filter((i) => i.status === 'attention');

  let msg = `*📋 MULTI-POINT VEHICLE HEALTH REPORT - PARTFINDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*Vehicle:* ${vehicle} (${plateNumber.toUpperCase()})\n`;
  msg += `*Odometer:* ${odometerKm.toLocaleString()} KM\n`;
  msg += `*Health Score:* ${score}% (${score >= 80 ? 'Good' : score >= 60 ? 'Fair - Service Advised' : 'Urgent Attention Needed'})\n\n`;

  if (urgentItems.length > 0) {
    msg += `*🔴 URGENT REPLACEMENTS REQUIRED:*\n`;
    urgentItems.forEach((item) => {
      msg += `• ${item.checkpoint} — _${item.notes}_\n`;
      if (item.recommendedPart) {
        msg += `  Part: ${item.recommendedPart.name} (~₹${item.recommendedPart.estPrice})\n`;
      }
    });
    msg += `\n`;
  }

  if (attentionItems.length > 0) {
    msg += `*🟡 MONITOR / SERVICE SOON:*\n`;
    attentionItems.forEach((item) => {
      msg += `• ${item.checkpoint} — _${item.notes}_\n`;
    });
    msg += `\n`;
  }

  msg += `*Est. Parts Budget for Action Items:* ₹${calculateRecommendedPartsTotal(items).toLocaleString()}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Inspected at Apex Auto Garage • Salem Connected Parts Network._`;

  return msg;
};

export const shareInspectionOnWhatsApp = (
  plateNumber: string,
  vehicle: string,
  odometerKm: number,
  items: InspectionCheckItem[],
  customerPhone?: string
): void => {
  const text = encodeURIComponent(
    formatInspectionWhatsAppReport(plateNumber, vehicle, odometerKm, items)
  );
  const cleanPhone = customerPhone ? customerPhone.replace(/[^0-9]/g, '') : '';
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${text}`
    : `https://wa.me/?text=${text}`;
  window.open(url, '_blank');
};
