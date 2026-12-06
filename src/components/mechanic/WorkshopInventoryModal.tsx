import React, { useState } from 'react';
import {
  X,
  Package,
  AlertTriangle,
  Plus,
  Minus,
  Share2,
  Copy,
  Check,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { Button } from '../common/Button';
import {
  InventoryItem,
  INITIAL_WORKSHOP_INVENTORY,
  getLowStockItems,
  getRecommendedRestockQty,
  calculateRestockEstimate,
  formatRestockOrderWhatsAppMessage,
  shareRestockOrderOnWhatsApp
} from '../../utils/workshopInventory';

interface WorkshopInventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WorkshopInventoryModal: React.FC<WorkshopInventoryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_WORKSHOP_INVENTORY);
  const [showLowOnly, setShowLowOnly] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [copied, setCopied] = useState(false);

  // New Consumable Form State
  const [newName, setNewName] = useState('');
  const [newSku, setNewSku] = useState('FLT-FUEL-901');
  const [newCategory, setNewCategory] = useState<InventoryItem['category']>('Filters');
  const [newStock, setNewStock] = useState<number>(2);
  const [newMin, setNewMin] = useState<number>(5);
  const [newCost, setNewCost] = useState<number>(320);

  if (!isOpen) return null;

  const lowStockItems = getLowStockItems(items);
  const displayedItems = showLowOnly ? lowStockItems : items;
  const restockEstimate = calculateRestockEstimate(items);

  const adjustStock = (id: string, delta: number) => {
    setItems(items.map((item) =>
      item.id === id
        ? { ...item, currentStock: Math.max(0, item.currentStock + delta) }
        : item
    ));
  };

  const handleCopyOrder = () => {
    const text = formatRestockOrderWhatsAppMessage(items);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const created: InventoryItem = {
      id: `inv-${Date.now()}`,
      sku: newSku.trim().toUpperCase() || 'GEN-SKU-01',
      name: newName.trim(),
      category: newCategory,
      currentStock: Math.max(0, Number(newStock) || 0),
      minThreshold: Math.max(1, Number(newMin) || 3),
      unit: 'Units',
      unitCost: Math.max(10, Number(newCost) || 100),
      preferredDistributor: 'Sri Lakshmi Auto Spares',
      distributorPhone: '+91 98427 11223',
    };

    setItems([created, ...items]);
    setNewName('');
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-navy-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400 shadow-lg shadow-teal-500/10">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white tracking-tight">
                  Garage Shelf Inventory & Reorder Monitor
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30 uppercase tracking-wider">
                  Stock Watch
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Track daily oils, filters, and consumables and dispatch restock slips to local dealers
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

        {/* Summary Metrics Ribbon */}
        <div className="p-4 bg-navy-950/90 border-b border-slate-800 grid grid-cols-3 gap-3 text-center text-xs">
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-white font-mono">{items.length}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Tracked SKUs</div>
          </div>
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-amber-400 font-mono">{lowStockItems.length}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Low Stock Alerts</div>
          </div>
          <div className="p-2.5 rounded-xl bg-navy-900/80 border border-slate-800">
            <div className="text-lg font-black text-emerald-400 font-mono">₹{restockEstimate.toLocaleString()}</div>
            <div className="text-[10px] text-slate-400 font-semibold uppercase">Est. Restock Budget</div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[60vh] overflow-y-auto">

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowLowOnly(!showLowOnly)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
                showLowOnly
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-navy-950 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>{showLowOnly ? 'Showing Low Stock Only' : `Filter Low Stock (${lowStockItems.length})`}</span>
            </button>

            <Button
              variant="outline"
              size="sm"
              className="text-xs border-teal-500/30 text-teal-300 hover:bg-teal-500/10"
              icon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Cancel' : 'Add Shelf Item'}
            </Button>
          </div>

          {/* Add Form */}
          {showAddForm && (
            <form onSubmit={handleAddItem} className="p-4 rounded-2xl bg-navy-950/90 border border-teal-500/30 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="text-[11px] text-slate-400 font-semibold mb-1 block">Item / Consumable Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Bosch Diesel Fuel Filter Element"
                    className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold mb-1 block">SKU / Part Code</label>
                  <input
                    type="text"
                    value={newSku}
                    onChange={(e) => setNewSku(e.target.value)}
                    className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold mb-1 block">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as InventoryItem['category'])}
                    className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-teal-500"
                  >
                    <option value="Lubricants">Lubricants</option>
                    <option value="Filters">Filters</option>
                    <option value="Fluids">Fluids</option>
                    <option value="Brake & Clutch">Brake & Clutch</option>
                    <option value="Fasteners & Seals">Fasteners & Seals</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold mb-1 block">Current Qty / Min Alert</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={newStock}
                      onChange={(e) => setNewStock(Number(e.target.value))}
                      className="w-1/2 px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono text-xs"
                    />
                    <input
                      type="number"
                      value={newMin}
                      onChange={(e) => setNewMin(Number(e.target.value))}
                      className="w-1/2 px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold mb-1 block">Unit Cost (₹)</label>
                  <input
                    type="number"
                    value={newCost}
                    onChange={(e) => setNewCost(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-navy-900 border border-slate-700 rounded-xl text-white font-mono text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="sm" className="text-xs font-bold bg-teal-600 hover:bg-teal-500">
                  Save to Shelf
                </Button>
              </div>
            </form>
          )}

          {/* Inventory List */}
          <div className="space-y-2.5">
            {displayedItems.map((item) => {
              const isLow = item.currentStock <= item.minThreshold;
              const restockQty = getRecommendedRestockQty(item);
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isLow
                      ? 'bg-amber-950/20 border-amber-500/40'
                      : 'bg-navy-950/75 border-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {item.sku}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">
                        {item.category}
                      </span>
                      {isLow && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Reorder +{restockQty}</span>
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-white">{item.name}</div>
                    <div className="text-[11px] text-slate-400">
                      Preferred: {item.preferredDistributor} • ₹{item.unitCost}/{item.unit.slice(0, -1) || item.unit} • Min Shelf: {item.minThreshold}
                    </div>
                  </div>

                  {/* Stock Counter Controls */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      type="button"
                      onClick={() => adjustStock(item.id, -1)}
                      className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
                      title="Use 1 unit"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <div className="min-w-[74px] text-center px-2 py-1 rounded-xl bg-navy-900 border border-slate-800">
                      <div className={`font-mono font-black text-sm ${isLow ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {item.currentStock}
                      </div>
                      <div className="text-[9px] text-slate-400 uppercase">{item.unit}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => adjustStock(item.id, 1)}
                      className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
                      title="Add 1 unit"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-navy-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>Auto-calculates restock slips for {lowStockItems.length} low-stock consumables.</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopyOrder}
            >
              {copied ? 'Copied' : 'Copy Order List'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="text-xs font-bold bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
              icon={<Share2 className="w-3.5 h-3.5" />}
              onClick={() => shareRestockOrderOnWhatsApp(items)}
            >
              WhatsApp Restock Order
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
