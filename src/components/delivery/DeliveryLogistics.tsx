'use client';

import React, { useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { DeliveryMission } from '../../types';
import {
  Truck,
  MapPin,
  Phone,
  Clock,
  UserCheck,
  CheckCircle2,
  Navigation,
  DollarSign,
  Building,
  X
} from 'lucide-react';

export const DeliveryLogistics: React.FC = () => {
  const {
    deliveries,
    employees,
    assignDeliveryDriver,
    updateDeliveryStatus,
    formatMoney
  } = useBusiness();

  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryMission | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState<string>('');

  const drivers = employees.filter((e) => e.role === 'delivery_manager' || e.role === 'manager' || e.role === 'owner');

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDelivery && selectedDriverId) {
      assignDeliveryDriver(selectedDelivery.id, selectedDriverId);
      setSelectedDelivery(null);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Logistique & Livraisons
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dispatch des coursiers e-biznis Express et suivi des tournées à Port-au-Prince et en province.
          </p>
        </div>
      </div>

      {/* Deliveries Pipeline Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">N° Commande</th>
                <th className="py-3.5 px-4 font-semibold">Destinataire</th>
                <th className="py-3.5 px-4 font-semibold">Adresse de Livraison</th>
                <th className="py-3.5 px-4 font-semibold">Livreur Assigné</th>
                <th className="py-3.5 px-4 font-semibold">Frais</th>
                <th className="py-3.5 px-4 font-semibold">Statut</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {deliveries.map((del) => {
                let badge = 'bg-slate-100 text-slate-700';
                if (del.status === 'in_delivery') badge = 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 font-bold';
                if (del.status === 'ready') badge = 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
                if (del.status === 'delivered') badge = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';

                return (
                  <tr key={del.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-rkhub-600">{del.orderNumber}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900 dark:text-white">{del.customerName}</p>
                      <p className="text-[10px] text-slate-400">{del.customerPhone}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                        <span className="truncate max-w-[180px]">{del.address}, {del.commune}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {del.driverName ? (
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{del.driverName}</p>
                          <p className="text-[10px] text-slate-400">{del.driverPhone}</p>
                        </div>
                      ) : (
                        <span className="text-[11px] text-amber-500 font-semibold">Non assigné</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {formatMoney(del.deliveryFee)}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={del.status}
                        onChange={(e) => updateDeliveryStatus(del.id, e.target.value as any)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase outline-none border ${badge}`}
                      >
                        <option value="preparing">En préparation</option>
                        <option value="ready">Prête au magasin</option>
                        <option value="assigned">Coursier assigné</option>
                        <option value="in_delivery">En cours de route</option>
                        <option value="delivered">Livrée</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedDelivery(del);
                          setSelectedDriverId(del.driverId || drivers[0]?.id || '');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#D21034] hover:text-white text-xs font-semibold transition-colors"
                      >
                        Assigner Coursier
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Assignment Modal */}
      {selectedDelivery && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedDelivery(null)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Assigner un Livreur (Cmd #{selectedDelivery.orderNumber})
              </h3>
              <button onClick={() => setSelectedDelivery(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAssign} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Choisir un coursier / chauffeur</label>
                <select
                  value={selectedDriverId}
                  onChange={(e) => setSelectedDriverId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border outline-none font-semibold"
                >
                  {drivers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.role} • {d.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 space-y-1">
                <p className="text-slate-500 font-semibold">Destination</p>
                <p className="font-bold text-slate-900 dark:text-white">{selectedDelivery.address}, {selectedDelivery.commune}</p>
                <p className="text-slate-500">Tél Client : {selectedDelivery.customerPhone}</p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDelivery(null)}
                  className="px-3 py-2 rounded-xl border text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold transition-colors"
                >
                  Confirmer la Mission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
