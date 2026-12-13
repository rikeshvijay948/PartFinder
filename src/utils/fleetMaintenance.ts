export interface FleetVehicleSchedule {
  id: string;
  fleetOwner: string;
  ownerPhone: string;
  plateNumber: string;
  vehicle: string;
  make: string;
  model: string;
  currentKm: number;
  nextServiceKm: number;
  servicePackage: string;
  requiredSpares: {
    name: string;
    partNumber: string;
    estPrice: number;
  }[];
}

export const INITIAL_FLEET_SCHEDULES: FleetVehicleSchedule[] = [
  {
    id: 'flt-1',
    fleetOwner: 'Kaveri Parcel & Logistics',
    ownerPhone: '+91 98422 61094',
    plateNumber: 'TN 54 AB 2940',
    vehicle: 'Tata Ace Gold Diesel',
    make: 'Tata',
    model: 'Ace',
    currentKm: 69650,
    nextServiceKm: 70000,
    servicePackage: '70,000 KM Engine Oil + Dual Fuel Filter + Clutch Check',
    requiredSpares: [
      { name: 'Castrol CRB 15W-40 (4.5L)', partNumber: 'LUB-15W40-04', estPrice: 1180 },
      { name: 'Purolator Spin-On Oil Filter', partNumber: '2525-1813-0112', estPrice: 220 },
      { name: 'Primary Diesel Fuel Filter', partNumber: '2525-0911-0021', estPrice: 340 },
    ],
  },
  {
    id: 'flt-2',
    fleetOwner: 'Salem Milk Chilling Transport',
    ownerPhone: '+91 94430 81220',
    plateNumber: 'TN 30 BD 1044',
    vehicle: 'Mahindra Bolero Maxi Truck Plus',
    make: 'Mahindra',
    model: 'Bolero Pickup',
    currentKm: 95420,
    nextServiceKm: 95000,
    servicePackage: '95,000 KM Overdue Brake Overhaul & Differential Oil Change',
    requiredSpares: [
      { name: 'Bosch Front Disc Brake Pads Set', partNumber: '0060-BP-8812', estPrice: 1450 },
      { name: 'SAE 80W-90 Gear & Axle Oil (2.5L)', partNumber: 'LUB-80W90-25', estPrice: 780 },
    ],
  },
  {
    id: 'flt-3',
    fleetOwner: 'Sri Murugan Agro Supplies',
    ownerPhone: '+91 97891 44501',
    plateNumber: 'TN 52 Z 4190',
    vehicle: 'Ashok Leyland Dost+',
    make: 'Ashok Leyland',
    model: 'Dost+',
    currentKm: 47100,
    nextServiceKm: 50000,
    servicePackage: '50,000 KM Major Belt, Coolant & Air Filter Service',
    requiredSpares: [
      { name: 'EPDM Ribbed Alternator Fan Belt', partNumber: 'B320-FB-1120', estPrice: 380 },
      { name: 'Heavy-Duty Paper Air Filter', partNumber: 'B320-AF-4401', estPrice: 540 },
      { name: 'Radiator Coolant Concentrate (2L)', partNumber: 'CLT-COOL-2L', estPrice: 480 },
    ],
  },
  {
    id: 'flt-4',
    fleetOwner: 'City Fast Courier Salem',
    ownerPhone: '+91 98427 90312',
    plateNumber: 'TN 27 CE 8821',
    vehicle: 'Maruti Suzuki Super Carry',
    make: 'Maruti Suzuki',
    model: 'Super Carry',
    currentKm: 39850,
    nextServiceKm: 40000,
    servicePackage: '40,000 KM Spark Plug, Clutch Cable & Oil Service',
    requiredSpares: [
      { name: 'NGK Spark Plug Pair', partNumber: '09482M00550', estPrice: 360 },
      { name: 'Clutch Control Cable Assembly', partNumber: '23710M79F00', estPrice: 410 },
    ],
  },
];

export const getFleetServiceUrgency = (
  entry: FleetVehicleSchedule
): 'overdue' | 'due_soon' | 'scheduled' => {
  const remainingKm = entry.nextServiceKm - entry.currentKm;
  if (remainingKm <= 0) return 'overdue';
  if (remainingKm <= 600) return 'due_soon';
  return 'scheduled';
};

export const calculateFleetSparesCost = (entry: FleetVehicleSchedule): number =>
  entry.requiredSpares.reduce((sum, part) => sum + part.estPrice, 0);

export const formatFleetReminderWhatsAppMessage = (
  entry: FleetVehicleSchedule
): string => {
  const remainingKm = entry.nextServiceKm - entry.currentKm;
  const statusText =
    remainingKm <= 0
      ? `OVERDUE by ${Math.abs(remainingKm).toLocaleString()} KM`
      : `Due in ${remainingKm.toLocaleString()} KM`;

  let msg = `*🚛 PREVENTIVE MAINTENANCE REMINDER - PARTFINDER SALEM*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `Dear *${entry.fleetOwner}*,\n\n`;
  msg += `Your commercial vehicle *${entry.vehicle}* (*${entry.plateNumber}*) is due for scheduled workshop servicing.\n\n`;
  msg += `• *Current Reading:* ${entry.currentKm.toLocaleString()} KM\n`;
  msg += `• *Scheduled Due:* ${entry.nextServiceKm.toLocaleString()} KM (${statusText})\n`;
  msg += `• *Recommended Job:* ${entry.servicePackage}\n\n`;
  msg += `*PRE-CHECKED SPARES REQUIRED:*\n`;
  entry.requiredSpares.forEach((p) => {
    msg += `• ${p.name} (${p.partNumber}) — ~₹${p.estPrice}\n`;
  });
  msg += `\n*Est. Genuine Spares Total:* ₹${calculateFleetSparesCost(entry).toLocaleString()}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `Reply to confirm your bay slot at *Apex Auto Garage, Salem*.`;
  return msg;
};

export const shareFleetReminderOnWhatsApp = (entry: FleetVehicleSchedule): void => {
  const text = encodeURIComponent(formatFleetReminderWhatsAppMessage(entry));
  const cleanPhone = entry.ownerPhone.replace(/[^0-9]/g, '');
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${text}`
    : `https://wa.me/?text=${text}`;
  window.open(url, '_blank');
};
