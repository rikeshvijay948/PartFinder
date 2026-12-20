export interface MechanicShiftRecord {
  id: string;
  name: string;
  specialty: string;
  bayAssigned: string;
  jobsCompleted: number;
  hoursBilled: number;
  partsSourcedValue: number;
  laborRevenue: number;
  incentiveRatePercent: number;
  status: 'on_bay' | 'on_road_sos' | 'break';
}

export const INITIAL_SHIFT_RECORDS: MechanicShiftRecord[] = [
  {
    id: 'tech-1',
    name: 'Ramesh Kumar',
    specialty: 'Clutch, Transmission & Master Tech',
    bayAssigned: 'Bay 1 (Hydraulic Lift)',
    jobsCompleted: 3,
    hoursBilled: 6.5,
    partsSourcedValue: 6450,
    laborRevenue: 2400,
    incentiveRatePercent: 18,
    status: 'on_bay',
  },
  {
    id: 'tech-2',
    name: 'Murugan S.',
    specialty: 'Diesel Engine & Periodic Lube',
    bayAssigned: 'Bay 2 (Lube Pit)',
    jobsCompleted: 4,
    hoursBilled: 5.5,
    partsSourcedValue: 4820,
    laborRevenue: 1950,
    incentiveRatePercent: 15,
    status: 'on_bay',
  },
  {
    id: 'tech-3',
    name: 'Praveen V.',
    specialty: 'Brakes, Suspension & Wheel End',
    bayAssigned: 'Bay 3 (Quick Service)',
    jobsCompleted: 3,
    hoursBilled: 4.5,
    partsSourcedValue: 3780,
    laborRevenue: 1650,
    incentiveRatePercent: 15,
    status: 'on_road_sos',
  },
  {
    id: 'tech-4',
    name: 'Suresh K.',
    specialty: 'BS6 ECU Diagnostics & Alternators',
    bayAssigned: 'Bay 4 (Electrical)',
    jobsCompleted: 2,
    hoursBilled: 4.0,
    partsSourcedValue: 5190,
    laborRevenue: 1800,
    incentiveRatePercent: 16,
    status: 'on_bay',
  },
];

export const calculateMechanicIncentive = (tech: MechanicShiftRecord): number =>
  Math.round((tech.laborRevenue * tech.incentiveRatePercent) / 100);

export const calculateShiftTotals = (records: MechanicShiftRecord[]) => ({
  totalJobs: records.reduce((s, r) => s + r.jobsCompleted, 0),
  totalHours: Number(records.reduce((s, r) => s + r.hoursBilled, 0).toFixed(1)),
  totalPartsValue: records.reduce((s, r) => s + r.partsSourcedValue, 0),
  totalLabor: records.reduce((s, r) => s + r.laborRevenue, 0),
  totalIncentives: records.reduce((s, r) => s + calculateMechanicIncentive(r), 0),
});

export const formatShiftHandoverWhatsAppMessage = (
  records: MechanicShiftRecord[],
  workshopName = 'Apex Auto Garage, Salem'
): string => {
  const totals = calculateShiftTotals(records);
  let msg = `*📊 DAILY GARAGE SHIFT HANDOVER - PARTFINDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*Workshop:* ${workshopName}\n`;
  msg += `*Date:* ${new Date().toISOString().split('T')[0]}\n\n`;

  msg += `*SHIFT SUMMARY:*\n`;
  msg += `• *Jobs Completed:* ${totals.totalJobs}\n`;
  msg += `• *Billed Bay Hours:* ${totals.totalHours} hrs\n`;
  msg += `• *Spares Sourced:* ₹${totals.totalPartsValue.toLocaleString()}\n`;
  msg += `• *Labor Revenue:* ₹${totals.totalLabor.toLocaleString()}\n`;
  msg += `• *Tech Incentives Pool:* ₹${totals.totalIncentives.toLocaleString()}\n\n`;

  msg += `*TECHNICIAN BREAKDOWN:*\n`;
  records.forEach((r) => {
    msg += `• *${r.name}* (${r.bayAssigned}): ${r.jobsCompleted} jobs | Labor ₹${r.laborRevenue.toLocaleString()} | Bonus ₹${calculateMechanicIncentive(r)}\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Generated via PartFinder Salem Workshop Operations._`;
  return msg;
};

export const shareShiftSummaryOnWhatsApp = (records: MechanicShiftRecord[]): void => {
  const text = encodeURIComponent(formatShiftHandoverWhatsAppMessage(records));
  window.open(`https://wa.me/?text=${text}`, '_blank');
};
