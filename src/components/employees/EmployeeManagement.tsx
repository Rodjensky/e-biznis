'use client';

import React, { useEffect, useState } from 'react';
import { RolePermissionRow, useBusiness } from '../../context/BusinessContext';
import { Employee, EmployeeRole } from '../../types';
import {
  Users,
  Shield,
  Plus,
  Mail,
  Phone,
  Check,
  X,
  Lock,
  Building,
  UserCheck,
  Pencil,
  Trash2
} from 'lucide-react';

export const EmployeeManagement: React.FC = () => {
  const { business, employees, locations, activeLocationId, currentUser, setCurrentUser, setRolePermissions, addEmployee, updateEmployee, deleteEmployee, updateEmployeeRole } = useBusiness();

  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('+509 ');
  const [role, setRole] = useState<EmployeeRole>('cashier');
  const [assignedLocationId, setAssignedLocationId] = useState(activeLocationId);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const roles: { id: EmployeeRole; label: string; desc: string }[] = [
    { id: 'owner', label: 'Propriétaire', desc: 'Accès intégral à toutes les fonctionnalités et paramètres' },
    { id: 'admin', label: 'Administrateur', desc: 'Gestion opérationnelle, employés et rapports financiers' },
    { id: 'manager', label: 'Gérant magasin', desc: 'Gestion des ventes locales, stocks et caissiers' },
    { id: 'cashier', label: 'Caissier (POS)', desc: 'Accès exclusif à la caisse de vente et encaissements' },
    { id: 'stock_manager', label: 'Gestionnaire de stock', desc: 'Réceptions de marchandises, inventaires et transferts' },
    { id: 'delivery_manager', label: 'Livreur / logistique', desc: 'Prise en charge des courses et validation livraison' },
    { id: 'accountant', label: 'Comptable', desc: 'Consultation des rapports, factures et exports fiscaux' },
    { id: 'marketing', label: 'Responsable marketing', desc: 'Campagnes SMS, promotions et gestion du site web' },
  ];
  const permissionColumns = [
    { key: 'owner', roleId: 'owner' },
    { key: 'admin', roleId: 'admin' },
    { key: 'manager', roleId: 'manager' },
    { key: 'cashier', roleId: 'cashier' },
    { key: 'stock', roleId: 'stock_manager' },
    { key: 'delivery', roleId: 'delivery_manager' },
    { key: 'accountant', roleId: 'accountant' },
    { key: 'marketing', roleId: 'marketing' },
  ] as const;

  const permissionMatrix = [
    { module: 'Dashboard Exécutif', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Non', stock: 'Non' },
    { module: 'Point de Vente (POS)', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Oui', stock: 'Non' },
    { module: 'Catalogue & Produits', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Oui', stock: 'Oui' },
    { module: 'Stocks & Entrepôt (ERP)', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Oui', stock: 'Oui' },
    { module: 'Clients & CRM', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Oui', stock: 'Non' },
    { module: 'Factures & Finances', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Oui', stock: 'Non' },
    { module: 'Paramètres & MonCash', owner: 'Oui', admin: 'Oui', manager: 'Non', cashier: 'Non', stock: 'Non' },
    { module: 'Site Web & Marketing', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Non', stock: 'Non', delivery: 'Non', accountant: 'Non', marketing: 'Oui' },
    { module: 'Livraisons & Logistique', owner: 'Oui', admin: 'Oui', manager: 'Oui', cashier: 'Non', stock: 'Oui', delivery: 'Oui', accountant: 'Non', marketing: 'Non' },
    { module: 'Équipe & Comptes', owner: 'Oui', admin: 'Oui', manager: 'Non', cashier: 'Non', stock: 'Non', delivery: 'Non', accountant: 'Non', marketing: 'Non' },
  ];

  const [permissions, setPermissions] = useState(() => permissionMatrix.map((row) => ({
    ...row,
    delivery: 'Non',
    accountant: 'Oui',
    marketing: 'Non',
  })));
  const [permissionsSaving, setPermissionsSaving] = useState(false);
  const [permissionsMessage, setPermissionsMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/role-permissions?businessId=${encodeURIComponent(business.id)}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((saved) => {
        if (Array.isArray(saved)) {
          setPermissions((defaults) => defaults.map((row) => {
            const savedRow = saved.find((item) => item.module === row.module);
            if (!savedRow) return row;
            const binaryAccess = (value: unknown, fallback: string) => {
              if (value === undefined || value === null) return fallback;
              return value === 'Aucun' || value === 'Non' ? 'Non' : 'Oui';
            };
            return {
              ...row,
              admin: binaryAccess(savedRow.admin, row.admin),
              manager: binaryAccess(savedRow.manager, row.manager),
              cashier: binaryAccess(savedRow.cashier, row.cashier),
              stock: binaryAccess(savedRow.stock, row.stock),
              delivery: binaryAccess(savedRow.delivery, row.delivery),
              accountant: binaryAccess(savedRow.accountant, row.accountant),
              marketing: binaryAccess(savedRow.marketing, row.marketing),
              owner: 'Oui',
            };
          }));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [business.id]);

  useEffect(() => {
    window.sessionStorage.removeItem('rkhub-role-preview');
    const ownerAccount = employees.find((employee) =>
      employee.role === 'owner' && employee.email.toLowerCase() === currentUser?.email.toLowerCase()
    );
    if (ownerAccount && currentUser && currentUser.role !== 'owner') {
      setCurrentUser({ ...currentUser, role: 'owner' });
    }
  }, [currentUser, employees, setCurrentUser]);

  const updatePermission = (index: number, roleKey: string, access: string) => {
    setPermissions((current) => current.map((row, rowIndex) =>
      rowIndex === index ? { ...row, [roleKey]: access } : row
    ));
    setPermissionsMessage('');
  };

  const savePermissions = async () => {
    setPermissionsSaving(true);
    setPermissionsMessage('');
    try {
      const response = await fetch('/api/role-permissions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessId: business.id, permissions }),
      });
      if (!response.ok) throw new Error('save failed');
      setRolePermissions(permissions as RolePermissionRow[]);
      setPermissionsMessage('Autorisations enregistrées pour ce commerce.');
    } catch {
      setPermissionsMessage('Enregistrement impossible. Réessayez dans un instant.');
    } finally {
      setPermissionsSaving(false);
    }
  };

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreatingAccount(true);
    const saved = editingEmployee
      ? await updateEmployee({
          ...editingEmployee,
          name,
          email,
          phone,
          role,
          assignedLocationId: assignedLocationId || undefined,
        }, password || undefined)
      : await addEmployee({
        name,
        email,
        phone,
        role,
        assignedLocationId: assignedLocationId || undefined,
        status: 'active',
      }, password);
    setIsCreatingAccount(false);
    if (!saved) return;
    setIsInviteModalOpen(false);
    setEditingEmployee(null);
    setName('');
    setEmail('');
    setPassword('');
    setPhone('+509 ');
    setAssignedLocationId(activeLocationId);
  };

  const openEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setName(employee.name);
    setEmail(employee.email);
    setPhone(employee.phone);
    setRole(employee.role);
    setAssignedLocationId(employee.assignedLocationId || '');
    setPassword('');
    setIsInviteModalOpen(true);
  };

  const handleDeleteEmployee = async (employee: Employee) => {
    if (window.confirm(`Supprimer le compte de ${employee.name} (${employee.email}) ? Cette action est définitive.`)) {
      await deleteEmployee(employee.id);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-7 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
            <Users className="h-4 w-4 text-[#D21034]" />
            Gestion de l'équipe
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Employés & Permissions
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Gérez votre équipe, attribuez les rôles (Caissier, Gérant, Stock, Livreur) et contrôlez les accès aux données.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingEmployee(null);
            setName('');
            setEmail('');
            setPassword('');
            setPhone('+509 ');
            setRole('cashier');
            setAssignedLocationId(activeLocationId);
            setIsInviteModalOpen(true);
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D21034] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b00d2b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200 dark:focus-visible:ring-rose-950"
        >
          <Plus className="h-4 w-4" />
          Créer un compte collaborateur
        </button>
      </div>

      {/* Employees Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
            Équipe Active ({employees.length} membres)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">Collaborateur</th>
                <th className="py-3.5 px-4 font-semibold">Coordonnées</th>
                <th className="py-3.5 px-4 font-semibold">Rôle</th>
                <th className="py-3.5 px-4 font-semibold">Succursale</th>
                <th className="py-3.5 px-4 font-semibold">Statut</th>
                <th className="py-3.5 px-4 font-semibold">Dernière Activité</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {emp.avatar ? (
                        <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-xl object-cover" />
                      ) : (
                        <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center">
                          {emp.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{emp.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-slate-800 dark:text-slate-200 font-semibold">{emp.email}</p>
                    <p className="text-[10px] text-slate-400">{emp.phone}</p>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={emp.role}
                      disabled={emp.role === 'owner' || emp.email.trim().toLowerCase() === (currentUser?.email || '').trim().toLowerCase()}
                      onChange={(e) => updateEmployeeRole(emp.id, e.target.value as EmployeeRole)}
                      className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold capitalize outline-none"
                    >
                      {roles.filter((r) => r.id !== 'owner').map((r) => (
                        <option key={r.id} value={r.id}>{r.label}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                    {locations.find((location) => location.id === emp.assignedLocationId)?.name || 'Toutes les succursales'}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        emp.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                      }`}
                    >
                      {emp.status === 'active' ? 'Actif' : 'Désactivé'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500">
                    {emp.lastActive}
                  </td>
                  <td className="py-3 px-4 text-right">
                    {emp.email.trim().toLowerCase() === (currentUser?.email || '').trim().toLowerCase() ? (
                      <span className="text-[10px] font-semibold text-slate-400">Compte connecté</span>
                    ) : emp.role !== 'owner' && (
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => openEditEmployee(emp)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" title="Modifier le collaborateur">
                          <Pencil className="h-3.5 w-3.5" /> Modifier
                        </button>
                        <button type="button" onClick={() => handleDeleteEmployee(emp)} className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950/40" title="Supprimer le collaborateur">
                          <Trash2 className="h-3.5 w-3.5" /> Supprimer
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Permission Matrix */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card p-6 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Matrice des Permissions de Sécurité
          </h3>
          <p className="text-xs text-slate-400">
            Choisissez simplement si chaque rôle peut accéder à chaque module.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3 px-4 font-semibold">Module</th>
                {permissionColumns.map(({ key, roleId }) => (
                  <th key={key} className="py-3 px-4 font-semibold">{roles.find((role) => role.id === roleId)?.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {permissions.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{row.module}</td>
                  {permissionColumns.map(({ key: roleKey, roleId }) => (
                    <td key={roleKey} className="px-3 py-2.5">
                      {roleKey === 'owner' ? (
                        <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">Oui</span>
                      ) : (
                        <select aria-label={(roles.find((role) => role.id === roleId)?.label || roleId) + ' — ' + row.module} value={row[roleKey]} onChange={(event) => updatePermission(idx, roleKey, event.target.value)} className="min-w-28 rounded-lg border border-slate-200 bg-white px-2.5 py-2 font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                          {['Oui', 'Non'].map((level) => <option key={level} value={level}>{level}</option>)}
                        </select>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-xs leading-5 text-slate-500 dark:text-slate-400">Propriétaire conserve toujours tous les accès.
            {permissionsMessage && <span className={'ml-2 font-semibold ' + (permissionsMessage.startsWith('Enregistrement impossible') ? 'text-rose-600' : 'text-emerald-600')}>{permissionsMessage}</span>}
          </p>
          <button type="button" onClick={savePermissions} disabled={permissionsSaving} className="shrink-0 rounded-xl bg-[#D21034] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b00d2b] disabled:cursor-wait disabled:opacity-60">
            {permissionsSaving ? 'Enregistrement…' : 'Enregistrer les accès'}
          </button>
        </div>
      </div>

      {/* Invite Modal */}
      {isInviteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/65 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsInviteModalOpen(false)}
        >
          <div
            className="my-auto w-full max-w-lg space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D21034]">{editingEmployee ? 'Modifier le compte' : 'Nouveau compte'}</p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{editingEmployee ? 'Modifier le collaborateur' : 'Créer le compte d’un collaborateur'}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{editingEmployee ? 'Mettez à jour ses informations, son rôle ou sa succursale.' : 'Définissez ses identifiants, son rôle et sa succursale.'}</p>
              </div>
              <button aria-label="Fermer" onClick={() => setIsInviteModalOpen(false)} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-4 text-sm">
              <div>
                <label className="mb-1.5 block font-semibold text-slate-700 dark:text-slate-200">Nom complet</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Rodolphe Pierre"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-slate-700 dark:text-slate-200">Email professionnel</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="r.pierre@technozi.ht"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-semibold text-slate-700 dark:text-slate-200">{editingEmployee ? 'Nouveau mot de passe (facultatif)' : 'Mot de passe du compte'}</label>
                <input
                  type="password"
                  required={!editingEmployee}
                  minLength={4}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={editingEmployee ? 'Laisser vide pour conserver le mot de passe actuel' : '4 caractères minimum'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Téléphone</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Rôle et Permissions</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as EmployeeRole)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {roles.filter((r) => r.id !== 'owner').map((r) => (
                    <option key={r.id} value={r.id}>{r.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Succursale autorisée</label>
                <select
                  value={assignedLocationId}
                  onChange={(e) => setAssignedLocationId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="">Toutes les succursales</option>
                  {locations.map((location) => (
                    <option key={location.id} value={location.id}>{location.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setIsInviteModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isCreatingAccount}
                  className="rounded-xl bg-[#D21034] px-5 py-3 font-bold text-white transition-colors hover:bg-[#b00d2b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200 disabled:cursor-wait disabled:opacity-60 dark:focus-visible:ring-rose-950"
                >
                  {isCreatingAccount ? 'Enregistrement…' : editingEmployee ? 'Enregistrer les modifications' : 'Créer le compte'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
