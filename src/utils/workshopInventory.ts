export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: 'Lubricants' | 'Filters' | 'Fasteners & Seals' | 'Fluids' | 'Brake & Clutch';
  currentStock: number;
  minThreshold: number;
  unit: string;
  unitCost: number;
  preferredDistributor: string;
  distributorPhone: string;
}

export const INITIAL_WORKSHOP_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    sku: 'OIL-15W40-4L',
    name: 'Castrol CRB Turbomax 15W-40 (4.5L Can)',
    category: 'Lubricants',
    currentStock: 2,
    minThreshold: 5,
    unit: 'Cans',
    unitCost: 1180,
    preferredDistributor: 'Sri Lakshmi Auto Spares',
    distributorPhone: '+91 98427 11223',
  },
  {
    id: 'inv-2',
    sku: 'FLT-ACE-2525',
    name: 'Purolator Spin-On Oil Filter (Tata Ace)',
    category: 'Filters',
    currentStock: 3,
    minThreshold: 6,
    unit: 'Units',
    unitCost: 220,
    preferredDistributor: 'Sri Lakshmi Auto Spares',
    distributorPhone: '+91 98427 11223',
  },
  {
    id: 'inv-3',
    sku: 'FLD-DOT4-500',
    name: 'Bosch DOT 4 Heavy-Duty Brake Fluid (500ml)',
    category: 'Fluids',
    currentStock: 8,
    minThreshold: 4,
    unit: 'Bottles',
    unitCost: 260,
    preferredDistributor: 'Balaji Express Truck & Tractor Spares',
    distributorPhone: '+91 94432 88990',
  },
  {
    id: 'inv-4',
    sku: 'CLT-COOL-1L',
    name: 'Concentrated Green Radiator Coolant (1L)',
    category: 'Fluids',
    currentStock: 1,
    minThreshold: 6,
    unit: 'Bottles',
    unitCost: 240,
    preferredDistributor: 'Salem Auto Nagar Parts Hub',
    distributorPhone: '+91 98420 55432',
  },
  {
    id: 'inv-5',
    sku: 'CLU-BRG-31210',
    name: 'Clutch Release Bearing (31210-87703)',
    category: 'Brake & Clutch',
    currentStock: 2,
    minThreshold: 3,
    unit: 'Units',
    unitCost: 850,
    preferredDistributor: 'Sri Lakshmi Auto Spares',
    distributorPhone: '+91 98427 11223',
  },
  {
    id: 'inv-6',
    sku: 'SEAL-CU-WASH',
    name: 'Assorted Copper Drain Plug Crush Washers',
    category: 'Fasteners & Seals',
    currentStock: 42,
    minThreshold: 20,
    unit: 'Pcs',
    unitCost: 12,
    preferredDistributor: 'Salem Auto Nagar Parts Hub',
    distributorPhone: '+91 98420 55432',
  },
];

export const getLowStockItems = (items: InventoryItem[]): InventoryItem[] =>
  items.filter((item) => item.currentStock <= item.minThreshold);

export const getRecommendedRestockQty = (item: InventoryItem): number =>
  Math.max(0, item.minThreshold * 2 - item.currentStock);

export const calculateRestockEstimate = (items: InventoryItem[]): number =>
  getLowStockItems(items).reduce(
    (sum, item) => sum + getRecommendedRestockQty(item) * item.unitCost,
    0
  );

export const formatRestockOrderWhatsAppMessage = (
  items: InventoryItem[],
  workshopName = 'Apex Auto Garage, Salem'
): string => {
  const lowItems = getLowStockItems(items);
  let msg = `*📦 GARAGE CONSUMABLES RESTOCK ORDER - PARTFINDER*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*Workshop:* ${workshopName}\n`;
  msg += `*Date:* ${new Date().toISOString().split('T')[0]}\n\n`;

  if (lowItems.length === 0) {
    msg += `All workshop shelf consumables are currently above minimum thresholds.\n`;
  } else {
    msg += `*ITEMS NEEDED FOR IMMEDIATE REPLENISHMENT:*\n`;
    lowItems.forEach((item, idx) => {
      const qty = getRecommendedRestockQty(item);
      msg += `${idx + 1}. *${item.name}* (${item.sku})\n`;
      msg += `   Order Qty: ${qty} ${item.unit} • Est: ₹${(qty * item.unitCost).toLocaleString()}\n`;
    });
    msg += `\n*Estimated Restock Total:* ₹${calculateRestockEstimate(items).toLocaleString()}\n`;
  }

  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `_Sent via PartFinder Salem Workshop Inventory Monitor._`;
  return msg;
};

export const shareRestockOrderOnWhatsApp = (
  items: InventoryItem[],
  phone = '+91 98427 11223'
): void => {
  const text = encodeURIComponent(formatRestockOrderWhatsAppMessage(items));
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${text}`
    : `https://wa.me/?text=${text}`;
  window.open(url, '_blank');
};
