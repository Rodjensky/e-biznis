'use client';

import React, { useRef, useState } from 'react';
import { ArrowRightLeft, Plus, X } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import type { Product } from '../../types';

const movementNames = {
  in: 'Entrée', out: 'Sortie', transfer: 'Transfert', adjustment: 'Ajustement',
  pos_sale: 'Vente en caisse', web_sale: 'Vente en ligne',
};
const titles = { add: 'Entrée de marchandises', remove: 'Sortie de stock', transfer: 'Transfert entre boutiques' };
const field = 'mt-1 block w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900';
const primary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-3 text-xs font-bold text-white hover:bg-blue-900 disabled:opacity-50';
const secondary = 'inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 disabled:opacity-50';

export const InventoryManager: React.FC = () => {
  const { products, locations, locationFilterId, adjustStock, transferStock, stockMovements, formatMoney } = useBusiness();
  const [search, setSearch] = useState('');
  const [history, setHistory] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<keyof typeof titles>('add');
  const [productId, setProductId] = useState('');
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const multiple = locations.length > 1;
  const branch = locations.find(l => l.id === locationFilterId);
  const network = multiple && !branch;
  const local = (p: Product, id: string) => p.locationStocks?.[id] ?? 0;
  const quantity = (p: Product) => branch && multiple ? local(p, branch.id) : p.stock;
  const gap = (p: Product) => p.stock - locations.reduce((sum, l) => sum + local(p, l.id), 0);
  const discrepancies = !branch || !multiple ? products.filter(p => gap(p) !== 0).length : 0;
  const total = products.reduce((sum, p) => sum + p.cost * quantity(p), 0);
  const low = products.filter(p => quantity(p) > 0 && quantity(p) <= p.minStockAlert).length;
  const empty = products.filter(p => quantity(p) <= 0).length;
  const availability = products.length ? ((products.length - empty) / products.length).toLocaleString('fr-FR', { style: 'percent', maximumFractionDigits: 1 }) : '—';
  const matches = (text: string) => text.toLowerCase().includes(search.trim().toLowerCase());
  const rows = products.filter(p => matches(p.name + ' ' + p.sku));
  const movements = stockMovements.filter(m =>
    (!branch || !multiple || [m.sourceLocation, m.targetLocation].includes(branch.name)) &&
    matches([m.productName, m.reference, m.reason, movementNames[m.type]].join(' ')));
  const selected = products.find(p => p.id === productId);
  const available = selected ? Math.min(selected.stock, local(selected, source)) : 0;
  const transferring = mode === 'transfer';

  function open(action: keyof typeof titles, product = products[0]) {
    const origin = branch ?? locations[0];
    if (!origin || !product) return;
    setSource(origin.id);
    setTarget(locations.find(l => l.id !== origin.id)?.id ?? '');
    setProductId(product.id);
    setMode(action);
    setError('');
    dialog.current?.querySelector('form')?.reset();
    dialog.current?.showModal();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const count = Number(data.get('quantity'));
    const reason = String(data.get('reason') ?? '').trim();
    if (saving || !selected || !Number.isSafeInteger(count) || count < 1) return;
    if (mode !== 'add' && count > available) return setError('Quantité supérieure au stock disponible.');
    if (!transferring && !reason) return setError('Précisez le motif du mouvement.');
    setSaving(true);
    const ok = transferring
      ? await transferStock(productId, source, target, count)
      : await adjustStock(productId, source, mode === 'add' ? count : -count, reason);
    setSaving(false);
    if (ok) dialog.current?.close();
    else setError('Opération non confirmée. Vérifiez le stock avant de réessayer.');
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-8 text-slate-900 dark:text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Mon stock</h1>
          <p className="mt-1 text-sm text-slate-500">{network ? 'Toutes les boutiques' : (branch ?? locations[0])?.name}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {multiple && <button className={secondary} disabled={!products.length} onClick={() => open('transfer')}>
            <ArrowRightLeft size={16} /> Transfert entre boutiques
          </button>}
          <button className={primary} disabled={!products.length || !locations.length} onClick={() => open('add')}>
            <Plus size={16} /> Entrée de marchandises
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Valeur du stock', formatMoney(total), 'Au coût d’achat', ''],
          ['Produits', products.length, network ? locations.length + ' boutiques' : 'Références au catalogue', ''],
          ['Stock faible', low, 'Au seuil d’alerte ou en dessous', low ? 'text-amber-600' : ''],
          ['En rupture', empty, 'Disponibilité · ' + availability, empty ? 'text-red-600' : 'text-emerald-600'],
        ].map(([label, value, detail, color]) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-500">{label}</p>
            <p className={'my-1 break-words text-lg font-bold tabular-nums md:text-xl ' + color}>{value}</p>
            <p className="text-xs text-slate-500">{detail}</p>
          </div>
        ))}
      </div>
      {!history && discrepancies > 0 && (
        <p className="rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">
          <strong>Stock à vérifier · {discrepancies} produit{discrepancies > 1 ? 's' : ''}</strong><br />
          Le total enregistré diffère des quantités localisées. Vérifiez ces articles avant de saisir une nouvelle entrée pour éviter de les compter deux fois.
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold text-slate-600">
          {['Stock', 'Historique des mouvements'].map((label, i) => (
            <button key={label} aria-pressed={history === Boolean(i)} onClick={() => { setHistory(Boolean(i)); setSearch(''); }}
              className={'rounded-lg px-3 py-2 ' + (history === Boolean(i) ? 'bg-white text-blue-800 shadow-sm' : '')}>{label}</button>
          ))}
        </div>
        <input type="search" aria-label="Rechercher" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 sm:w-72"
          placeholder={history ? 'Produit, motif ou référence' : 'Produit ou référence'} value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900">
        <table className="w-full text-left text-xs tabular-nums [&_td]:p-4 [&_th]:p-4">
          <thead className="bg-slate-50 text-slate-600">
            <tr>{(history ? ['Date', 'Produit', 'Mouvement', 'Quantité', 'Boutique', 'Responsable']
              : ['Produit', ...(network ? locations.map(l => l.name) : []), network || discrepancies ? 'Total enregistré' : 'Quantité', 'État', 'Action']
            ).map((name, i) => <th key={i}>{name}</th>)}</tr>
          </thead>
          <tbody>
            {history ? movements.map(m => (
              <tr key={m.id} className="even:bg-slate-50 dark:even:bg-slate-800">
                <td>{new Date(m.timestamp).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                <td className="font-semibold">{m.productName}</td>
                <td>{movementNames[m.type] ?? m.type}<p className="text-slate-500">{m.reason}</p></td>
                <td className="font-bold">{m.quantity > 0 && m.type !== 'transfer' ? '+' : ''}{m.quantity}</td>
                <td>{m.sourceLocation}{m.targetLocation && ' → ' + m.targetLocation}</td>
                <td>{m.performedBy}<p className="text-slate-500">{m.reference}</p></td>
              </tr>
            )) : rows.map(p => {
              const count = quantity(p);
              const difference = network || !multiple ? gap(p) : 0;
              return (
                <tr key={p.id} className="even:bg-slate-50 dark:even:bg-slate-800">
                  <td><div className="flex items-center gap-3">
                    {p.images[0] && <img src={p.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />}
                    <div><strong>{p.name}</strong><p className="text-slate-500">{p.sku}</p></div>
                  </div></td>
                  {network && locations.map(l => <td key={l.id}>{local(p, l.id)}</td>)}
                  <td><strong>{count}</strong>
                    {difference !== 0 && <p className="mt-1 text-amber-700">{difference > 0 ? difference + ' à localiser' : -difference + ' en trop dans les boutiques'}</p>}
                    {difference !== 0 && !multiple && <p>{count - difference} sur place</p>}
                  </td>
                  <td>{count <= 0 ? <strong className="text-red-600">Rupture</strong> : count <= p.minStockAlert
                    ? <span className="text-amber-700">Stock faible · seuil {p.minStockAlert}</span>
                    : <span className="text-emerald-700">Disponible</span>}</td>
                  <td><button className={secondary} onClick={() => open('add', p)}>Ajuster</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!(history ? movements : rows).length && <p className="p-8 text-center text-sm text-slate-500">{search ? 'Aucun résultat.' : history ? 'Aucun mouvement enregistré.' : 'Ajoutez un produit au catalogue pour commencer.'}</p>}
      </div>

      <dialog ref={dialog} aria-labelledby="movement-title" onCancel={e => { if (saving) e.preventDefault(); }}
        className="m-auto max-h-[90vh] w-[min(92vw,28rem)] overflow-auto rounded-2xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-950/60">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="movement-title" className="text-lg font-bold">{titles[mode]}</h2>
          <button aria-label="Fermer" disabled={saving} onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <form onSubmit={submit} onChange={() => setError('')}>
          <fieldset disabled={saving} className="space-y-4 text-xs font-medium">
            {!transferring && <div className="flex gap-2">
              <button type="button" className={mode === 'add' ? primary : secondary} onClick={() => setMode('add')}>Ajouter</button>
              <button type="button" className={mode === 'remove' ? primary : secondary} onClick={() => setMode('remove')}>Retirer</button>
            </div>}
            <label className="block">Produit
              <select className={field} value={productId} onChange={e => setProductId(e.target.value)} required>
                {products.map(p => <option key={p.id} value={p.id}>{p.name} · {p.sku}</option>)}
              </select>
            </label>
            {multiple && <label className="block">{transferring ? 'Boutique de départ' : 'Boutique'}
              <select className={field} value={source} required onChange={e => {
                if (e.target.value === target) setTarget(source);
                setSource(e.target.value);
              }}>
                {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>}
            <p className="text-slate-600">Quantité disponible sur place · <strong>{available}</strong></p>
            {transferring && <label className="block">Destination
              <select className={field} value={target} required onChange={e => setTarget(e.target.value)}>
                {locations.filter(l => l.id !== source).map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>}
            <label className="block">Quantité
              <input className={field} name="quantity" type="number" min="1" max={mode === 'add' ? undefined : available} step="1" required />
            </label>
            {!transferring && <label className="block">Motif
              <input key={mode} name="reason" className={field} defaultValue={mode === 'add' ? 'Réception de marchandises' : ''} placeholder="Ex. Article endommagé" required />
            </label>}
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <button className={primary + ' w-full'} disabled={mode !== 'add' && available < 1}>
              {saving ? 'Enregistrement…' : transferring ? 'Confirmer le transfert' : mode === 'add' ? 'Enregistrer l’entrée' : 'Enregistrer la sortie'}
            </button>
          </fieldset>
        </form>
      </dialog>
    </div>
  );
};


