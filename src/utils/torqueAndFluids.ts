export interface TorqueFastenerSpec {
  component: string;
  torqueNm: string;
  sequenceNote: string;
}

export interface VehicleTechnicalSpec {
  id: string;
  make: string;
  model: string;
  engineCode: string;
  fuelType: 'Diesel' | 'Petrol' | 'CNG';
  engineOilGrade: string;
  engineOilCapacityLiters: number;
  gearboxOilGrade: string;
  gearboxCapacityLiters: number;
  coolantCapacityLiters: number;
  recommendedOilPart: {
    name: string;
    partNumber: string;
  };
  torqueSpecs: TorqueFastenerSpec[];
}

export const VEHICLE_TECH_SPECS: VehicleTechnicalSpec[] = [
  {
    id: 'spec-tata-ace',
    make: 'Tata',
    model: 'Ace Gold BS6',
    engineCode: '700cc 2-Cyl DICOR / IDI',
    fuelType: 'Diesel',
    engineOilGrade: 'SAE 15W-40 API CI-4+',
    engineOilCapacityLiters: 3.2,
    gearboxOilGrade: 'SAE 80W-90 GL-4',
    gearboxCapacityLiters: 1.6,
    coolantCapacityLiters: 4.5,
    recommendedOilPart: {
      name: 'Castrol CRB Turbomax 15W-40 + Oil Filter',
      partNumber: 'LUB-15W40-04',
    },
    torqueSpecs: [
      { component: 'Cylinder Head Bolts', torqueNm: '65 Nm + 90°', sequenceNote: 'Cross-spiral from center outward' },
      { component: 'Clutch Pressure Plate Bolts', torqueNm: '24 Nm', sequenceNote: 'Star pattern tightening' },
      { component: 'Flywheel Mounting Bolts', torqueNm: '85 Nm', sequenceNote: 'Use threadlocker blue' },
      { component: 'Oil Sump Drain Plug', torqueNm: '35 Nm', sequenceNote: 'Replace copper crush washer' },
      { component: 'Wheel Lug Nuts', torqueNm: '110 Nm', sequenceNote: 'Diagonal crisscross torque' },
    ],
  },
  {
    id: 'spec-bolero-pickup',
    make: 'Mahindra',
    model: 'Bolero Maxi Truck Plus',
    engineCode: '2523cc m2DiCR 4-Cyl',
    fuelType: 'Diesel',
    engineOilGrade: 'SAE 15W-40 CH-4 / Maximile',
    engineOilCapacityLiters: 6.0,
    gearboxOilGrade: 'SAE 80W-90 GL-4/GL-5',
    gearboxCapacityLiters: 2.2,
    coolantCapacityLiters: 7.5,
    recommendedOilPart: {
      name: 'Engine Oil 15W-40 (6L Pack) + Spin Filter',
      partNumber: '0060-OIL-600',
    },
    torqueSpecs: [
      { component: 'Cylinder Head Bolts', torqueNm: '95 Nm + 90°', sequenceNote: 'Three-stage progressive torque' },
      { component: 'Front Brake Caliper Anchor Bolts', torqueNm: '105 Nm', sequenceNote: 'Clean slider pins before torque' },
      { component: 'Clutch Cover Bolts', torqueNm: '28 Nm', sequenceNote: 'Alternate opposing bolts' },
      { component: 'Propeller Shaft Flange Bolts', torqueNm: '58 Nm', sequenceNote: 'Inspect lock nuts' },
      { component: 'Wheel Studs (Heavy Duty)', torqueNm: '135 Nm', sequenceNote: 'Re-check after 50 km load test' },
    ],
  },
  {
    id: 'spec-al-dost',
    make: 'Ashok Leyland',
    model: 'Dost+ BS6',
    engineCode: '1.5L TDCR Common Rail',
    fuelType: 'Diesel',
    engineOilGrade: 'SAE 15W-40 CK-4 Synthetic Blend',
    engineOilCapacityLiters: 4.5,
    gearboxOilGrade: 'SAE 75W-85 GL-4',
    gearboxCapacityLiters: 2.1,
    coolantCapacityLiters: 6.2,
    recommendedOilPart: {
      name: 'Synthetic Blend 15W-40 CK-4 Engine Oil',
      partNumber: 'B320-OIL-450',
    },
    torqueSpecs: [
      { component: 'Cylinder Head Bolts', torqueNm: '78 Nm + 120°', sequenceNote: 'Verify bolt stretch limit' },
      { component: 'Injector Clamp Bolts', torqueNm: '28 Nm', sequenceNote: 'Install fresh copper seat washer' },
      { component: 'Lower Control Arm Pivot Bolt', torqueNm: '115 Nm', sequenceNote: 'Torque at ride height' },
      { component: 'Oil Sump Drain Plug', torqueNm: '38 Nm', sequenceNote: 'New seal gasket mandatory' },
    ],
  },
  {
    id: 'spec-swift-ddis',
    make: 'Maruti Suzuki',
    model: 'Swift DDiS / Dzire',
    engineCode: '1.3L D13A Multijet',
    fuelType: 'Diesel',
    engineOilGrade: 'SAE 5W-30 / 5W-40 ACEA C3',
    engineOilCapacityLiters: 3.2,
    gearboxOilGrade: 'SAE 75W-90 GL-4',
    gearboxCapacityLiters: 2.3,
    coolantCapacityLiters: 5.1,
    recommendedOilPart: {
      name: '5W-30 Full Synthetic Engine Oil (3.5L)',
      partNumber: '99999M5W30',
    },
    torqueSpecs: [
      { component: 'Cylinder Head Bolts', torqueNm: '40 Nm + 90° + 90°', sequenceNote: 'Strict angle-gauge final pass' },
      { component: 'Glow Plugs', torqueNm: '12 Nm', sequenceNote: 'Never exceed 15 Nm (snap risk)' },
      { component: 'Hub Axle Castle Nut', torqueNm: '210 Nm', sequenceNote: 'Stake collar into slot' },
      { component: 'Wheel Lug Bolts', torqueNm: '85 Nm', sequenceNote: 'Hand-start threads first' },
    ],
  },
];

export const searchTechSpecs = (query: string): VehicleTechnicalSpec[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return VEHICLE_TECH_SPECS;

  return VEHICLE_TECH_SPECS.filter(
    (spec) =>
      spec.make.toLowerCase().includes(normalized) ||
      spec.model.toLowerCase().includes(normalized) ||
      spec.engineCode.toLowerCase().includes(normalized) ||
      spec.torqueSpecs.some((t) => t.component.toLowerCase().includes(normalized))
  );
};

export const formatTechSpecWhatsAppMessage = (spec: VehicleTechnicalSpec): string => {
  let msg = `*🔩 WORKSHOP TORQUE & FLUID SPEC SHEET - PARTFINDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*Vehicle:* ${spec.make} ${spec.model} (${spec.fuelType})\n`;
  msg += `*Engine:* ${spec.engineCode}\n\n`;
  msg += `*FLUID REFILL CAPACITIES:*\n`;
  msg += `• *Engine Oil:* ${spec.engineOilCapacityLiters}L (${spec.engineOilGrade})\n`;
  msg += `• *Gearbox Oil:* ${spec.gearboxCapacityLiters}L (${spec.gearboxOilGrade})\n`;
  msg += `• *Radiator Coolant:* ${spec.coolantCapacityLiters}L\n\n`;
  msg += `*KEY FASTENER TORQUE SPECS:*\n`;
  spec.torqueSpecs.forEach((t) => {
    msg += `• ${t.component}: *${t.torqueNm}* _(${t.sequenceNote})_\n`;
  });
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Apex Auto Garage Bay Reference • PartFinder Salem._`;
  return msg;
};

export const shareTechSpecOnWhatsApp = (spec: VehicleTechnicalSpec): void => {
  const text = encodeURIComponent(formatTechSpecWhatsAppMessage(spec));
  window.open(`https://wa.me/?text=${text}`, '_blank');
};
